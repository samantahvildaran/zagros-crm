import { MigrationInterface, QueryRunner } from 'typeorm';

export class QuoteApprovalMode2580000000000 implements MigrationInterface {
  name = 'QuoteApprovalMode2580000000000';
  async up(queryRunner: QueryRunner) {
    await queryRunner.query(`ALTER TABLE "dashboard_settings" ADD COLUMN IF NOT EXISTS "quoteApprovalMode" varchar(30) NOT NULL DEFAULT 'pending_accounting'`);
  }
  async down(queryRunner: QueryRunner) {
    await queryRunner.query(`ALTER TABLE "dashboard_settings" DROP COLUMN IF EXISTS "quoteApprovalMode"`);
  }
}
