import {
  Body,
  Controller,
  Get,
  Headers,
  Post,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { LotteryService } from './lottery.service';
@Controller('lotteries')
export class LotteryController {
  constructor(
    private readonly service: LotteryService,
    private readonly jwt: JwtService,
  ) {}
  private userId(auth: string) {
    const t = auth?.replace(/^Bearer\s+/i, '');
    if (!t) throw new UnauthorizedException('توکن ارسال نشده');
    try {
      const p = this.jwt.verify(t, { secret: process.env.JWT_SECRET });
      if (!p?.sub) throw new Error();
      return String(p.sub);
    } catch {
      throw new UnauthorizedException('توکن نامعتبر است');
    }
  }
  @Get() list(@Headers('authorization') a: string) {
    return this.service.list(this.userId(a));
  }
  @Post() draw(@Headers('authorization') a: string, @Body() b: any) {
    return this.service.draw(this.userId(a), b);
  }
}
