import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddDashboardLayout2290000000000 implements MigrationInterface {
  name = 'AddDashboardLayout2290000000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE "users"
      ADD COLUMN IF NOT EXISTS "dashboardLayout" jsonb
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE "users"
      DROP COLUMN IF EXISTS "dashboardLayout"
    `);
  }
}
