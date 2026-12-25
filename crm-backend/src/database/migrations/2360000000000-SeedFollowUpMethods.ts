import { MigrationInterface, QueryRunner } from 'typeorm';

export class SeedFollowUpMethods2360000000000 implements MigrationInterface {
  name = 'SeedFollowUpMethods2360000000000';

  async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      INSERT INTO "definitions" ("id", "type", "name", "isActive", "sortOrder", "color", "icon", "createdAt", "updatedAt") VALUES
        ('10000000-0000-4000-8000-000000000001', 'follow_up_method', 'تماس تلفنی', true, 10, '#2563EB', 'phone-call', NOW(), NOW()),
        ('10000000-0000-4000-8000-000000000002', 'follow_up_method', 'جلسه حضوری', true, 20, '#16A34A', 'meeting', NOW(), NOW()),
        ('10000000-0000-4000-8000-000000000003', 'follow_up_method', 'جلسه آنلاین', true, 30, '#7C3AED', 'video', NOW(), NOW()),
        ('10000000-0000-4000-8000-000000000004', 'follow_up_method', 'ارائه دمو', true, 40, '#EA580C', 'presentation', NOW(), NOW()),
        ('10000000-0000-4000-8000-000000000005', 'follow_up_method', 'ارسال پیام', true, 50, '#DB2777', 'message', NOW(), NOW())
      ON CONFLICT ("type", "name") DO NOTHING
    `);
  }

  async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `DELETE FROM "definitions" WHERE "type" = 'follow_up_method'`,
    );
  }
}
