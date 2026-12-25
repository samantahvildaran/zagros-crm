import {
  Controller,
  Delete,
  Get,
  Headers,
  Param,
  Post,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { NotificationsService } from './notifications.service';

@Controller('notifications')
export class NotificationsController {
  constructor(
    private readonly notifications: NotificationsService,
    private readonly jwt: JwtService,
  ) {}

  private userId(authorization?: string) {
    try {
      const payload = this.jwt.verify<{
        sub?: string;
        type?: string;
      }>(authorization?.replace(/^Bearer\s+/i, '') || '', {
        secret: process.env.JWT_SECRET,
      });

      if (!payload.sub || payload.type === 'admin') {
        throw new UnauthorizedException('توکن نامعتبر است');
      }

      return String(payload.sub);
    } catch {
      throw new UnauthorizedException('توکن نامعتبر است');
    }
  }

  @Get()
  list(@Headers('authorization') authorization: string) {
    return this.notifications.list(this.userId(authorization));
  }

  @Post('read-all')
  readAll(@Headers('authorization') authorization: string) {
    return this.notifications.readAll(this.userId(authorization));
  }

  @Post(':id/read')
  read(
    @Headers('authorization') authorization: string,
    @Param('id') id: string,
  ) {
    return this.notifications.read(this.userId(authorization), id);
  }

  @Delete(':id')
  remove(
    @Headers('authorization') authorization: string,
    @Param('id') id: string,
  ) {
    return this.notifications.remove(this.userId(authorization), id);
  }
}
