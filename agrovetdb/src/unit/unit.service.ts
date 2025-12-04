import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Unit } from './entities/unit.entity';
import { CreateUnitDto } from './dto/create-unit.dto';
import { UpdateUnitDto } from './dto/update-unit.dto';
import { Product } from '../product/entities/product.entity';

@Injectable()
export class UnitService {
  constructor(
    @InjectRepository(Unit)
    private readonly unitRepo: Repository<Unit>,
    @InjectRepository(Product)
    private readonly productRepo: Repository<Product>,
  ) {}

  async create(dto: CreateUnitDto): Promise<Unit> {
    const unit = this.unitRepo.create(dto);
    return this.unitRepo.save(unit);
  }

  async findAll(): Promise<Unit[]> {
    return this.unitRepo.find({ relations: ['products'], order: { name: 'ASC' } });
  }

  async findOne(id: number): Promise<Unit> {
    const unit = await this.unitRepo.findOne({ where: { id }, relations: ['products'] });
    if (!unit) throw new NotFoundException(`Unidad con ID ${id} no encontrada`);
    return unit;
  }

  async update(id: number, dto: UpdateUnitDto): Promise<Unit> {
    const unit = await this.findOne(id);
    Object.assign(unit, dto);
    return this.unitRepo.save(unit);
  }

  async remove(id: number): Promise<{ message: string }> {
    const unit = await this.findOne(id);
    const products = await this.productRepo.find({ where: { unit: { id } } });
    if (products.length > 0) {
      throw new BadRequestException('No se puede eliminar la unidad, tiene productos asociados');
    }
    await this.unitRepo.remove(unit);
    return { message: 'Unidad eliminada correctamente' };
  }
}
