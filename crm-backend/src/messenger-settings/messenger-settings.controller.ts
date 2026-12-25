import {
  Body,
  Controller,
  Get,
  Headers,
  Param,
  Patch,
  Post,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { MessengerSettingsService } from './messenger-settings.service';

@Controller('messenger-settings')
export class MessengerSettingsController {
  constructor(
    private readonly messengerSettingsService: MessengerSettingsService,
    private readonly jwtService: JwtService,
  ) {}

  private userId(authHeader?: string) {
    const token = authHeader?.match(/^Bearer ([^\s]+)$/)?.[1];

    if (!token) {
      throw new UnauthorizedException('توکن نامعتبر است');
    }

    try {
      const decoded: any = this.jwtService.verify(token);

      if (!decoded?.sub) {
        throw new Error('missing sub');
      }

      return String(decoded.sub);
    } catch {
      throw new UnauthorizedException('توکن نامعتبر است');
    }
  }

  @Get()
  async list(@Headers('authorization') authHeader: string) {
    const data = await this.messengerSettingsService.listForUser(
      this.userId(authHeader),
    );

    return { data };
  }

  @Patch(':platform')
  async update(
    @Headers('authorization') authHeader: string,
    @Param('platform') platform: string,
    @Body() body: any,
  ) {
    const data = await this.messengerSettingsService.update(
      this.userId(authHeader),
      platform,
      body,
    );

    return {
      message: 'تنظیمات پیام‌رسان ذخیره شد',
      data,
    };
  }

  @Post(':platform/test')
  test(
    @Headers('authorization') authHeader: string,
    @Param('platform') platform: string,
  ) {
    return this.messengerSettingsService.testConnection(
      this.userId(authHeader),
      platform,
    );
  }
}
