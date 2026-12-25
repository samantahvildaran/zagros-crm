import {
  Body,
  Controller,
  Get,
  Headers,
  Param,
  Put,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { MarketingSettingsService } from './marketing-settings.service';

@Controller('marketing-settings')
export class MarketingSettingsController {
  constructor(
    private readonly service: MarketingSettingsService,
    private readonly jwt: JwtService,
  ) {}
  private userId(auth: string) {
    const token = auth?.replace(/^Bearer\s+/i, '');
    if (!token) throw new UnauthorizedException('توکن ارسال نشده');
    try {
      const p = this.jwt.verify(token, { secret: process.env.JWT_SECRET });
      if (!p?.sub) throw new Error();
      return String(p.sub);
    } catch {
      throw new UnauthorizedException('توکن نامعتبر است');
    }
  }
  @Get(':key') get(
    @Headers('authorization') auth: string,
    @Param('key') key: string,
  ) {
    return this.service.get(this.userId(auth), key);
  }
  @Put(':key') put(
    @Headers('authorization') auth: string,
    @Param('key') key: string,
    @Body() body: { value: Record<string, any> },
  ) {
    return this.service.upsert(this.userId(auth), key, body?.value);
  }
}
