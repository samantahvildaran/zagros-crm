import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Not, Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { AdminUser } from '../auth/entities/admin-user.entity';
import {
  CreateEmployeeDto,
  UpdateEmployeeDto,
} from './dto/admin-employee-permission.dto';
import { AdminPermission } from './entities/admin-permission.entity';

@Injectable()
export class EmployeesService {
  constructor(
    @InjectRepository(AdminUser)
    private readonly admins: Repository<AdminUser>,
    @InjectRepository(AdminPermission)
    private readonly permissions: Repository<AdminPermission>,
  ) {}

  async list() {
    const rows = await this.admins.find({
      order: { createdAt: 'DESC' },
    });

    return {
      success: true,
      data: rows.map((row) => this.serialize(row)),
    };
  }

  async get(id: string) {
    const row = await this.getEntity(id);

    return {
      success: true,
      data: this.serialize(row),
    };
  }

  async create(dto: CreateEmployeeDto) {
    const username = dto.username.trim();
    const mobile = dto.mobile.trim();
    const email = dto.email?.trim() || null;

    await this.assertUnique({
      username,
      mobile,
      email,
    });

    const permission = await this.getPermission(dto.permission_id);
    const { firstName, familyName } = this.splitName(dto.name);

    const row = await this.admins.save(
      this.admins.create({
        username,
        password: await bcrypt.hash(dto.password, 10),
        firstName,
        familyName,
        mobile,
        email,
        active: true,
        permissionId: permission.id,
        permissionMenus: permission.menus,
      }),
    );

    const loaded = await this.getEntity(row.id);

    return {
      success: true,
      data: this.serialize(loaded),
    };
  }

  async update(id: string, dto: UpdateEmployeeDto) {
    const row = await this.getEntity(id);

    const username =
      dto.username !== undefined ? dto.username.trim() : row.username;
    const mobile = dto.mobile !== undefined ? dto.mobile.trim() : row.mobile;
    const email =
      dto.email !== undefined ? dto.email?.trim() || null : row.email || null;

    await this.assertUnique(
      {
        username,
        mobile,
        email,
      },
      id,
    );

    row.username = username;
    row.mobile = mobile;
    row.email = email;

    if (dto.name !== undefined) {
      const names = this.splitName(dto.name);
      row.firstName = names.firstName;
      row.familyName = names.familyName;
    }

    if (dto.password) {
      row.password = await bcrypt.hash(dto.password, 10);
    }

    if (dto.permission_id !== undefined) {
      const permission = await this.getPermission(dto.permission_id);
      row.permissionId = permission.id;
      row.permission = permission;
      row.permissionMenus = permission.menus;
    }

    await this.admins.save(row);

    const loaded = await this.getEntity(row.id);

    return {
      success: true,
      data: this.serialize(loaded),
    };
  }

  async remove(id: string, currentAdminId: string) {
    if (id === currentAdminId) {
      throw new BadRequestException(
        'نمی‌توانید حساب کاربری خودتان را حذف کنید',
      );
    }

    const row = await this.getEntity(id);

    const activeCount = await this.admins.count({
      where: { active: true },
    });

    if (row.active && activeCount <= 1) {
      throw new BadRequestException('آخرین مدیر فعال سیستم قابل حذف نیست');
    }

    await this.admins.remove(row);

    return {
      success: true,
    };
  }

  private async getEntity(id: string) {
    const row = await this.admins.findOne({
      where: { id },
    });

    if (!row) {
      throw new NotFoundException('کارمند یافت نشد');
    }

    return row;
  }

  private async getPermission(id: number) {
    const permission = await this.permissions.findOne({
      where: { id },
    });

    if (!permission) {
      throw new BadRequestException('سطح دسترسی انتخاب‌شده معتبر نیست');
    }

    return permission;
  }

  private async assertUnique(
    values: {
      username: string;
      mobile: string | null;
      email: string | null;
    },
    excludeId?: string,
  ) {
    const usernameExists = await this.admins.findOne({
      where: excludeId
        ? { username: values.username, id: Not(excludeId) }
        : { username: values.username },
      select: ['id'],
      loadEagerRelations: false,
    });

    if (usernameExists) {
      throw new ConflictException('این نام کاربری قبلاً ثبت شده است');
    }

    if (values.mobile) {
      const mobileExists = await this.admins.findOne({
        where: excludeId
          ? { mobile: values.mobile, id: Not(excludeId) }
          : { mobile: values.mobile },
        select: ['id'],
        loadEagerRelations: false,
      });

      if (mobileExists) {
        throw new ConflictException('این شماره موبایل قبلاً ثبت شده است');
      }
    }

    if (values.email) {
      const emailExists = await this.admins.findOne({
        where: excludeId
          ? { email: values.email, id: Not(excludeId) }
          : { email: values.email },
        select: ['id'],
        loadEagerRelations: false,
      });

      if (emailExists) {
        throw new ConflictException('این ایمیل قبلاً ثبت شده است');
      }
    }
  }

  private splitName(value: string) {
    const parts = value.trim().split(/\s+/).filter(Boolean);
    const firstName = parts.shift() || '';
    const familyName = parts.join(' ');

    return {
      firstName,
      familyName,
    };
  }

  private serialize(row: AdminUser) {
    const fullName = [row.firstName, row.familyName]
      .filter(Boolean)
      .join(' ')
      .trim();

    return {
      id: row.id,
      username: row.username,
      name: fullName,
      mobile: row.mobile || '',
      email: row.email || '',
      permission_id: row.permissionId,
      permission_name: row.permission?.name || '',
      permission_menus: row.permissionMenus || [],
      active: row.active,
      created_at: row.createdAt,
      updated_at: row.updatedAt,
    };
  }
}
