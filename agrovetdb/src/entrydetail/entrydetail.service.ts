import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { EntryDetail } from './entities/entrydetail.entity';
import { CreateEntryDetailDto } from './dto/create-entrydetail.dto';
import { UpdateEntryDetailDto } from './dto/update-entrydetail.dto';
import { Entry } from '../entry/entities/entry.entity';
import { Product } from '../product/entities/product.entity';
import { Batch } from '../batch/entities/batch.entity';

@Injectable()
export class EntryDetailService {
  constructor(
    @InjectRepository(EntryDetail)
    private readonly entryDetailRepo: Repository<EntryDetail>,
    @InjectRepository(Entry)
    private readonly entryRepo: Repository<Entry>,
    @InjectRepository(Product)
    private readonly productRepo: Repository<Product>,
    @InjectRepository(Batch)
    private readonly batchRepo: Repository<Batch>,
  ) {}

  async createMany(entryId: number, details: CreateEntryDetailDto[]): Promise<EntryDetail[]> {
    const entry = await this.entryRepo.findOne({ where: { id: entryId } });
    if (!entry) throw new NotFoundException(`Entrada ID ${entryId} no encontrada`);

    const result: EntryDetail[] = [];

    for (const dto of details) {
      const product = await this.productRepo.findOne({
        where: { id: dto.productId },
        relations: ['unit', 'cluster'],
      });
      if (!product) throw new NotFoundException(`Producto ID ${dto.productId} no encontrado`);

      // Conversion según cluster
      const content = Number(product.unit.content_quantity) || 1;
      let quantityInBase = dto.quantity;
      switch (product.cluster.code) {
        case '00100':
          quantityInBase = dto.quantity;
          break;
        case '00200':
        case '00300':
          quantityInBase = dto.quantity * content;
          break;
      }

      // Crear EntryDetail
      const entryDetail = this.entryDetailRepo.create({
        entry,
        product,
        quantity: dto.quantity,
        unit_price: dto.unit_price,
        purchase_price: dto.purchase_price ?? dto.unit_price,
        subtotal: dto.quantity * dto.unit_price,
         storage_location: dto.storage_location ?? 'principal' 
      });
      const savedDetail = await this.entryDetailRepo.save(entryDetail);

      // Crear batch automáticamente
      const batch = this.batchRepo.create({
        product,
        entryDetail: savedDetail,
        quantity: quantityInBase,
        entry_date: new Date(),
        expiration_date: dto.expiration_date ? new Date(dto.expiration_date) : null,
      });
      await this.batchRepo.save(batch);

      result.push(savedDetail);
    }

    return result;
  }

  async findAll(): Promise<any[]> {
  const entryDetails = await this.entryDetailRepo.find({
    relations: [
      'entry',
      'entry.supplier',
      'product',
      'product.unit',
      'product.cluster',
      'product.subcategory',
      'product.subcategory.category',
      'batches',
      'batches.exitDetails'
    ],
    order: { id: 'DESC' },
  });

  // Calcular stock actual basado en batches
  return entryDetails.map(detail => {
    const stockActual = detail.batches?.reduce((sum, b) => {
      const used = b.exitDetails?.reduce((s, e) => s + Number(e.quantity), 0) || 0;
      return sum + (b.quantity - used);
    }, 0) ?? 0;

    return {
      ...detail,
      stockActual
    };
  });
}


  async findOne(id: number): Promise<EntryDetail> {
    const detail = await this.entryDetailRepo.findOne({
      where: { id },
      relations: ['entry', 'product', 'batches', 'batches.exitDetails'],
    });
    if (!detail) throw new NotFoundException(`EntryDetail ID ${id} no encontrado`);
    return detail;
  }

  async update(id: number, dto: UpdateEntryDetailDto): Promise<EntryDetail> {
  const detail = await this.entryDetailRepo.findOne({
    where: { id },
    relations: ['batches', 'batches.exitDetails', 'product', 'product.unit', 'product.cluster'],
  });
  if (!detail) throw new NotFoundException(`EntryDetail ID ${id} no encontrado`);

  // Verificar que ninguna batch tenga stock usado
  const totalUsed = detail.batches.reduce((sum, b) => {
    const used = b.exitDetails?.reduce((s, e) => s + Number(e.quantity), 0) || 0;
    return sum + used;
  }, 0);

  if (totalUsed > 0) {
    throw new BadRequestException('No se puede actualizar: parte del stock ya fue usado en salidas.');
  }

  // Actualizar solo las propiedades permitidas
  if (dto.quantity !== undefined) detail.quantity = dto.quantity;
  if (dto.unit_price !== undefined) detail.unit_price = dto.unit_price;
  if (dto.purchase_price !== undefined) detail.purchase_price = dto.purchase_price;
  if (dto.storage_location !== undefined) detail.storage_location = dto.storage_location;
  detail.subtotal = detail.quantity * detail.unit_price;

  const updated = await this.entryDetailRepo.save(detail);

  // Actualizar batch correspondiente según la conversión original
  for (const batch of detail.batches) {
    const content = Number(detail.product.unit.content_quantity) || 1;
    let quantityInBase = detail.quantity;
    switch (detail.product.cluster.code) {
      case '00100':
        quantityInBase = detail.quantity;
        break;
      case '00200':
      case '00300':
        quantityInBase = detail.quantity * content;
        break;
    }
    batch.quantity = quantityInBase;
    await this.batchRepo.save(batch);
  }

  return updated;
}


  async remove(id: number): Promise<{ message: string }> {
    const detail = await this.entryDetailRepo.findOne({
      where: { id },
      relations: ['batches', 'batches.exitDetails'],
    });
    if (!detail) throw new NotFoundException(`EntryDetail ID ${id} no encontrado`);

    // Verificar que ninguna batch tenga stock usado
    const totalUsed = detail.batches.reduce((sum, b) => {
      const used = b.exitDetails?.reduce((s, e) => s + Number(e.quantity), 0) || 0;
      return sum + used;
    }, 0);

    if (totalUsed > 0) {
      throw new BadRequestException('No se puede eliminar: parte del stock ya fue usado en salidas.');
    }

    // Eliminar batches
    for (const batch of detail.batches) {
      await this.batchRepo.remove(batch);
    }

    await this.entryDetailRepo.remove(detail);
    return { message: 'EntryDetail eliminado correctamente.' };
  }
}
