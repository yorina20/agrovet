import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Subcategory } from './entities/subcategory.entity';
import { CreateSubcategoryDto } from './dto/create-subcategory.dto';
import { UpdateSubcategoryDto } from './dto/update-subcategory.dto';
import { Category } from '../category/entities/category.entity';

@Injectable()
export class SubcategoryService {
  constructor(
    @InjectRepository(Subcategory)
    private readonly subcategoryRepository: Repository<Subcategory>,
    @InjectRepository(Category)
    private readonly categoryRepository: Repository<Category>,
  ) {}

  async create(createDto: CreateSubcategoryDto) {
    const category = await this.categoryRepository.findOneBy({ id: createDto.categoryId });
    if (!category) throw new NotFoundException('Category not found');

    const subcategory = this.subcategoryRepository.create({
      name: createDto.name,
      category,
    });
    return this.subcategoryRepository.save(subcategory);
  }

  findAll() {
    return this.subcategoryRepository.find({ relations: ['category'] });
  }

  async findOne(id: number) {
    const subcategory = await this.subcategoryRepository.findOne({
      where: { id },
      relations: ['category'],
    });
    if (!subcategory) throw new NotFoundException('SubCategory not found');
    return subcategory;
  }

  async update(id: number, updateDto: UpdateSubcategoryDto) {
    const subcategory = await this.findOne(id);

    if (updateDto.categoryId) {
      const category = await this.categoryRepository.findOneBy({ id: updateDto.categoryId });
      if (!category) throw new NotFoundException('Category not found');
      subcategory.category = category;
    }

    if (updateDto.name) subcategory.name = updateDto.name;

    return this.subcategoryRepository.save(subcategory);
  }

  async remove(id: number) {
    const subcategory = await this.findOne(id);
    return this.subcategoryRepository.remove(subcategory);
  }
  async findByCategory(categoryId: number) {
  return this.subcategoryRepository.find({
    where: { category: { id: categoryId } },
    relations: ['category'],
  });
}

}
