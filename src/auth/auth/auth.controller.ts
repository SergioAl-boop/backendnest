import { Body, Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
import { LoginUserDto } from 'src/users/dto/login.dto';


@Controller('auth')
export class AuthController {
    constructor(private authService: AuthService) {}
    @Post('login')
  login(@Body() dto: LoginUserDto) {
    return this.authService.login({ email: dto.email, password: dto.password });
  }
}
