import {
  Body,
  Controller,
  Get,
  Headers,
  HttpCode,
  HttpStatus,
  Post,
} from '@nestjs/common';
import { SkipThrottle } from '@nestjs/throttler';
import { AdminAuthService } from './admin-auth.service';
import { LoginDto } from './dto/login.dto';

@Controller('admin/auth')
export class AdminAuthController {
  constructor(private readonly authService: AdminAuthService) {}

  @Post('login')
  @HttpCode(HttpStatus.OK)
  login(@Body() dto: LoginDto) {
    return this.authService.login(dto);
  }

  @Get('profile')
  @SkipThrottle({ default: true })
  profile(@Headers('authorization') authorization: string) {
    return this.authService.profile(authorization);
  }

  @Post('logout')
  @HttpCode(HttpStatus.OK)
  @SkipThrottle({ default: true })
  logout(@Headers('authorization') authorization: string) {
    return { message: 'با موفقیت خارج شدید' };
  }
}
