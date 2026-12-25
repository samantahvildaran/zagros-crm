import { MigrationInterface, QueryRunner } from 'typeorm';

export class OperationalSync1760000000000 implements MigrationInterface {
  name = 'OperationalSync1760000000000';
  transaction = false;

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "products" DROP CONSTRAINT IF EXISTS "UQ_products_wpProductId"`,
    );
    const uniques = (await queryRunner.query(`
      SELECT tc.constraint_name FROM information_schema.table_constraints tc
      JOIN information_schema.constraint_column_usage ccu ON ccu.constraint_name=tc.constraint_name
      WHERE tc.table_name='products' AND tc.constraint_type='UNIQUE' AND ccu.column_name='wpProductId'
    `)) as Array<{ constraint_name: string }>;
    for (const row of uniques)
      await queryRunner.query(
        `ALTER TABLE "products" DROP CONSTRAINT IF EXISTS "${row.constraint_name}"`,
      );
    for (const table of ['customers', 'orders', 'products']) {
      await queryRunner.query(
        `ALTER TABLE "${table}" ADD COLUMN IF NOT EXISTS "sourceUpdatedAt" timestamptz`,
      );
      await queryRunner.query(
        `ALTER TABLE "${table}" ADD COLUMN IF NOT EXISTS "lastSeenAt" timestamptz`,
      );
      await queryRunner.query(
        `ALTER TABLE "${table}" ADD COLUMN IF NOT EXISTS "sourceDeletedAt" timestamptz`,
      );
      await queryRunner.query(
        `CREATE INDEX CONCURRENTLY IF NOT EXISTS "idx_${table}_user_updated" ON "${table}" ("userId","sourceUpdatedAt")`,
      );
      await queryRunner.query(
        `CREATE INDEX CONCURRENTLY IF NOT EXISTS "idx_${table}_user_seen" ON "${table}" ("userId","lastSeenAt")`,
      );
    }
    await queryRunner.query(
      `CREATE UNIQUE INDEX CONCURRENTLY IF NOT EXISTS "uq_products_user_wp_product" ON "products" ("userId","wpProductId")`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX CONCURRENTLY IF NOT EXISTS "uq_orders_user_wp_order" ON "orders" ("userId","wpOrderId")`,
    );
    // Non-partial: required for TypeORM ON CONFLICT ("userId","wpCustomerId") upsert.
    await queryRunner.query(
      `CREATE UNIQUE INDEX CONCURRENTLY IF NOT EXISTS "uq_customers_user_wp_customer" ON "customers" ("userId","wpCustomerId")`,
    );
    await queryRunner.query(`CREATE TABLE IF NOT EXISTS "sync_states" (
      "id" uuid PRIMARY KEY DEFAULT gen_random_uuid(), "apiTokenId" uuid NOT NULL, "userId" uuid NOT NULL,
      "entityType" varchar(20) NOT NULL, "checkpoint" timestamptz, "cursor" varchar(255),
      "lastSuccessfulSyncAt" timestamptz, "lastFullReconciliationAt" timestamptz, "updatedAt" timestamptz NOT NULL DEFAULT now()
    )`);
    await queryRunner.query(
      `CREATE UNIQUE INDEX CONCURRENTLY IF NOT EXISTS "uq_sync_states_site_entity" ON "sync_states" ("apiTokenId","entityType")`,
    );
    await queryRunner.query(
      `CREATE INDEX CONCURRENTLY IF NOT EXISTS "idx_sync_states_user" ON "sync_states" ("userId")`,
    );
    await queryRunner.query(`CREATE TABLE IF NOT EXISTS "sync_runs" (
      "id" uuid PRIMARY KEY DEFAULT gen_random_uuid(), "apiTokenId" uuid NOT NULL, "userId" uuid NOT NULL,
      "status" varchar(20) NOT NULL DEFAULT 'queued', "jobId" varchar(100), "startedAt" timestamptz,
      "completedAt" timestamptz, "counters" jsonb NOT NULL DEFAULT '{}', "error" text,
      "createdAt" timestamptz NOT NULL DEFAULT now(), "updatedAt" timestamptz NOT NULL DEFAULT now()
    )`);
    await queryRunner.query(
      `CREATE INDEX CONCURRENTLY IF NOT EXISTS "idx_sync_runs_site_created" ON "sync_runs" ("apiTokenId","createdAt")`,
    );
    await queryRunner.query(
      `CREATE INDEX CONCURRENTLY IF NOT EXISTS "idx_sync_runs_status_created" ON "sync_runs" ("status","createdAt")`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE IF EXISTS "sync_runs"`);
    await queryRunner.query(`DROP TABLE IF EXISTS "sync_states"`);
    for (const table of ['customers', 'orders', 'products']) {
      await queryRunner.query(
        `ALTER TABLE "${table}" DROP COLUMN IF EXISTS "sourceDeletedAt", DROP COLUMN IF EXISTS "lastSeenAt", DROP COLUMN IF EXISTS "sourceUpdatedAt"`,
      );
    }
  }
}
