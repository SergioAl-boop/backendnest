import { PartialType } from '@nestjs/mapped-types';
import { RegisterUserDto} from './Register.dto';

export class UpdateUserDto extends PartialType(RegisterUserDto) {}
