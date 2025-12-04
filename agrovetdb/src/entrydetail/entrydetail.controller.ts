import { Controller, Get, Post, Body, Param, Patch, Delete } from '@nestjs/common';
import { CreateEntryDetailDto } from './dto/create-entrydetail.dto';
import { UpdateEntryDetailDto } from './dto/update-entrydetail.dto';
import { EntryDetailService } from './entrydetail.service';

@Controller('entrydetail')
export class EntryDetailController {
  constructor(private readonly service: EntryDetailService) {}

  @Post()
  create(@Body() body: { entryId: number; details: CreateEntryDetailDto[] }) {
    return this.service.createMany(body.entryId, body.details);
  }

  @Get()
  findAll() {
    return this.service.findAll();
  }

  @Patch(':id')
  update(@Param('id') id: number, @Body() dto: UpdateEntryDetailDto) {
    return this.service.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id') id: number) {
    return this.service.remove(id);
  }
}
