import { Controller, Get, Post, Param, Body, Patch, Delete } from '@nestjs/common';
import { KardexService } from './kardex.service';
import { CreateKardexDto } from './dto/create-kardex.dto';
import { UpdateKardexDto } from './dto/update-kardex.dto';

@Controller('kardex')
export class KardexController {
  constructor(private readonly kardexService: KardexService) {}

  @Post()
  create(@Body() dto: CreateKardexDto) {
    return this.kardexService.create(dto);
  }

  @Get()
  findAll() {
    return this.kardexService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: number) {
    return this.kardexService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id') id: number, @Body() dto: UpdateKardexDto) {
    return this.kardexService.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id') id: number) {
    return this.kardexService.remove(id);
  }
}
