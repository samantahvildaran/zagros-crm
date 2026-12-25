import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddHasUsedDemoPlan1780000000000 implements MigrationInterface {
  name = 'AddHasUsedDemoPlan1780000000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE "users"
      ADD COLUMN IF NOT EXISTS "hasUsedDemoPlan" boolean NOT NULL DEFAULT false
    `);

    // کاربران فعلی قبلاً پلن پایه را در ثبت‌نام گرفته‌اند
    await queryRunner.query(`
      UPDATE "users"
      SET "hasUsedDemoPlan" = true
      WHERE "hasUsedDemoPlan" = false
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE "users" DROP COLUMN IF EXISTS "hasUsedDemoPlan"
    `);
  }
}
