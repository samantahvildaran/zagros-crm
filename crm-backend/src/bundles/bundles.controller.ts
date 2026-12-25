import {
  Body,
  Controller,
  Delete,
  Get,
  Headers,
  Param,
  Patch,
  Post,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { BundlesService } from './bundles.service';

@Controller('smart-bundles')
export class BundlesController {
  constructor(
    private readonly service: BundlesService,
    private readonly jwt: JwtService,
  ) {}

  private userId(auth: string) {
    const token = auth?.replace(/^Bearer\s+/i, '');

    if (!token) {
      throw new UnauthorizedException('توکن ارسال نشده');
    }

    try {
      const payload = this.jwt.verify(token, {
        secret: process.env.JWT_SECRET,
      });

      if (!payload?.sub) throw new Error();

      return String(payload.sub);
    } catch {
      throw new UnauthorizedException('توکن نامعتبر است');
    }
  }

  @Get()
  list(@Headers('authorization') auth: string) {
    return this.service.list(this.userId(auth));
  }

  @Get('effectiveness')
  effectiveness(@Headers('authorization') auth: string) {
    return this.service.effectiveness(this.userId(auth));
  }

  @Post()
  create(@Headers('authorization') auth: string, @Body() body: any) {
    return this.service.create(this.userId(auth), body);
  }

  @Patch(':id')
  update(
    @Headers('authorization') auth: string,
    @Param('id') id: string,
    @Body() body: any,
  ) {
    return this.service.update(this.userId(auth), id, body);
  }

  @Delete(':id')
  remove(@Headers('authorization') auth: string, @Param('id') id: string) {
    return this.service.remove(this.userId(auth), id);
  }
}
