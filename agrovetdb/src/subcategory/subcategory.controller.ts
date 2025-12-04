import { Controller, Get, Post, Body, Param, Patch, Delete, ParseIntPipe } from '@nestjs/common';
import { SubcategoryService } from './subcategory.service';
import { CreateSubcategoryDto } from './dto/create-subcategory.dto';
import { UpdateSubcategoryDto } from './dto/update-subcategory.dto';

@Controller('subcategory')
export class SubcategoryController {
  constructor(private readonly subCategoryService: SubcategoryService) {}

  @Post()
  create(@Body() createDto: CreateSubcategoryDto) {
    return this.subCategoryService.create(createDto);
  }

  @Get()
  findAll() {
    return this.subCategoryService.findAll();
  }

  @Get('category/:id')
findByCategory(@Param('id', ParseIntPipe) id: number) {
  return this.subCategoryService.findByCategory(id);
}


  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() updateDto: UpdateSubcategoryDto) {
    return this.subCategoryService.update(id, updateDto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.subCategoryService.remove(id);
  }
}
