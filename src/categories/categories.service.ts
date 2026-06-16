import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateCategoryDto } from './dto/create-category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Categories } from './entities/category.entity';

@Injectable()
export class CategoriesService {

  constructor(
    @InjectRepository(Categories)
    private categoriesRepository: Repository<Categories>,
  ) {}

  async create(createCategoryDto: CreateCategoryDto) {
    const category = this.categoriesRepository.create(createCategoryDto);
    return this.categoriesRepository.save(category);
  }

  async findAll() {
    const categories = await this.categoriesRepository.find();

    if (!categories.length) {
      throw new NotFoundException('No categories found');
    }

    return categories;
  }

  async findOne(id: number) {
    const category = await this.categoriesRepository.findOneBy({ id });

    if (!category) {
      throw new NotFoundException(`Category not found with Id:${id}`);
    }

    return category;
  }

  async update(id: number, updateCategoryDto: UpdateCategoryDto) {
    const category = await this.findOne(id);

    const updatedCategory = this.categoriesRepository.merge(
      category,
      updateCategoryDto,
    );

    return this.categoriesRepository.save(updatedCategory);
  }

  async remove(id: number) {
    const category = await this.findOne(id);

    await this.categoriesRepository.delete(id);

    return {
      message: `Category with Id:${id} has been deleted successfully`,
    };
  }
}