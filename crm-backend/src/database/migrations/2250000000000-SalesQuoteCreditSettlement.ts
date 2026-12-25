import { MigrationInterface, QueryRunner } from 'typeorm';

export class SalesQuoteCreditSettlement2250000000000 implements MigrationInterface {
  name = 'SalesQuoteCreditSettlement2250000000000';

  async up(q: QueryRunner) {
    await q.query(`
      ALTER TABLE "sales_quotes"
      ADD COLUMN IF NOT EXISTS "creditAmount" numeric(18,2) NOT NULL DEFAULT 0,
      ADD COLUMN IF NOT EXISTS "remainderAmount" numeric(18,2) NOT NULL DEFAULT 0,
      ADD COLUMN IF NOT EXISTS "remainderMethod" varchar NULL
    `);

    // Before this migration, "check" was temporarily treated as credit.
    // In the corrected model, historical check quotes must not consume customer credit.
    await q.query(`
      UPDATE "customers"
      SET "creditReserved" = 0
      WHERE "creditReserved" <> 0
    `);

    await q.query(`
      ALTER TABLE "sales_quotes"
      DROP CONSTRAINT IF EXISTS "CHK_sales_quotes_credit_settlement_non_negative"
    `);

    await q.query(`
      ALTER TABLE "sales_quotes"
      ADD CONSTRAINT "CHK_sales_quotes_credit_settlement_non_negative"
      CHECK (
        "creditAmount" >= 0
        AND "remainderAmount" >= 0
      )
    `);

    await q.query(`
      ALTER TABLE "sales_quotes"
      DROP CONSTRAINT IF EXISTS "CHK_sales_quotes_remainder_method"
    `);

    await q.query(`
      ALTER TABLE "sales_quotes"
      ADD CONSTRAINT "CHK_sales_quotes_remainder_method"
      CHECK (
        "remainderMethod" IS NULL
        OR "remainderMethod" IN ('cash', 'check')
      )
    `);
  }

  async down(q: QueryRunner) {
    await q.query(`
      ALTER TABLE "sales_quotes"
      DROP CONSTRAINT IF EXISTS "CHK_sales_quotes_remainder_method"
    `);

    await q.query(`
      ALTER TABLE "sales_quotes"
      DROP CONSTRAINT IF EXISTS "CHK_sales_quotes_credit_settlement_non_negative"
    `);

    await q.query(`
      ALTER TABLE "sales_quotes"
      DROP COLUMN IF EXISTS "remainderMethod",
      DROP COLUMN IF EXISTS "remainderAmount",
      DROP COLUMN IF EXISTS "creditAmount"
    `);
  }
}
