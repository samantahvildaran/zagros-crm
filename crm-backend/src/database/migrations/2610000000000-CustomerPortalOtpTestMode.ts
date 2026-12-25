import { MigrationInterface, QueryRunner } from 'typeorm';

export class CustomerPortalOtpTestMode2610000000000 implements MigrationInterface {
  name = 'CustomerPortalOtpTestMode2610000000000';
  async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "dashboard_settings" ADD COLUMN IF NOT EXISTS "customerPortalOtpTestMode" boolean NOT NULL DEFAULT false`);
  }
  async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "dashboard_settings" DROP COLUMN IF EXISTS "customerPortalOtpTestMode"`);
  }
}
