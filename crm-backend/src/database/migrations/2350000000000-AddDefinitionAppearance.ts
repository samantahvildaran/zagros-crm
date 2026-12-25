import { MigrationInterface, QueryRunner } from 'typeorm';
export class AddDefinitionAppearance2350000000000 implements MigrationInterface {
  name = 'AddDefinitionAppearance2350000000000';
  async up(q: QueryRunner) {
    await q.query(
      'ALTER TABLE "definitions" ADD COLUMN IF NOT EXISTS "color" varchar(20)',
    );
    await q.query(
      'ALTER TABLE "definitions" ADD COLUMN IF NOT EXISTS "icon" varchar(40)',
    );
    await q.query(
      `UPDATE "definitions" SET "color" = CASE WHEN "name" ILIKE '%طلا%' THEN '#CA8A04' WHEN "name" ILIKE '%نقره%' THEN '#64748B' WHEN "name" ILIKE '%برنز%' THEN '#EA580C' WHEN "type" = 'purchase_power' THEN '#16A34A' ELSE '#2563EB' END WHERE "type" IN ('customer_type','purchase_power') AND "color" IS NULL`,
    );
    await q.query(
      `UPDATE "definitions" SET "icon" = CASE WHEN "type" = 'purchase_power' THEN 'coins' ELSE 'users' END WHERE "type" IN ('customer_type','purchase_power') AND "icon" IS NULL`,
    );
  }
  async down(q: QueryRunner) {
    await q.query('ALTER TABLE "definitions" DROP COLUMN IF EXISTS "icon"');
    await q.query('ALTER TABLE "definitions" DROP COLUMN IF EXISTS "color"');
  }
}
