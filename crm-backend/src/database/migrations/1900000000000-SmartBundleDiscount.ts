import { MigrationInterface, QueryRunner } from 'typeorm';
export class SmartBundleDiscount1900000000000 implements MigrationInterface {
  async up(q: QueryRunner) {
    await q.query(
      `ALTER TABLE "smart_bundles" ADD COLUMN IF NOT EXISTS "discountPercent" numeric(5,2) NOT NULL DEFAULT 0`,
    );
  }
  async down(q: QueryRunner) {
    await q.query(
      `ALTER TABLE "smart_bundles" DROP COLUMN IF EXISTS "discountPercent"`,
    );
  }
}
