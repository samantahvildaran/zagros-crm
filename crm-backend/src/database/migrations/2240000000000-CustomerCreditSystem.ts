import { MigrationInterface, QueryRunner } from 'typeorm';

export class CustomerCreditSystem2240000000000 implements MigrationInterface {
  name = 'CustomerCreditSystem2240000000000';

  async up(q: QueryRunner) {
    await q.query(`
      ALTER TABLE "customers"
      ADD COLUMN IF NOT EXISTS "creditLimit" numeric(18,2) NOT NULL DEFAULT 0,
      ADD COLUMN IF NOT EXISTS "creditReserved" numeric(18,2) NOT NULL DEFAULT 0,
      ADD COLUMN IF NOT EXISTS "creditUsed" numeric(18,2) NOT NULL DEFAULT 0
    `);

    await q.query(`
      ALTER TABLE "customers"
      DROP CONSTRAINT IF EXISTS "CHK_customers_credit_non_negative"
    `);

    await q.query(`
      ALTER TABLE "customers"
      ADD CONSTRAINT "CHK_customers_credit_non_negative"
      CHECK (
        "creditLimit" >= 0
        AND "creditReserved" >= 0
        AND "creditUsed" >= 0
      )
    `);

    await q.query(`
      ALTER TABLE "customers"
      DROP CONSTRAINT IF EXISTS "CHK_customers_credit_obligations_within_limit"
    `);

    await q.query(`
      ALTER TABLE "customers"
      ADD CONSTRAINT "CHK_customers_credit_obligations_within_limit"
      CHECK (
        "creditReserved" + "creditUsed" <= "creditLimit"
      )
    `);

    await q.query(`
      CREATE INDEX IF NOT EXISTS "idx_customers_credit_limit"
      ON "customers" ("creditLimit")
      WHERE "creditLimit" > 0
    `);
  }

  async down(q: QueryRunner) {
    await q.query(`
      DROP INDEX IF EXISTS "idx_customers_credit_limit"
    `);

    await q.query(`
      ALTER TABLE "customers"
      DROP CONSTRAINT IF EXISTS "CHK_customers_credit_obligations_within_limit"
    `);

    await q.query(`
      ALTER TABLE "customers"
      DROP CONSTRAINT IF EXISTS "CHK_customers_credit_non_negative"
    `);

    await q.query(`
      ALTER TABLE "customers"
      DROP COLUMN IF EXISTS "creditUsed",
      DROP COLUMN IF EXISTS "creditReserved",
      DROP COLUMN IF EXISTS "creditLimit"
    `);
  }
}
