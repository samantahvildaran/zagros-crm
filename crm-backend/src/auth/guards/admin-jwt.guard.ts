import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { AdminUser } from '../entities/admin-user.entity';

export type AuthenticatedAdmin = {
  id: string;
  username: string;
};

@Injectable()
export class AdminJwtGuard implements CanActivate {
  constructor(
    private readonly jwt: JwtService,
    private readonly config: ConfigService,
    @InjectRepository(AdminUser)
    private readonly admins: Repository<AdminUser>,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest<{
      headers: Record<string, string | string[] | undefined>;
      admin?: AuthenticatedAdmin;
    }>();

    const authorization = request.headers.authorization;
    const rawAuthorization = Array.isArray(authorization)
      ? authorization[0]
      : authorization;

    const token = String(rawAuthorization || '').replace(/^Bearer\s+/i, '');
    if (!token) {
      throw new UnauthorizedException('توکن ادمین ارسال نشده است');
    }

    const secret = this.config.get<string>('JWT_SECRET')?.trim();
    if (!secret) {
      throw new UnauthorizedException('سرویس احراز هویت پیکربندی نشده است');
    }

    try {
      const payload = this.jwt.verify<{
        sub?: string;
        username?: string;
        type?: string;
      }>(token, { secret });

      if (!payload.sub || payload.type !== 'admin') {
        throw new Error('invalid admin token');
      }

      const admin = await this.admins.findOne({
        where: { id: String(payload.sub), active: true },
        select: ['id', 'username', 'active'],
      });

      if (!admin) {
        throw new Error('admin not found');
      }

      request.admin = {
        id: admin.id,
        username: admin.username,
      };

      return true;
    } catch {
      throw new UnauthorizedException('نشست ادمین نامعتبر است');
    }
  }
}
