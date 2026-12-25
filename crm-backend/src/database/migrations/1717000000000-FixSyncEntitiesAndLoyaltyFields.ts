import { MigrationInterface, QueryRunner } from 'typeorm';

export class FixSyncEntitiesAndLoyaltyFields1717000000000 implements MigrationInterface {
  name = 'FixSyncEntitiesAndLoyaltyFields1717000000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    /**
     * ------------------------------------------------------------
     * 1) CUSTOMERS
     * ------------------------------------------------------------
     */

    // ستون‌های loyalty جدید برای customers
    await queryRunner.query(`
      ALTER TABLE "customers"
      ADD COLUMN IF NOT EXISTS "wpUserId" integer
    `);

    await queryRunner.query(`
      ALTER TABLE "customers"
      ADD COLUMN IF NOT EXISTS "isMember" boolean NOT NULL DEFAULT false
    `);

    await queryRunner.query(`
      ALTER TABLE "customers"
      ADD COLUMN IF NOT EXISTS "memberCode" character varying(50)
    `);

    await queryRunner.query(`
      ALTER TABLE "customers"
      ADD COLUMN IF NOT EXISTS "loyaltyLevel" character varying(50)
    `);

    await queryRunner.query(`
      ALTER TABLE "customers"
      ADD COLUMN IF NOT EXISTS "totalPoints" integer NOT NULL DEFAULT 0
    `);

    await queryRunner.query(`
      ALTER TABLE "customers"
      ADD COLUMN IF NOT EXISTS "usablePoints" integer NOT NULL DEFAULT 0
    `);

    await queryRunner.query(`
      ALTER TABLE "customers"
      ADD COLUMN IF NOT EXISTS "walletBalance" numeric(15,2) NOT NULL DEFAULT 0
    `);

    await queryRunner.query(`
      ALTER TABLE "customers"
      ADD COLUMN IF NOT EXISTS "walletDeposit" numeric(15,2) NOT NULL DEFAULT 0
    `);

    await queryRunner.query(`
      ALTER TABLE "customers"
      ADD COLUMN IF NOT EXISTS "walletWithdraw" numeric(15,2) NOT NULL DEFAULT 0
    `);

    await queryRunner.query(`
      ALTER TABLE "customers"
      ADD COLUMN IF NOT EXISTS "joinedAt" TIMESTAMP
    `);

    await queryRunner.query(`
      ALTER TABLE "customers"
      ADD COLUMN IF NOT EXISTS "loyaltyLastOrderAt" TIMESTAMP
    `);

    await queryRunner.query(`
      ALTER TABLE "customers"
      ADD COLUMN IF NOT EXISTS "storageType" character varying(20)
    `);

    // سازگاری داده‌های قدیمی loyalty
    // These legacy columns existed only in the pre-migration schema.  A new
    // installation starts from the current baseline, where they no longer
    // exist, so make the data backfill conditional.
    if (await queryRunner.hasColumn('customers', 'loyaltyPoints')) {
      await queryRunner.query(`
        UPDATE "customers"
        SET "totalPoints" = COALESCE("totalPoints", 0),
            "usablePoints" = COALESCE("usablePoints", "loyaltyPoints", 0)
      `);
    }

    if (await queryRunner.hasColumn('customers', 'loyaltyTier')) {
      await queryRunner.query(`
        UPDATE "customers"
        SET "loyaltyLevel" = COALESCE("loyaltyLevel", "loyaltyTier")
      `);
    }

    // nullable کردن wpCustomerId در صورت نیاز
    await queryRunner.query(`
      ALTER TABLE "customers"
      ALTER COLUMN "wpCustomerId" DROP NOT NULL
    `);

    // حذف unique constraint قدیمی روی wpCustomerId
    await this.dropUniqueConstraintIfExists(
      queryRunner,
      'customers',
      'wpCustomerId',
    );

    // حذف duplicateهای customers برای unique ترکیبی جدید
    await queryRunner.query(`
      DELETE FROM "customers" c
      USING "customers" d
      WHERE c.id > d.id
        AND c."userId" = d."userId"
        AND c."wpCustomerId" IS NOT NULL
        AND d."wpCustomerId" IS NOT NULL
        AND c."wpCustomerId" = d."wpCustomerId"
    `);

    // ایندکس‌ها
    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "idx_customers_wpUserId"
      ON "customers" ("wpUserId")
    `);

    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "idx_customers_memberCode"
      ON "customers" ("memberCode")
    `);

    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "idx_customers_isMember"
      ON "customers" ("isMember")
    `);

    await queryRunner.query(`
      CREATE UNIQUE INDEX IF NOT EXISTS "uq_customers_user_wp_customer"
      ON "customers" ("userId", "wpCustomerId")
      WHERE "wpCustomerId" IS NOT NULL
    `);

    /**
     * ------------------------------------------------------------
     * 2) ORDERS
     * ------------------------------------------------------------
     */

    // ستون‌های loyalty جدید برای orders
    await queryRunner.query(`
      ALTER TABLE "orders"
      ADD COLUMN IF NOT EXISTS "loyaltyPointsUsed" integer NOT NULL DEFAULT 0
    `);

    await queryRunner.query(`
      ALTER TABLE "orders"
      ADD COLUMN IF NOT EXISTS "loyaltyDiscountAmount" numeric(15,2) NOT NULL DEFAULT 0
    `);

    await queryRunner.query(`
      ALTER TABLE "orders"
      ADD COLUMN IF NOT EXISTS "loyaltyPointsEarned" integer NOT NULL DEFAULT 0
    `);

    await queryRunner.query(`
      ALTER TABLE "orders"
      ADD COLUMN IF NOT EXISTS "loyaltyMemberCode" character varying(50)
    `);

    await queryRunner.query(`
      ALTER TABLE "orders"
      ADD COLUMN IF NOT EXISTS "loyaltyCustomerMobile" character varying(20)
    `);

    await queryRunner.query(`
      ALTER TABLE "orders"
      ADD COLUMN IF NOT EXISTS "loyaltyProcessed" boolean NOT NULL DEFAULT false
    `);

    // nullable کردن wpOrderId unique قبلی در صورت نیاز نیست، فقط unique قدیمی را حذف می‌کنیم
    await this.dropUniqueConstraintIfExists(queryRunner, 'orders', 'wpOrderId');

    // حذف duplicateهای orders برای unique ترکیبی جدید
    await queryRunner.query(`
      DELETE FROM "orders" o
      USING "orders" d
      WHERE o.id > d.id
        AND o."userId" = d."userId"
        AND o."wpOrderId" = d."wpOrderId"
    `);

    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "idx_orders_loyaltyMemberCode"
      ON "orders" ("loyaltyMemberCode")
    `);

    await queryRunner.query(`
      CREATE UNIQUE INDEX IF NOT EXISTS "uq_orders_user_wp_order"
      ON "orders" ("userId", "wpOrderId")
    `);

    /**
     * ------------------------------------------------------------
     * 3) PRODUCTS
     * ------------------------------------------------------------
     */

    await queryRunner.query(`
      ALTER TABLE "products"
      ADD COLUMN IF NOT EXISTS "purchasePoints" integer NOT NULL DEFAULT 0
    `);

    await this.dropUniqueConstraintIfExists(
      queryRunner,
      'products',
      'wpProductId',
    );

    // حذف duplicateهای products برای unique ترکیبی جدید
    await queryRunner.query(`
      DELETE FROM "products" p
      USING "products" d
      WHERE p.id > d.id
        AND p."userId" = d."userId"
        AND p."wpProductId" = d."wpProductId"
    `);

    await queryRunner.query(`
      CREATE UNIQUE INDEX IF NOT EXISTS "uq_products_user_wp_product"
      ON "products" ("userId", "wpProductId")
    `);

    /**
     * ------------------------------------------------------------
     * 4) FK / INDEX CLEANUP (safe)
     * ------------------------------------------------------------
     */

    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "idx_customers_wpCustomerId"
      ON "customers" ("wpCustomerId")
    `);

    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "idx_orders_wpOrderId"
      ON "orders" ("wpOrderId")
    `);

    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "idx_products_wpProductId"
      ON "products" ("wpProductId")
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    /**
     * rollback ایمن
     * فقط ایندکس‌ها و ستون‌های جدید را حذف می‌کنیم
     * uniqueهای قدیمی را برنمی‌گردانیم مگر خیلی لازم باشد
     */

    await queryRunner.query(`
      DROP INDEX IF EXISTS "uq_products_user_wp_product"
    `);

    await queryRunner.query(`
      DROP INDEX IF EXISTS "uq_orders_user_wp_order"
    `);

    await queryRunner.query(`
      DROP INDEX IF EXISTS "uq_customers_user_wp_customer"
    `);

    await queryRunner.query(`
      DROP INDEX IF EXISTS "idx_orders_loyaltyMemberCode"
    `);

    await queryRunner.query(`
      DROP INDEX IF EXISTS "idx_customers_wpUserId"
    `);

    await queryRunner.query(`
      DROP INDEX IF EXISTS "idx_customers_memberCode"
    `);

    await queryRunner.query(`
      DROP INDEX IF EXISTS "idx_customers_isMember"
    `);

    await queryRunner.query(`
      ALTER TABLE "products"
      DROP COLUMN IF EXISTS "purchasePoints"
    `);

    await queryRunner.query(`
      ALTER TABLE "orders"
      DROP COLUMN IF EXISTS "loyaltyPointsUsed"
    `);

    await queryRunner.query(`
      ALTER TABLE "orders"
      DROP COLUMN IF EXISTS "loyaltyDiscountAmount"
    `);

    await queryRunner.query(`
      ALTER TABLE "orders"
      DROP COLUMN IF EXISTS "loyaltyPointsEarned"
    `);

    await queryRunner.query(`
      ALTER TABLE "orders"
      DROP COLUMN IF EXISTS "loyaltyMemberCode"
    `);

    await queryRunner.query(`
      ALTER TABLE "orders"
      DROP COLUMN IF EXISTS "loyaltyCustomerMobile"
    `);

    await queryRunner.query(`
      ALTER TABLE "orders"
      DROP COLUMN IF EXISTS "loyaltyProcessed"
    `);

    await queryRunner.query(`
      ALTER TABLE "customers"
      DROP COLUMN IF EXISTS "wpUserId"
    `);

    await queryRunner.query(`
      ALTER TABLE "customers"
      DROP COLUMN IF EXISTS "isMember"
    `);

    await queryRunner.query(`
      ALTER TABLE "customers"
      DROP COLUMN IF EXISTS "memberCode"
    `);

    await queryRunner.query(`
      ALTER TABLE "customers"
      DROP COLUMN IF EXISTS "loyaltyLevel"
    `);

    await queryRunner.query(`
      ALTER TABLE "customers"
      DROP COLUMN IF EXISTS "totalPoints"
    `);

    await queryRunner.query(`
      ALTER TABLE "customers"
      DROP COLUMN IF EXISTS "usablePoints"
    `);

    await queryRunner.query(`
      ALTER TABLE "customers"
      DROP COLUMN IF EXISTS "walletBalance"
    `);

    await queryRunner.query(`
      ALTER TABLE "customers"
      DROP COLUMN IF EXISTS "walletDeposit"
    `);

    await queryRunner.query(`
      ALTER TABLE "customers"
      DROP COLUMN IF EXISTS "walletWithdraw"
    `);

    await queryRunner.query(`
      ALTER TABLE "customers"
      DROP COLUMN IF EXISTS "joinedAt"
    `);

    await queryRunner.query(`
      ALTER TABLE "customers"
      DROP COLUMN IF EXISTS "loyaltyLastOrderAt"
    `);

    await queryRunner.query(`
      ALTER TABLE "customers"
      DROP COLUMN IF EXISTS "storageType"
    `);
  }

  private async dropUniqueConstraintIfExists(
    queryRunner: QueryRunner,
    tableName: string,
    columnName: string,
  ): Promise<void> {
    const result: Array<{ constraint_name: string }> = await queryRunner.query(
      `
        SELECT tc.constraint_name
        FROM information_schema.table_constraints tc
        JOIN information_schema.constraint_column_usage ccu
          ON tc.constraint_name = ccu.constraint_name
        WHERE tc.table_name = $1
          AND tc.constraint_type = 'UNIQUE'
          AND ccu.column_name = $2
      `,
      [tableName, columnName],
    );

    for (const row of result) {
      await queryRunner.query(
        `ALTER TABLE "${tableName}" DROP CONSTRAINT IF EXISTS "${row.constraint_name}"`,
      );
    }
  }
}
