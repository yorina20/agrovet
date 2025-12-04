import { Controller, Get, Post, Body, Param, Put, Delete } from '@nestjs/common';
import { ExitService } from './exit.service';
import { CreateExitDto } from './dto/create-exit.dto';
import { UpdateExitDto } from './dto/update-exit.dto';
import { Exit } from './entities/exit.entity';

@Controller('exit')
export class ExitController {
  constructor(private readonly exitService: ExitService) {}

  @Post()
  async create(
    @Body() dto: CreateExitDto,
    @Body('type') type: 'VENTA' | 'CONSUMO' | 'DEVOLUCION', // se pasa desde el body
  ): Promise<Exit> {
    return this.exitService.create(dto, type);
  }

  @Get()
  findAll(): Promise<Exit[]> {
    return this.exitService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: number): Promise<Exit> {
    return this.exitService.findOne(id);
  }

  @Put(':id')
  update(@Param('id') id: number, @Body() dto: UpdateExitDto): Promise<Exit> {
    return this.exitService.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id') id: number): Promise<void> {
    return this.exitService.remove(id);
  }
}
