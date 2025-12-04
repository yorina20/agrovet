import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, MoreThan } from 'typeorm';
import { ExitDetail } from './entities/exitdetail.entity';
import { Exit } from '../exit/entities/exit.entity';
import { Product } from '../product/entities/product.entity';
import { Batch } from '../batch/entities/batch.entity';
import { CreateExitDetailDto } from './dto/create-exitdetail.dto';

@Injectable()
export class ExitDetailService {
  constructor(
    @InjectRepository(ExitDetail)
    private readonly exitDetailRepo: Repository<ExitDetail>,
    @InjectRepository(Exit)
    private readonly exitRepo: Repository<Exit>,
    @InjectRepository(Product)
    private readonly productRepo: Repository<Product>,
    @InjectRepository(Batch)
    private readonly batchRepo: Repository<Batch>,
  ) {}

  // Crear múltiples salidas
  async createMany(exitId: number, items: CreateExitDetailDto[], type: 'VENTA' | 'CONSUMO' | 'DEVOLUCION'): Promise<ExitDetail[]> {
    const exit = await this.exitRepo.findOne({ where: { id: exitId } });
    if (!exit) throw new NotFoundException('Salida no encontrada');

    const result: ExitDetail[] = [];
    for (const dto of items) {
      const details = await this.create(exit, dto, type);
      result.push(...details);
    }
    return result;
  }

  // Crear una salida individual
  async create(exit: Exit, dto: CreateExitDetailDto, type: 'VENTA' | 'CONSUMO' | 'DEVOLUCION'): Promise<ExitDetail[]> {
    const product = await this.productRepo.findOne({ where: { id: dto.productId } });
    if (!product) throw new NotFoundException('Producto no encontrado');

    // Obtener batches con stock > 0, orden FEFO para productos con fecha de vencimiento
    const batches = await this.batchRepo.find({
      where: { product: { id: product.id }, quantity: MoreThan(0) },
      order: { expiration_date: 'ASC' },
    });

    if (!batches.length && type !== 'DEVOLUCION') {
      throw new BadRequestException('No hay stock disponible');
    }

    let remainingQty = dto.quantity;
    const createdDetails: ExitDetail[] = [];

    // En caso de devolución, buscar batch original para reingresar stock
    if (type === 'DEVOLUCION') {
      const originalBatch = await this.batchRepo.findOne({ where: { id: dto.originalBatchId } });
      if (!originalBatch) throw new NotFoundException('Batch original no encontrado para la devolución');

      // Crear exitDetail de devolución
      const exitDetail = this.exitDetailRepo.create({
        exit,
        product,
        batch: originalBatch,
        quantity: remainingQty,
        unit_price: originalBatch.entryDetail.unit_price,
        subtotal: remainingQty * originalBatch.entryDetail.unit_price,
      });

      await this.exitDetailRepo.save(exitDetail);

      // Reingresar stock al batch original
      originalBatch.quantity += remainingQty;
      await this.batchRepo.save(originalBatch);

      return [exitDetail];
    }

    // Para venta o consumo, ir descontando stock de los batches
    for (const batch of batches) {
      if (remainingQty <= 0) break;

      const qtyToTake = Math.min(batch.quantity, remainingQty);

      // Determinar precio según tipo
      const unitPrice = type === 'VENTA' ? dto.unit_price : batch.entryDetail.unit_price;

      const exitDetail = this.exitDetailRepo.create({
        exit,
        product,
        batch,
        quantity: qtyToTake,
        unit_price: unitPrice,
        subtotal: qtyToTake * unitPrice,
      });

      await this.exitDetailRepo.save(exitDetail);

      // Actualizar batch
      batch.quantity -= qtyToTake;
      await this.batchRepo.save(batch);

      remainingQty -= qtyToTake;
      createdDetails.push(exitDetail);
    }

    if (remainingQty > 0) {
      throw new BadRequestException('Stock insuficiente para cubrir la cantidad solicitada');
    }

    return createdDetails;
  }

  async findAll(): Promise<ExitDetail[]> {
    return this.exitDetailRepo.find({ relations: ['product', 'batch', 'exit'] });
  }

  async findOne(id: number): Promise<ExitDetail> {
    const detail = await this.exitDetailRepo.findOne({ where: { id }, relations: ['product', 'batch', 'exit'] });
    if (!detail) throw new NotFoundException('Detalle no encontrado');
    return detail;
  }
}
