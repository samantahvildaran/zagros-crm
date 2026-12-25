import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { AdminUser } from '../auth/entities/admin-user.entity';
import type { AuthenticatedAdmin } from '../auth/guards/admin-jwt.guard';
import {
  type AdminPermissionKey,
  expandAdminPermissions,
} from './admin-permissions.constants';
import { ADMIN_REQUIRED_PERMISSIONS } from './require-admin-permissions.decorator';

@Injectable()
export class AdminPermissionGuard implements CanActivate {
  constructor(
    private readonly reflector: Reflector,
    @InjectRepository(AdminUser)
    private readonly admins: Repository<AdminUser>,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const required =
      this.reflector.getAllAndOverride<AdminPermissionKey[]>(
        ADMIN_REQUIRED_PERMISSIONS,
        [context.getHandler(), context.getClass()],
      ) || [];

    if (required.length === 0) return true;

    const request = context.switchToHttp().getRequest<{
      admin?: AuthenticatedAdmin;
    }>();

    const adminId = request.admin?.id;
    if (!adminId) {
      throw new UnauthorizedException('نشست ادمین نامعتبر است');
    }

    const admin = await this.admins.findOne({
      where: { id: adminId, active: true },
      select: ['id', 'active', 'permissionMenus'],
    });

    if (!admin) {
      throw new UnauthorizedException('نشست ادمین نامعتبر است');
    }

    const granted = new Set(expandAdminPermissions(admin.permissionMenus));

    if (!required.every((permission) => granted.has(permission))) {
      throw new ForbiddenException('مجوز انجام این عملیات را ندارید');
    }

    return true;
  }
}
