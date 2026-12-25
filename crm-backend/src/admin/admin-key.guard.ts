import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { timingSafeEqual } from 'crypto';

@Injectable()
export class AdminKeyGuard implements CanActivate {
  constructor(private readonly configService: ConfigService) {}

  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest();
    const key = request.headers['x-admin-key'];
    const configuredKey = this.configService.get<string>('ADMIN_API_KEY');

    if (
      typeof key !== 'string' ||
      !configuredKey ||
      configuredKey.length < 32 ||
      !this.safeEqual(key, configuredKey)
    ) {
      throw new UnauthorizedException('دسترسی غیرمجاز');
    }

    return true;
  }

  private safeEqual(received: string, expected: string): boolean {
    const receivedBuffer = Buffer.from(received);
    const expectedBuffer = Buffer.from(expected);

    return (
      receivedBuffer.length === expectedBuffer.length &&
      timingSafeEqual(receivedBuffer, expectedBuffer)
    );
  }
}
