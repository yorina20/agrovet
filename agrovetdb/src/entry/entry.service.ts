import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Entry } from './entities/entry.entity';
import { CreateEntryDto } from './dto/create-entry.dto';
import { UpdateEntryDto } from './dto/update-entry.dto';
import { Supplier } from '../supplier/entities/supplier.entity';
import { User } from '../user/entities/user.entity';
import { EntryDetailService } from 'src/entrydetail/entrydetail.service';

@Injectable()
export class EntryService {
  constructor(
    @InjectRepository(Entry)
    private readonly entryRepository: Repository<Entry>,

    @InjectRepository(Supplier)
    private readonly supplierRepository: Repository<Supplier>,

    @InjectRepository(User)
    private readonly userRepository: Repository<User>,

    private readonly entryDetailService: EntryDetailService,
  ) {}

  async create(dto: CreateEntryDto): Promise<Entry> {
    const supplier = await this.supplierRepository.findOne({
      where: { id: dto.supplierId },
    });
    if (!supplier)
      throw new NotFoundException(`Supplier with id ${dto.supplierId} not found`);

    const user = await this.userRepository.findOne({
      where: { id: dto.userId },
    });
    if (!user)
      throw new NotFoundException(`User with id ${dto.userId} not found`);

    // Crear cabecera
    const entry = this.entryRepository.create({
      supplier,
      user,
      entryDate: new Date(dto.entryDate),
      documentType: dto.documentType,
      referralGuide: dto.referralGuide,
      documentNumber: dto.documentNumber,
    });

    const savedEntry = await this.entryRepository.save(entry);

    // Crear detalles
    if (dto.details && dto.details.length > 0) {
      await this.entryDetailService.createMany(savedEntry.id, dto.details);
    }

    // Retornar la entrada con detalles incluidos
    return this.findOne(savedEntry.id);
  }

  findAll(): Promise<Entry[]> {
    return this.entryRepository.find({
      relations: ['supplier', 'user', 'details'],
      order: { id: 'DESC' },
    });
  }

  async findOne(id: number): Promise<Entry> {
    const entry = await this.entryRepository.findOne({
      where: { id },
      relations: ['supplier', 'user', 'details'],
    });

    if (!entry)
      throw new NotFoundException(`Entry with id ${id} not found`);

    return entry;
  }

  async update(id: number, dto: UpdateEntryDto): Promise<Entry> {
    const entry = await this.findOne(id);

    if (dto.supplierId) {
      const supplier = await this.supplierRepository.findOne({
        where: { id: dto.supplierId },
      });
      if (!supplier)
        throw new NotFoundException(`Supplier with id ${dto.supplierId} not found`);
      entry.supplier = supplier;
    }

    if (dto.userId) {
      const user = await this.userRepository.findOne({
        where: { id: dto.userId },
      });
      if (!user)
        throw new NotFoundException(`User with id ${dto.userId} not found`);
      entry.user = user;
    }

    if (dto.entryDate) {
      entry.entryDate = new Date(dto.entryDate);
    }

    if (dto.documentType !== undefined) {
      entry.documentType = dto.documentType;
    }

    if (dto.referralGuide !== undefined) {
      entry.referralGuide = dto.referralGuide;
    }

    if (dto.documentNumber !== undefined) {
      entry.documentNumber = dto.documentNumber;
    }

    return await this.entryRepository.save(entry);
  }

  async remove(id: number): Promise<void> {
    const entry = await this.entryRepository.findOne({
      where: { id },
      relations: ['details'],
    });

    if (!entry)
      throw new NotFoundException(`Entry with id ${id} not found`);

    if (entry.details.length > 0) {
      throw new BadRequestException(
        'This entry has details and cannot be deleted. You must annul it instead.'
      );
    }

    await this.entryRepository.remove(entry);
  }
}
