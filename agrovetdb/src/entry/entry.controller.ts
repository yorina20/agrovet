import { Controller, Get, Post, Body, Param, Patch, Delete } from '@nestjs/common';
import { EntryService } from './entry.service';
import { CreateEntryDto } from './dto/create-entry.dto';
import { UpdateEntryDto } from './dto/update-entry.dto';
import { Entry } from './entities/entry.entity';

@Controller('entry')
export class EntryController {
  constructor(private readonly entryService: EntryService) {}

  @Post()
  create(@Body() createEntryDto: CreateEntryDto): Promise<Entry> {
    return this.entryService.create(createEntryDto);
  }

  @Get()
  findAll(): Promise<Entry[]> {
    return this.entryService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: number): Promise<Entry> {
    return this.entryService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id') id: number, @Body() updateEntryDto: UpdateEntryDto): Promise<Entry> {
    return this.entryService.update(id, updateEntryDto);
  }

  @Delete(':id')
  remove(@Param('id') id: number): Promise<void> {
    return this.entryService.remove(id);
  }
}
