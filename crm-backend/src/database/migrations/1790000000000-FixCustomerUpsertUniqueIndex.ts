import { MigrationInterface, QueryRunner } from 'typeorm';

/**
 * TypeORM upsert emits:
 *   ON CONFLICT ("userId", "wpCustomerId") DO UPDATE ...
 * A partial unique index (WHERE "wpCustomerId" IS NOT NULL) does not satisfy
 * that conflict target and fails with:
 *   there is no unique or exclusion constraint matching the ON CONFLICT specification
 *
 * PostgreSQL allows multiple NULLs in a non-partial unique index, so dropping
 * the WHERE clause is safe for nullable wpCustomerId.
 */
export class FixCustomerUpsertUniqueIndex1790000000000 implements MigrationInterface {
  name = 'FixCustomerUpsertUniqueIndex1790000000000';
  transaction = false;

  public async up(queryRunner: QueryRunner): Promise<void> {
    // Dedupe before unique indexes (keep newest row by createdAt/id).
    await queryRunner.query(`
      DELETE FROM customers c
      USING customers d
      WHERE c."userId" = d."userId"
        AND c."wpCustomerId" IS NOT NULL
        AND d."wpCustomerId" IS NOT NULL
        AND c."wpCustomerId" = d."wpCustomerId"
        AND c.ctid < d.ctid
    `);

    await queryRunner.query(`
      DELETE FROM orders o
      USING orders d
      WHERE o."userId" = d."userId"
        AND o."wpOrderId" = d."wpOrderId"
        AND o.ctid < d.ctid
    `);

    await queryRunner.query(`
      DELETE FROM products p
      USING products d
      WHERE p."userId" = d."userId"
        AND p."wpProductId" = d."wpProductId"
        AND p.ctid < d.ctid
    `);

    await queryRunner.query(
      `DROP INDEX CONCURRENTLY IF EXISTS "uq_customers_user_wp_customer"`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX CONCURRENTLY IF NOT EXISTS "uq_customers_user_wp_customer" ON "customers" ("userId", "wpCustomerId")`,
    );

    await queryRunner.query(
      `CREATE UNIQUE INDEX CONCURRENTLY IF NOT EXISTS "uq_orders_user_wp_order" ON "orders" ("userId", "wpOrderId")`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX CONCURRENTLY IF NOT EXISTS "uq_products_user_wp_product" ON "products" ("userId", "wpProductId")`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `DROP INDEX CONCURRENTLY IF EXISTS "uq_customers_user_wp_customer"`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX CONCURRENTLY IF NOT EXISTS "uq_customers_user_wp_customer" ON "customers" ("userId", "wpCustomerId") WHERE "wpCustomerId" IS NOT NULL`,
    );
  }
}
