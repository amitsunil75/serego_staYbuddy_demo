import { Body, Controller, Post, UnauthorizedException } from '@nestjs/common';
import { AuthService } from './auth.service';
import { IsNotEmpty, IsString, Length } from 'class-validator';

class LoginDto {
  @IsString()
  @IsNotEmpty()
  username!: string;

  @IsString()
  @IsNotEmpty()
  password!: string;
}

class MpinLoginDto {
  @IsString()
  @IsNotEmpty()
  username!: string;

  @IsString()
  @Length(4, 4)
  mpin!: string;
}

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('login')
  login(@Body() dto: LoginDto) {
    const user = this.authService.validateUser(dto.username, dto.password);
    if (!user) throw new UnauthorizedException('Invalid credentials');
    return this.authService.login(user);
  }

  @Post('mpin-login')
  mpinLogin(@Body() dto: MpinLoginDto) {
    const result = this.authService.mpinLogin(dto.username, dto.mpin);
    if (!result) throw new UnauthorizedException('Invalid MPIN');
    return result;
  }
}
