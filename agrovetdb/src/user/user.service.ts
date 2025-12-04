// user.service.ts
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './entities/user.entity';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { Role } from '../role/entities/role.entity';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,

    @InjectRepository(Role)
    private readonly roleRepository: Repository<Role>,
  ) {}

  // Crear usuario
  async create(createUserDto: CreateUserDto): Promise<User> {
    const { roleId, password, ...userData } = createUserDto;

    const role = await this.roleRepository.findOne({ where: { id: roleId } });
    if (!role) throw new NotFoundException('Role not found');

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = this.userRepository.create({
      ...userData,
      password: hashedPassword,
      role,
      is_active: true,
    });

    return this.userRepository.save(user);
  }

  // Listar SOLO activos
  async findAll(): Promise<User[]> {
    return this.userRepository.find({
      
      relations: ['role'],
      order: { id: 'ASC' },
    });
  }

  // Buscar activo por ID
  async findOne(id: number): Promise<User> {
    const user = await this.userRepository.findOne({
      where: { id, is_active: true },
      relations: ['role'],
    });

    if (!user) throw new NotFoundException(`User ${id} not found`);
    return user;
  }

  // Editar usuario
 async update(id: number, updateUserDto: UpdateUserDto): Promise<User> {
  const user = await this.userRepository.findOne({
    where: { id }, // ❌ quitar is_active
    relations: ['role'],
  });

  if (!user) throw new NotFoundException(`User ${id} not found`);

  if (updateUserDto.password) {
    updateUserDto.password = await bcrypt.hash(updateUserDto.password, 10);
  }

  Object.assign(user, updateUserDto);
  return this.userRepository.save(user);
}


  // SOFT DELETE -> Inhabilitar usuario
  async remove(id: number): Promise<void> {
    const user = await this.findOne(id);
    user.is_active = false; // marca como inhabilitado
    await this.userRepository.save(user);
  }

  // Reactivar
  async enable(id: number): Promise<void> {
    const user = await this.userRepository.findOne({ where: { id } });

    if (!user) throw new NotFoundException(`User ${id} not found`);

    user.is_active = true;
    await this.userRepository.save(user);
  }

  // Para login
  async findByEmail(email: string): Promise<User | null> {
    return this.userRepository.findOne({
      where: { email, is_active: true },
      relations: ['role'],
    });
  }
}
