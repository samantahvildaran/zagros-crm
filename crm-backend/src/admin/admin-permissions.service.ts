import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { ILike, Not, Repository } from 'typeorm';
import { AdminUser } from '../auth/entities/admin-user.entity';
import {
  CreateAdminPermissionDto,
  UpdateAdminPermissionDto,
} from './dto/admin-employee-permission.dto';
import { AdminPermission } from './entities/admin-permission.entity';
import { expandAdminPermissions } from './admin-permissions.constants';

@Injectable()
export class AdminPermissionsService {
  constructor(
    @InjectRepository(AdminPermission)
    private readonly permissions: Repository<AdminPermission>,
    @InjectRepository(AdminUser)
    private readonly admins: Repository<AdminUser>,
  ) {}

  async list() {
    const rows = await this.permissions.find({
      order: { createdAt: 'DESC' },
    });

    return {
      success: true,
      data: rows.map((row) => this.serialize(row)),
    };
  }

  async create(dto: CreateAdminPermissionDto) {
    const name = dto.name.trim();
    await this.assertUniqueName(name);

    const row = await this.permissions.save(
      this.permissions.create({
        name,
        menus: expandAdminPermissions(dto.menus),
      }),
    );

    return {
      success: true,
      data: this.serialize(row),
    };
  }

  async update(id: number, dto: UpdateAdminPermissionDto) {
    const row = await this.getEntity(id);

    if (dto.name !== undefined) {
      const name = dto.name.trim();
      await this.assertUniqueName(name, id);
      row.name = name;
    }

    if (dto.menus !== undefined) {
      row.menus = expandAdminPermissions(dto.menus);
    }

    const saved = await this.permissions.save(row);

    await this.admins.update(
      { permissionId: saved.id },
      { permissionMenus: expandAdminPermissions(saved.menus) },
    );

    return {
      success: true,
      data: this.serialize(saved),
    };
  }

  async remove(id: number) {
    const row = await this.getEntity(id);
    const assignedCount = await this.admins.count({
      where: { permissionId: id },
    });

    if (assignedCount > 0) {
      throw new BadRequestException(
        `این سطح دسترسی به ${assignedCount} کارمند اختصاص داده شده و قابل حذف نیست`,
      );
    }

    await this.permissions.remove(row);

    return {
      success: true,
    };
  }

  async getEntity(id: number) {
    const row = await this.permissions.findOne({
      where: { id },
    });

    if (!row) {
      throw new NotFoundException('سطح دسترسی یافت نشد');
    }

    return row;
  }

  private async assertUniqueName(name: string, excludeId?: number) {
    const where =
      excludeId === undefined
        ? { name: ILike(name) }
        : { name: ILike(name), id: Not(excludeId) };

    const existing = await this.permissions.findOne({ where });

    if (existing) {
      throw new ConflictException('این نام سطح دسترسی قبلاً ثبت شده است');
    }
  }

  private serialize(row: AdminPermission) {
    return {
      id: row.id,
      name: row.name,
      menus: expandAdminPermissions(row.menus),
      created_at: row.createdAt,
      updated_at: row.updatedAt,
    };
  }
}
