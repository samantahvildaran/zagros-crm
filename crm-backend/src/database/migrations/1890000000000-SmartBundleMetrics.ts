import { MigrationInterface, QueryRunner } from 'typeorm';
export class SmartBundleMetrics1890000000000 implements MigrationInterface {
  async up(q: QueryRunner) {
    await q.query(
      `ALTER TABLE "smart_bundles" ADD COLUMN IF NOT EXISTS "impressions" integer NOT NULL DEFAULT 0`,
    );
    await q.query(
      `ALTER TABLE "smart_bundles" ADD COLUMN IF NOT EXISTS "addAllCount" integer NOT NULL DEFAULT 0`,
    );
  }
  async down(q: QueryRunner) {
    await q.query(
      `ALTER TABLE "smart_bundles" DROP COLUMN IF EXISTS "impressions"`,
    );
    await q.query(
      `ALTER TABLE "smart_bundles" DROP COLUMN IF EXISTS "addAllCount"`,
    );
  }
}
