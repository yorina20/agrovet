import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, MoreThan } from 'typeorm';
import { Batch } from './entities/batch.entity';
import { Product } from '../product/entities/product.entity';

@Injectable()
export class BatchService {
  constructor(
    @InjectRepository(Batch) private batchRepo: Repository<Batch>,
    @InjectRepository(Product) private productRepo: Repository<Product>,
  ) {}

  // GET ALL BATCHES
  async findAll(): Promise<Batch[]> {
    return this.batchRepo.find({
      relations: ['product', 'entryDetail', 'exitDetails'],
      order: { id: 'DESC' },
    });
  }

  // GET ONE BATCH
  async findOne(id: number): Promise<Batch> {
    const batch = await this.batchRepo.findOne({
      where: { id },
      relations: ['product', 'entryDetail', 'exitDetails'],
    });
    if (!batch) throw new NotFoundException(`Batch ID ${id} no encontrado`);
    return batch;
  }

  // GET BATCHES CON STOCK DISPONIBLE
  async getAvailableBatches(productId?: number) {
    const where = productId ? { product: { id: productId }, quantity: MoreThan(0) } : { quantity: MoreThan(0) };
    return this.batchRepo.find({
      where,
      relations: ['product', 'entryDetail'],
      order: { expiration_date: 'ASC', entry_date: 'ASC' }, // FEFO / FIFO
    });
  }

  // ALERTAS POR EXPIRACION
  private daysUntil(date: Date): number {
    const today = new Date();
    const diff = new Date(date).getTime() - today.getTime();
    return Math.ceil(diff / (1000 * 60 * 60 * 24));
  }

  async getExpiringBatches(maxDays = 30) {
    const batches = await this.batchRepo.find({ relations: ['product'] });
    return batches
      .filter(b => b.expiration_date)
      .map(b => {
        const daysLeft = this.daysUntil(b.expiration_date!);
        return {
          batch: b,
          daysLeft,
          alertLevel: daysLeft < 0 ? 'critical' : daysLeft <= 7 ? 'high' : daysLeft <= 15 ? 'medium' : 'low',
        };
      })
      .filter(b => b.daysLeft <= maxDays)
      .sort((a, b) => a.daysLeft - b.daysLeft);
  }

  // DASHBOARD RESUMEN
  async getDashboardSummary(maxDays = 30) {
    const expiring = await this.getExpiringBatches(maxDays);
    const expired = expiring.filter(e => e.daysLeft < 0).length;
    const soon = expiring.filter(e => e.daysLeft >= 0 && e.daysLeft <= 7).length;
    return {
      totalExpiring: expiring.length,
      expired,
      soon,
      expiringList: expiring,
    };
  }
}
