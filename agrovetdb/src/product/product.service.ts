import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, MoreThan } from 'typeorm';
import { Product } from './entities/product.entity';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { Batch } from '../batch/entities/batch.entity';
import { Subcategory } from '../subcategory/entities/subcategory.entity';
import { Unit } from '../unit/entities/unit.entity';
import { Cluster } from '../cluster/entities/cluster.entity';
import { ProductAlert, ProductAlertResult } from 'src/alerts/types/alert.type';

@Injectable()
export class ProductService {
  constructor(
    @InjectRepository(Product)
    private readonly productRepo: Repository<Product>,

    @InjectRepository(Batch)
    private readonly batchRepo: Repository<Batch>,

    @InjectRepository(Subcategory)
    private readonly subcategoryRepo: Repository<Subcategory>,

    @InjectRepository(Unit)
    private readonly unitRepo: Repository<Unit>,

    @InjectRepository(Cluster)
    private readonly clusterRepo: Repository<Cluster>,
  ) {}

  // ---------------- ALERTS ----------------
  async getAllAlerts(): Promise<ProductAlertResult[]> {
    const products = await this.productRepo.find({ relations: ['unit', 'cluster', 'batches'] });
    const alerts: ProductAlertResult[] = [];

    for (const p of products) {
      const stock = await this.getStockActual(p.id);
      const alertMessages: ProductAlert[] = [];

      if (stock < 10) {
        alertMessages.push({
          type: 'STOCK',
          message: 'Stock bajo',
          severity: 'high',
          priority: 1,
        });
      }

      const expiredBatch = p.batches.find(b => b.expiration_date && b.expiration_date <= new Date());
      if (expiredBatch) {
        alertMessages.push({
          type: 'VENCIMIENTO',
          message: `Lote vencido: ${expiredBatch.id}`,
          severity: 'critical',
          priority: 1,
        });
      }

      if (alertMessages.length > 0) {
        alerts.push({
          productId: p.id,
          name: p.name,
          stock,
          expiration_date: expiredBatch?.expiration_date ?? null,
          alerts: alertMessages,
        });
      }
    }

    return alerts;
  }

  async getStockActual(productId: number): Promise<number> {
    const batches = await this.batchRepo.find({
      where: { product: { id: productId }, quantity: MoreThan(0) },
    });
    return batches.reduce((sum, b) => sum + Number(b.quantity), 0);
  }

  // ---------------- CREATE PRODUCT ----------------
  async create(dto: CreateProductDto): Promise<Product> {
    const subcategory = await this.subcategoryRepo.findOne({ where: { id: dto.subcategory_id } });
    const unit = await this.unitRepo.findOne({ where: { id: dto.unit_id } });
    const cluster = await this.clusterRepo.findOne({ where: { id: dto.cluster_id } });

    if (!subcategory) throw new BadRequestException('Subcategory no existe');
    if (!unit) throw new BadRequestException('Unit no existe');
    if (!cluster) throw new BadRequestException('Cluster no existe');

    const product = this.productRepo.create({
      name: dto.name,
      description: dto.description,
      min_stock: dto.min_stock ?? 0,
      max_stock: dto.max_stock ?? 0,
      image_url: dto.image_url,
      subcategory,
      unit,
      cluster,
    });

    return this.productRepo.save(product);
  }

  // ---------------- FIND ALL ----------------
  async findAll(): Promise<any[]> {
    const products = await this.productRepo.find({
      relations: ['subcategory', 'unit', 'cluster', 'batches'],
      order: { name: 'ASC' },
    });

    return Promise.all(products.map(async (p) => {
      const stock = await this.getStockActual(p.id);
      return {
        ...p,
        stockActual: stock,
        needsReplenishment: stock < p.min_stock,
      };
    }));
  }

  async findAllWithStock(): Promise<any[]> {
  const products = await this.productRepo.find({
    relations: ['batches'],
  });

  return products.map(p => ({
    id: p.id,
    name: p.name,
    presentations: p.batches.map(b => {
      const fecha = b.entry_date ? new Date(b.entry_date) : null;

      return {
        id: b.id,
        name: fecha ? `${b.id} - Lote ${fecha.toISOString().slice(0, 10)}` : `${b.id} - Sin fecha`,
        display_stock: Number(b.quantity),
        conversion_factor: 1
      };
    })
  }));
}


  // ---------------- FIND ONE ----------------
  async findOne(id: number): Promise<any> {
    const product = await this.productRepo.findOne({
      where: { id },
      relations: ['subcategory', 'unit', 'cluster', 'batches'],
    });
    if (!product) throw new NotFoundException(`Producto con ID ${id} no encontrado`);

    const stock = await this.getStockActual(product.id);
    return {
      ...product,
      stockActual: stock,
      needsReplenishment: stock < product.min_stock,
    };
  }

  // ---------------- UPDATE PRODUCT ----------------
  async update(id: number, dto: UpdateProductDto): Promise<Product> {
    const product = await this.productRepo.findOne({ where: { id }, relations: ['subcategory', 'unit', 'cluster'] });
    if (!product) throw new NotFoundException(`Producto con ID ${id} no encontrado`);

    // Actualizar relaciones si vienen en el DTO
    if (dto.subcategory_id) {
      const subcategory = await this.subcategoryRepo.findOne({ where: { id: dto.subcategory_id } });
      if (!subcategory) throw new BadRequestException('Subcategory no existe');
      product.subcategory = subcategory;
    }

    if (dto.unit_id) {
      const unit = await this.unitRepo.findOne({ where: { id: dto.unit_id } });
      if (!unit) throw new BadRequestException('Unit no existe');
      product.unit = unit;
    }

    if (dto.cluster_id) {
      const cluster = await this.clusterRepo.findOne({ where: { id: dto.cluster_id } });
      if (!cluster) throw new BadRequestException('Cluster no existe');
      product.cluster = cluster;
    }

    // Actualizar campos normales
    Object.assign(product, {
      name: dto.name ?? product.name,
      description: dto.description ?? product.description,
      min_stock: dto.min_stock ?? product.min_stock,
      max_stock: dto.max_stock ?? product.max_stock,
      image_url: dto.image_url ?? product.image_url,
    });

    return this.productRepo.save(product);
  }

  // ---------------- DELETE PRODUCT ----------------
  async remove(id: number): Promise<{ message: string }> {
    const product = await this.productRepo.findOne({ where: { id } });
    if (!product) throw new NotFoundException(`Producto con ID ${id} no encontrado`);

    const batches = await this.batchRepo.find({ where: { product: { id } } });
    if (batches.length > 0) {
      throw new BadRequestException('No se puede eliminar el producto, tiene batches asociados');
    }

    await this.productRepo.remove(product);
    return { message: 'Producto eliminado correctamente' };
  }
}
