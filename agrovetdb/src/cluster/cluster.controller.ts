import { Controller, Get, Post, Patch, Delete, Body, Param } from '@nestjs/common';
import { ClusterService } from './cluster.service';
import { CreateClusterDto } from './dto/create-cluster.dto';
import { UpdateClusterDto } from './dto/update-cluster.dto';

@Controller('cluster')
export class ClusterController {
  constructor(private readonly clusterService: ClusterService) {}

  @Post()
  create(@Body() dto: CreateClusterDto) {
    return this.clusterService.create(dto);
  }

  @Get()
  findAll() {
    return this.clusterService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: number) {
    return this.clusterService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id') id: number, @Body() dto: UpdateClusterDto) {
    return this.clusterService.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id') id: number) {
    return this.clusterService.remove(id);
  }
}
