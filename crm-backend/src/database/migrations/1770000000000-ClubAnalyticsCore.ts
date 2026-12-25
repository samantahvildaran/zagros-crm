import { MigrationInterface, QueryRunner } from 'typeorm';

export class ClubAnalyticsCore1770000000000 implements MigrationInterface {
  name = 'ClubAnalyticsCore1770000000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE "loyalty_settings"
      ADD COLUMN IF NOT EXISTS "rankingPeriodDays" integer,
      ADD COLUMN IF NOT EXISTS "churnDays" integer NOT NULL DEFAULT 90
    `);

    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "category_repurchase_settings" (
        "id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        "userId" uuid NOT NULL,
        "categoryName" varchar(200) NOT NULL,
        "repurchaseDays" integer NOT NULL DEFAULT 365,
        "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
        "updatedAt" TIMESTAMP NOT NULL DEFAULT now(),
        CONSTRAINT "uq_category_repurchase_user_name" UNIQUE ("userId", "categoryName")
      )
    `);
    await queryRunner.query(
      `CREATE INDEX IF NOT EXISTS "idx_category_repurchase_user" ON "category_repurchase_settings" ("userId")`,
    );

    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "order_line_items" (
        "id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        "userId" uuid NOT NULL,
        "orderId" uuid NOT NULL,
        "wpOrderId" integer NOT NULL,
        "customerId" uuid,
        "wpProductId" integer,
        "productName" varchar(500) NOT NULL DEFAULT '',
        "quantity" integer NOT NULL DEFAULT 1,
        "lineTotal" numeric(15,2) NOT NULL DEFAULT 0,
        "categories" text[],
        "orderedAt" TIMESTAMP NOT NULL,
        "orderStatus" varchar(50) NOT NULL,
        "isMemberOrder" boolean NOT NULL DEFAULT false,
        "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
        "updatedAt" TIMESTAMP NOT NULL DEFAULT now()
      )
    `);
    await queryRunner.query(
      `CREATE INDEX IF NOT EXISTS "idx_oli_user_ordered" ON "order_line_items" ("userId", "orderedAt")`,
    );
    await queryRunner.query(
      `CREATE INDEX IF NOT EXISTS "idx_oli_user_status_ordered" ON "order_line_items" ("userId", "orderStatus", "orderedAt")`,
    );
    await queryRunner.query(
      `CREATE INDEX IF NOT EXISTS "idx_oli_user_product" ON "order_line_items" ("userId", "wpProductId")`,
    );
    await queryRunner.query(
      `CREATE INDEX IF NOT EXISTS "idx_oli_order" ON "order_line_items" ("orderId")`,
    );
    await queryRunner.query(
      `CREATE INDEX IF NOT EXISTS "idx_oli_user_member_ordered" ON "order_line_items" ("userId", "isMemberOrder", "orderedAt")`,
    );
    await queryRunner.query(
      `CREATE INDEX IF NOT EXISTS "idx_oli_categories_gin" ON "order_line_items" USING GIN ("categories")`,
    );

    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "occasions" (
        "id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        "userId" uuid,
        "title" varchar(200) NOT NULL,
        "description" text,
        "month" smallint NOT NULL,
        "day" smallint NOT NULL,
        "isSystem" boolean NOT NULL DEFAULT false,
        "isActive" boolean NOT NULL DEFAULT true,
        "metadata" jsonb,
        "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
        "updatedAt" TIMESTAMP NOT NULL DEFAULT now()
      )
    `);
    await queryRunner.query(
      `CREATE INDEX IF NOT EXISTS "idx_occasions_user_month" ON "occasions" ("userId", "month")`,
    );
    await queryRunner.query(
      `CREATE INDEX IF NOT EXISTS "idx_occasions_system_month" ON "occasions" ("isSystem", "month")`,
    );

    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "campaigns" (
        "id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        "userId" uuid NOT NULL,
        "title" varchar(250) NOT NULL,
        "type" varchar(50) NOT NULL DEFAULT 'festival',
        "status" varchar(30) NOT NULL DEFAULT 'draft',
        "startAt" TIMESTAMP NOT NULL,
        "endAt" TIMESTAMP NOT NULL,
        "occasionId" uuid,
        "description" text,
        "stats" jsonb NOT NULL DEFAULT '{}',
        "metadata" jsonb,
        "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
        "updatedAt" TIMESTAMP NOT NULL DEFAULT now()
      )
    `);
    await queryRunner.query(
      `CREATE INDEX IF NOT EXISTS "idx_campaigns_user_dates" ON "campaigns" ("userId", "startAt", "endAt")`,
    );
    await queryRunner.query(
      `CREATE INDEX IF NOT EXISTS "idx_campaigns_user_status" ON "campaigns" ("userId", "status")`,
    );

    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "site_sessions" (
        "id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        "userId" uuid NOT NULL,
        "visitorKey" varchar(100) NOT NULL,
        "customerId" uuid,
        "isMember" boolean NOT NULL DEFAULT false,
        "startedAt" timestamptz NOT NULL,
        "lastSeenAt" timestamptz NOT NULL,
        "durationSeconds" integer NOT NULL DEFAULT 0,
        "pageViews" integer NOT NULL DEFAULT 0,
        "metadata" jsonb,
        "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
        "updatedAt" TIMESTAMP NOT NULL DEFAULT now()
      )
    `);
    await queryRunner.query(
      `CREATE INDEX IF NOT EXISTS "idx_site_sessions_user_last" ON "site_sessions" ("userId", "lastSeenAt")`,
    );
    await queryRunner.query(
      `CREATE INDEX IF NOT EXISTS "idx_site_sessions_user_visitor" ON "site_sessions" ("userId", "visitorKey")`,
    );
    await queryRunner.query(
      `CREATE INDEX IF NOT EXISTS "idx_site_sessions_ttl" ON "site_sessions" ("lastSeenAt")`,
    );

    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "abandoned_carts" (
        "id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        "userId" uuid NOT NULL,
        "wpCartKey" varchar(120),
        "wpOrderId" integer,
        "customerId" uuid,
        "customerEmail" varchar(150),
        "customerPhone" varchar(20),
        "isMember" boolean NOT NULL DEFAULT false,
        "items" jsonb NOT NULL DEFAULT '[]',
        "itemCount" integer NOT NULL DEFAULT 0,
        "cartTotal" numeric(15,2) NOT NULL DEFAULT 0,
        "source" varchar(30) NOT NULL DEFAULT 'plugin',
        "abandonedAt" TIMESTAMP NOT NULL,
        "recoveredAt" TIMESTAMP,
        "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
        "updatedAt" TIMESTAMP NOT NULL DEFAULT now()
      )
    `);
    await queryRunner.query(
      `CREATE INDEX IF NOT EXISTS "idx_abandoned_user_abandoned" ON "abandoned_carts" ("userId", "abandonedAt")`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX IF NOT EXISTS "uq_abandoned_user_cart" ON "abandoned_carts" ("userId", "wpCartKey") WHERE "wpCartKey" IS NOT NULL`,
    );

    // Backfill line items from existing orders (one-shot)
    await queryRunner.query(`
      INSERT INTO "order_line_items" (
        "id", "userId", "orderId", "wpOrderId", "customerId", "wpProductId",
        "productName", "quantity", "lineTotal", "categories", "orderedAt",
        "orderStatus", "isMemberOrder", "createdAt", "updatedAt"
      )
      SELECT
        gen_random_uuid(),
        o."userId",
        o."id",
        o."wpOrderId",
        o."customerId",
        NULLIF((item->>'productId')::int, 0),
        COALESCE(item->>'productName', ''),
        GREATEST(COALESCE((item->>'quantity')::int, 1), 1),
        COALESCE((item->>'total')::numeric, 0),
        CASE
          WHEN jsonb_typeof(item->'categories') = 'array'
            THEN ARRAY(SELECT jsonb_array_elements_text(item->'categories'))
          ELSE NULL
        END,
        o."dateCreated",
        o."status"::text,
        EXISTS (
          SELECT 1 FROM customers c
          WHERE c.id = o."customerId" AND c."isMember" = true
        ),
        now(),
        now()
      FROM orders o
      CROSS JOIN LATERAL jsonb_array_elements(COALESCE(o.items, '[]'::jsonb)) AS item
      WHERE jsonb_typeof(COALESCE(o.items, '[]'::jsonb)) = 'array'
        AND NOT EXISTS (
          SELECT 1 FROM order_line_items oli WHERE oli."orderId" = o.id LIMIT 1
        )
    `);

    // Enrich categories from products when missing on line items
    await queryRunner.query(`
      UPDATE order_line_items oli
      SET categories = string_to_array(p.categories, ',')
      FROM products p
      WHERE oli."userId" = p."userId"
        AND oli."wpProductId" = p."wpProductId"
        AND (oli.categories IS NULL OR cardinality(oli.categories) = 0)
        AND p.categories IS NOT NULL
        AND p.categories <> ''
    `);

    // Seed Iranian occasions (Jalali month/day) as system rows (userId null)
    await queryRunner.query(`
      INSERT INTO occasions ("id", "userId", "title", "description", "month", "day", "isSystem", "isActive")
      SELECT gen_random_uuid(), NULL, v.title, v.description, v.month, v.day, true, true
      FROM (VALUES
        ('نوروز', 'آغاز سال نو شمسی', 1, 1),
        ('سیزده‌بدر', 'روز طبیعت', 1, 13),
        ('روز جمهوری اسلامی', NULL, 1, 12),
        ('عید فطر', 'مناسبت مذهبی تقریبی — قابل ویرایش', 1, 1),
        ('یلدا', 'شب یلدا', 10, 30),
        ('دهه فجر', 'آغاز دهه فجر', 11, 12),
        ('۲۲ بهمن', 'پیروزی انقلاب', 11, 22),
        ('روز مادر', 'قابل تنظیم سالانه', 12, 15),
        ('روز پدر', 'قابل تنظیم سالانه', 11, 5),
        ('هفته دفاع مقدس', NULL, 7, 1),
        ('روز دانشجو', NULL, 9, 16),
        ('شب قدر تقریبی', 'قابل ویرایش سالانه', 1, 20)
      ) AS v(title, description, month, day)
      WHERE NOT EXISTS (SELECT 1 FROM occasions o WHERE o."isSystem" = true LIMIT 1)
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE IF EXISTS "abandoned_carts"`);
    await queryRunner.query(`DROP TABLE IF EXISTS "site_sessions"`);
    await queryRunner.query(`DROP TABLE IF EXISTS "campaigns"`);
    await queryRunner.query(`DROP TABLE IF EXISTS "occasions"`);
    await queryRunner.query(`DROP TABLE IF EXISTS "order_line_items"`);
    await queryRunner.query(
      `DROP TABLE IF EXISTS "category_repurchase_settings"`,
    );
    await queryRunner.query(
      `ALTER TABLE "loyalty_settings" DROP COLUMN IF EXISTS "rankingPeriodDays"`,
    );
    await queryRunner.query(
      `ALTER TABLE "loyalty_settings" DROP COLUMN IF EXISTS "churnDays"`,
    );
  }
}
