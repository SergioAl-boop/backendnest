import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateFoodDto } from './dto/create-food.dto';
import { UpdateFoodDto } from './dto/update-food.dto';
import { Food } from './entities/food.entity';
import { Repository } from 'typeorm/browser/repository/Repository.js';
import { InjectRepository } from '@nestjs/typeorm';

@Injectable()
export class FoodService {

  constructor(
    @InjectRepository(Food)
    private foodRepository: Repository<Food>
  ) {}
 async create(createFoodDto: CreateFoodDto) {
    const food = this.foodRepository.create(createFoodDto);
    return  this.foodRepository.save(food);
  }

   async getFoods() {
    const foods = await this.foodRepository.find();
    if (!foods) {
      throw new NotFoundException('No foods found');
    }
    return foods;
  }

  async findOne(id: number) {
    const food = await this.foodRepository.findOneBy({id});
    //const food = await this.foodRepository.findOne({ where: { id } });
    if (!food) {
      throw new NotFoundException(`Food not found with Id:${id}`);
    }
    return food;
  }

 async update(id: number, updateFoodDto: UpdateFoodDto) {
    const food = await this.findOne(id);
    if (!food) {
      throw new NotFoundException(`Food not found with Id:${id}`);
    }
   const updateFood= this.foodRepository.merge(food, updateFoodDto);
   return this.foodRepository.save(updateFood);
  }

 async remove(id: number) {
   const food = await this.foodRepository.findOneBy({id});
   if (!food) {
     throw new NotFoundException(`Food not found with Id:${id}`);
   }
   await this.foodRepository.delete(id);
   return { message: `Food with Id:${id} has been deleted successfully` };
 }
}
