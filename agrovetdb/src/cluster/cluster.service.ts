import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Cluster } from './entities/cluster.entity';
import { CreateClusterDto } from './dto/create-cluster.dto';
import { UpdateClusterDto } from './dto/update-cluster.dto';

@Injectable()
export class ClusterService {
  constructor(
    @InjectRepository(Cluster)
    private readonly clusterRepo: Repository<Cluster>,
  ) {}

  async create(dto: CreateClusterDto): Promise<Cluster> {
    const cluster = this.clusterRepo.create(dto);
    return this.clusterRepo.save(cluster);
  }

  async findAll(): Promise<Cluster[]> {
    return this.clusterRepo.find({ order: { name: 'ASC' } });
  }

  async findOne(id: number): Promise<Cluster> {
    const cluster = await this.clusterRepo.findOne({ where: { id } });
    if (!cluster) throw new NotFoundException(`Cluster con ID ${id} no encontrado`);
    return cluster;
  }

  async update(id: number, dto: UpdateClusterDto): Promise<Cluster> {
    const cluster = await this.findOne(id);
    Object.assign(cluster, dto);
    return this.clusterRepo.save(cluster);
  }

  async remove(id: number): Promise<{ message: string }> {
    const cluster = await this.findOne(id);
    return this.clusterRepo.remove(cluster).then(() => ({ message: 'Cluster eliminado correctamente' }));
  }
}
