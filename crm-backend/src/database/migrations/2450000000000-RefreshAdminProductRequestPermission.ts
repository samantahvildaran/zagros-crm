import { MigrationInterface, QueryRunner } from 'typeorm';
import {
  ADMIN_PERMISSION_KEYS,
  expandAdminPermissions,
} from '../../admin/admin-permissions.constants';

/* اعضای گروه legacy «definitions» — همان نگاشت LEGACY_PERMISSION_MAP */
const DEFINITIONS_GROUP = [
  'sales.leads.manage',
  'sales.leads.sources',
  'sales.leads.statuses',
  'sales.stages',
  'sales.product-requests',
  'activities.calendar',
  'activities.types',
  'activities.statuses',
  'campaigns.manage',
  'campaigns.types',
  'campaigns.statuses',
  'campaigns.target-audiences',
  'operations.shipping-companies',
];

export class RefreshAdminProductRequestPermission2450000000000 implements MigrationInterface {
  name = 'RefreshAdminProductRequestPermission2450000000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    /* 1) تکمیل سطوح دسترسی که گروه definitions را داشته‌اند */
    const levels: Array<{ id: number; menus: string[] }> =
      await queryRunner.query(`SELECT id, menus FROM admin_permissions`);

    for (const row of levels) {
      const menus = Array.isArray(row.menus) ? row.menus : [];
      const hasDefinitionsGroup =
        menus.includes('definitions') ||
        menus.some((m) => DEFINITIONS_GROUP.includes(m));
      if (!hasDefinitionsGroup) continue;

      const merged = Array.from(new Set([...menus, ...DEFINITIONS_GROUP]));
      await queryRunner.query(
        `UPDATE admin_permissions SET menus = $1 WHERE id = $2`,
        [JSON.stringify(merged), row.id],
      );
    }

    /* 2) بازسازی permissionMenus همه ادمین‌ها */
    const freshLevels: Array<{ id: number; menus: string[] }> =
      await queryRunner.query(`SELECT id, menus FROM admin_permissions`);
    const levelMap = new Map<number, string[]>();
    for (const row of freshLevels) {
      levelMap.set(row.id, expandAdminPermissions(row.menus));
    }

    const users: Array<{ id: string; permissionId: number | null }> =
      await queryRunner.query(`SELECT id, "permissionId" FROM admin_users`);

    for (const user of users) {
      /* سوپرادمن بدون سطح دسترسی = همه کلیدهای فعلی */
      const base = user.permissionId
        ? levelMap.get(user.permissionId) || []
        : [...ADMIN_PERMISSION_KEYS];
      const refreshed = expandAdminPermissions(base);
      await queryRunner.query(
        `UPDATE admin_users SET "permissionMenus" = $1 WHERE id = $2`,
        [JSON.stringify(refreshed), user.id],
      );
    }
  }

  public async down(): Promise<void> {
    /* فقط جلو‌رو: بازسازی امن است و نیازی به بازگشت ندارد */
  }
}
