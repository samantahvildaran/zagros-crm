import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UserStatus } from '../users/entities/user.entity';

@Injectable()
export class MobileAuthService {
  constructor(private readonly jwt: JwtService) {}

  userId(authorization?: string): string {
    const token = authorization?.match(/^Bearer\s+([^\s]+)$/i)?.[1];
    if (!token) throw new UnauthorizedException('توکن دسترسی ارسال نشده است');
    try {
      const payload = this.jwt.verify<{ sub?: string }>(token);
      if (!payload.sub) throw new Error('missing subject');
      return String(payload.sub);
    } catch {
      throw new UnauthorizedException('توکن دسترسی نامعتبر یا منقضی شده است');
    }
  }

  assertActive(user: { status?: UserStatus }) {
    if (user.status !== UserStatus.ACTIVE) {
      throw new UnauthorizedException('حساب کاربری فعال نیست');
    }
  }
}
