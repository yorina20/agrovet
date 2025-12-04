import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Exit } from './entities/exit.entity';
import { User } from '../user/entities/user.entity';
import { CreateExitDto } from './dto/create-exit.dto';
import { UpdateExitDto } from './dto/update-exit.dto';
import { ExitDetailService } from 'src/exitdetail/exitdetail.service';

@Injectable()
export class ExitService {
  constructor(
    @InjectRepository(Exit)
    private readonly exitRepository: Repository<Exit>,

    @InjectRepository(User)
    private readonly userRepository: Repository<User>,

    private readonly exitDetailService: ExitDetailService,
  ) {}

  // CREAR SALIDA
  async create(dto: CreateExitDto, type: 'VENTA' | 'CONSUMO' | 'DEVOLUCION'): Promise<Exit> {
    const user = await this.userRepository.findOne({
      where: { id: dto.userId },
    });
    if (!user) throw new NotFoundException(`User with id ${dto.userId} not found`);

    // Crear cabecera
    const exit = this.exitRepository.create({
      user,
      date: new Date(dto.date),
      reason: dto.reason,
    });

    const savedExit = await this.exitRepository.save(exit);

    // Crear detalles
    if (dto.details && dto.details.length > 0) {
      await this.exitDetailService.createMany(savedExit.id, dto.details, type);
    }

    // Retornar salida completa
    return this.findOne(savedExit.id);
  }

  // LISTAR
  findAll(): Promise<Exit[]> {
    return this.exitRepository.find({
      relations: ['user', 'details'],
      order: { id: 'DESC' },
    });
  }

  // BUSCAR UNO
  async findOne(id: number): Promise<Exit> {
    const exit = await this.exitRepository.findOne({
      where: { id },
      relations: ['user', 'details'],
    });
    if (!exit) throw new NotFoundException(`Exit with id ${id} not found`);
    return exit;
  }

  // ACTUALIZAR
  async update(id: number, dto: UpdateExitDto): Promise<Exit> {
    const exit = await this.findOne(id);

    if (dto.userId) {
      const user = await this.userRepository.findOne({ where: { id: dto.userId } });
      if (!user) throw new NotFoundException(`User with id ${dto.userId} not found`);
      exit.user = user;
    }

    if (dto.date) exit.date = new Date(dto.date);
    if (dto.reason) exit.reason = dto.reason;

    return await this.exitRepository.save(exit);
  }

  // ELIMINAR
  async remove(id: number): Promise<void> {
    const exit = await this.exitRepository.findOne({
      where: { id },
      relations: ['details'],
    });

    if (!exit) throw new NotFoundException(`Exit with id ${id} not found`);

    if (exit.details.length > 0) {
      throw new BadRequestException(
        'This exit has details and cannot be deleted. You must annul it instead.',
      );
    }

    await this.exitRepository.remove(exit);
  }
}
