import { ConflictException, Injectable } from '@nestjs/common';
import {  RegisterUserDto } from './dto/Register.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import * as bcrypt from 'bcrypt';
import { User } from './entities/user.entity';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
  ) {}

  async create(registerUserDto: RegisterUserDto) {
    const exist= await this.usersRepository.findOne({where:{email:registerUserDto.email}});
    if(exist)throw new ConflictException('Email already exists');{}
    const hashed= await bcrypt.hash(registerUserDto.password, 10);
    const user = this.usersRepository.create({
      ...registerUserDto,
      password: hashed,
    });
    return this.usersRepository.save(user);
   
  }

  async findByEmail(email: string) {
    return this.usersRepository
      .createQueryBuilder('user')
      .addSelect('user.password')
      .where('user.email = :email', { email })
      .getOne();
  }

  async findById(id: number) {
    return this.usersRepository.findOne({ where: { id } });
  }
  

  findAll() {
    return `This action returns all users`;
  }

  findOne(id: number) {
    return `This action returns a #${id} user`;
  }

  update(id: number, updateUserDto: UpdateUserDto) {
    return `This action updates a #${id} user`;
  }

  remove(id: number) {
    return `This action removes a #${id} user`;
  }
}
