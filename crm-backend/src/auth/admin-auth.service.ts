import { Injectable, UnauthorizedException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { Repository } from 'typeorm';
import { AdminUser } from './entities/admin-user.entity';
import { LoginDto } from './dto/login.dto';
import {
  ADMIN_PERMISSION_KEYS,
  expandAdminPermissions,
} from '../admin/admin-permissions.constants';

@Injectable()
export class AdminAuthService {
  constructor(
    @InjectRepository(AdminUser)
    private readonly admins: Repository<AdminUser>,
    private readonly jwtService: JwtService,
  ) {}

  private primaryAdminUsername() {
    return String(process.env.ADMIN_USERNAME || 'admin').trim();
  }

  private isPrimaryAdmin(admin: AdminUser) {
    return admin.username === this.primaryAdminUsername();
  }

  /**
   * ادمین اصلی باید همیشه تمام دسترسی‌های فعلی سیستم را داشته باشد.
   * با اضافه‌شدن permission جدید، در اولین login/profile رکورد دیتابیس هم
   * به‌صورت خودکار همگام می‌شود و نیازی به تخصیص دستی permission نیست.
   */
  private async syncPrimaryAdminPermissions(admin: AdminUser) {
    if (!this.isPrimaryAdmin(admin)) return admin;

    const expanded = expandAdminPermissions(admin.permissionMenus);
    const isComplete = ADMIN_PERMISSION_KEYS.every((permission) =>
      expanded.includes(permission),
    );

    if (
      !isComplete ||
      admin.permissionMenus.length !== ADMIN_PERMISSION_KEYS.length
    ) {
      admin.permissionMenus = [...ADMIN_PERMISSION_KEYS];
      return this.admins.save(admin);
    }

    return admin;
  }

  async ensureDefaultAdmin() {
    const username = this.primaryAdminUsername();
    const exists = await this.admins.findOne({ where: { username } });

    if (exists) {
      await this.syncPrimaryAdminPermissions(exists);
      return;
    }

    await this.admins.save(
      this.admins.create({
        username,
        password: await bcrypt.hash(process.env.ADMIN_PASSWORD || 'admin', 10),
        firstName: 'مدیر',
        familyName: 'سیستم',
        permissionMenus: [...ADMIN_PERMISSION_KEYS],
      }),
    );
  }

  async login(dto: LoginDto) {
    await this.ensureDefaultAdmin();

    let admin = await this.admins.findOne({
      where: { username: dto.username },
    });

    if (
      !admin ||
      !admin.active ||
      !(await bcrypt.compare(dto.password, admin.password))
    ) {
      throw new UnauthorizedException(
        'نام کاربری یا رمز عبور ادمین اشتباه است',
      );
    }

    admin = await this.syncPrimaryAdminPermissions(admin);

    const accessToken = this.jwtService.sign(
      { sub: admin.id, username: admin.username, type: 'admin' },
      { secret: process.env.JWT_SECRET, expiresIn: '7d' },
    );

    return {
      message: 'ورود ادمین موفق بود',
      accessToken,
      user: this.publicAdmin(admin),
    };
  }

  async profile(authorization: string) {
    const token = authorization?.replace('Bearer ', '');
    if (!token) throw new UnauthorizedException('توکن ادمین نامعتبر است');

    try {
      const decoded = this.jwtService.verify(token, {
        secret: process.env.JWT_SECRET,
      });

      if (decoded.type !== 'admin') throw new Error('not admin');

      let admin = await this.admins.findOne({
        where: { id: decoded.sub },
      });

      if (!admin || !admin.active) throw new Error('admin not found');

      // حتی بدون logout/login نیز ادمین اصلی در profile به permissionهای جدید
      // همگام می‌شود؛ بنابراین منوهای جدید بلافاصله قابل نمایش هستند.
      admin = await this.syncPrimaryAdminPermissions(admin);

      return {
        success: true,
        data: {
          permissionMenus: this.permissionsFor(admin),
        },
        user: this.publicAdmin(admin),
      };
    } catch {
      throw new UnauthorizedException('نشست ادمین نامعتبر است');
    }
  }

  private permissionsFor(admin: AdminUser) {
    if (this.isPrimaryAdmin(admin)) {
      return [...ADMIN_PERMISSION_KEYS];
    }

    return expandAdminPermissions(admin.permissionMenus);
  }

  private publicAdmin(admin: AdminUser) {
    return {
      id: admin.id,
      username: admin.username,
      firstName: admin.firstName,
      familyName: admin.familyName,
      mobile: admin.mobile || '',
      email: admin.email || '',
      permissionMenus: this.permissionsFor(admin),
    };
  }
}
