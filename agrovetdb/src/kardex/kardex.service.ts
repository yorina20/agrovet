import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Kardex } from './entities/kardex.entity';
import { CreateKardexDto } from './dto/create-kardex.dto';
import { UpdateKardexDto } from './dto/update-kardex.dto';
import { EntryDetail } from '../entrydetail/entities/entrydetail.entity';
import { ExitDetail } from '../exitdetail/entities/exitdetail.entity';

@Injectable()
export class KardexService {
  constructor(
    @InjectRepository(Kardex)
    private readonly kardexRepository: Repository<Kardex>,
    @InjectRepository(EntryDetail)
    private readonly entryDetailRepository: Repository<EntryDetail>,
    @InjectRepository(ExitDetail)
    private readonly exitDetailRepository: Repository<ExitDetail>,
  ) {}

  async create(dto: CreateKardexDto): Promise<Kardex> {
    let entryDetail: EntryDetail | null = null;
    let exitDetail: ExitDetail | null = null;

    if (dto.entryDetailId) {
      entryDetail = await this.entryDetailRepository.findOne({ where: { id: dto.entryDetailId } });
      if (!entryDetail) throw new NotFoundException(`Detalle de entrada ${dto.entryDetailId} no encontrado`);
    }

    if (dto.exitDetailId) {
      exitDetail = await this.exitDetailRepository.findOne({ where: { id: dto.exitDetailId } });
      if (!exitDetail) throw new NotFoundException(`Detalle de salida ${dto.exitDetailId} no encontrado`);
    }

   const kardex = this.kardexRepository.create({ entryDetail, exitDetail });
   return this.kardexRepository.save(kardex);

  }

  async findAll(): Promise<any[]> {
  const kardex = await this.kardexRepository.find({
    relations: [
      'entryDetail',
      'entryDetail.product',
      'entryDetail.unitPresentation',

      'exitDetail',
      'exitDetail.product',
      'exitDetail.unitPresentation',
    ],
    order: { created_at: 'DESC' }
  });

  // 🔥 Formateamos datos para que el frontend reciba EXACTAMENTE lo que espera
  return kardex.map(k => ({
    id: k.id,
    entry_detail_id: k.entryDetail ? k.entryDetail.id : null,
    exit_detail_id: k.exitDetail ? k.exitDetail.id : null,
    created_at: k.created_at
  }));
}

  async findOne(id: number): Promise<Kardex> {
    const kardex = await this.kardexRepository.findOne({
      where: { id },
      relations: ['entryDetail', 'exitDetail'],
    });
    if (!kardex) throw new NotFoundException(`Kardex con ID ${id} no encontrado`);
    return kardex;
  }

  async update(id: number, dto: UpdateKardexDto): Promise<Kardex> {
    const kardex = await this.findOne(id);

    if (dto.entryDetailId) {
      const entryDetail = await this.entryDetailRepository.findOne({ where: { id: dto.entryDetailId } });
      if (!entryDetail) throw new NotFoundException(`Detalle de entrada ${dto.entryDetailId} no encontrado`);
      kardex.entryDetail = entryDetail;
    }

    if (dto.exitDetailId) {
      const exitDetail = await this.exitDetailRepository.findOne({ where: { id: dto.exitDetailId } });
      if (!exitDetail) throw new NotFoundException(`Detalle de salida ${dto.exitDetailId} no encontrado`);
      kardex.exitDetail = exitDetail;
    }

    return this.kardexRepository.save(kardex);
  }

  async remove(id: number): Promise<{ message: string }> {
    const kardex = await this.findOne(id);
    await this.kardexRepository.remove(kardex);
    return { message: 'Registro de kardex eliminado correctamente' };
  }
}
