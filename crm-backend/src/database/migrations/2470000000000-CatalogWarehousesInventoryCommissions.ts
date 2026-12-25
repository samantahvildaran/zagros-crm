import { MigrationInterface, QueryRunner } from 'typeorm';

export class CatalogWarehousesInventoryCommissions2470000000000 implements MigrationInterface {
  name = 'CatalogWarehousesInventoryCommissions2470000000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "catalog_product_categories" (
        "id" SERIAL NOT NULL,
        "name" character varying NOT NULL,
        "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
        "updatedAt" TIMESTAMP NOT NULL DEFAULT now(),
        CONSTRAINT "PK_catalog_product_categories" PRIMARY KEY ("id"),
        CONSTRAINT "UQ_catalog_product_categories_name" UNIQUE ("name")
      )
    `);

    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "catalog_warehouses" (
        "id" SERIAL NOT NULL,
        "name" character varying NOT NULL,
        "address" text NOT NULL,
        "phone" character varying(32) NOT NULL,
        "managerName" character varying(160) NOT NULL,
        "managerPhone" character varying(32) NOT NULL,
        "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
        "updatedAt" TIMESTAMP NOT NULL DEFAULT now(),
        CONSTRAINT "PK_catalog_warehouses" PRIMARY KEY ("id"),
        CONSTRAINT "UQ_catalog_warehouses_name" UNIQUE ("name")
      )
    `);

    await queryRunner.query(`
      ALTER TABLE "catalog_products"
      ADD COLUMN IF NOT EXISTS "categoryId" integer
    `);

    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "catalog_inventory" (
        "id" SERIAL NOT NULL,
        "productId" integer NOT NULL,
        "warehouseId" integer NOT NULL,
        "quantity" numeric(18,3) NOT NULL DEFAULT 0,
        "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
        "updatedAt" TIMESTAMP NOT NULL DEFAULT now(),
        CONSTRAINT "PK_catalog_inventory" PRIMARY KEY ("id"),
        CONSTRAINT "UQ_catalog_inventory_product_warehouse"
          UNIQUE ("productId", "warehouseId")
      )
    `);

    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "commission_rules" (
        "id" SERIAL NOT NULL,
        "product_category_id" integer NOT NULL,
        "manufacturer_id" integer NOT NULL,
        "commission_rate" numeric(5,2) NOT NULL,
        "created_at" TIMESTAMP NOT NULL DEFAULT now(),
        "updated_at" TIMESTAMP NOT NULL DEFAULT now(),
        CONSTRAINT "PK_commission_rules" PRIMARY KEY ("id"),
        CONSTRAINT "UQ_commission_rules_product_category_manufacturer"
          UNIQUE ("product_category_id", "manufacturer_id"),
        CONSTRAINT "CHK_commission_rules_rate"
          CHECK ("commission_rate" >= 0 AND "commission_rate" <= 100)
      )
    `);

    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "IDX_catalog_products_factory_id"
      ON "catalog_products" ("factoryId")
    `);
    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "IDX_catalog_products_category_id"
      ON "catalog_products" ("categoryId")
    `);
    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "IDX_catalog_inventory_product_id"
      ON "catalog_inventory" ("productId")
    `);
    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "IDX_catalog_inventory_warehouse_id"
      ON "catalog_inventory" ("warehouseId")
    `);
    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "IDX_commission_rules_product_category_id"
      ON "commission_rules" ("product_category_id")
    `);
    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "IDX_commission_rules_manufacturer_id"
      ON "commission_rules" ("manufacturer_id")
    `);

    await queryRunner.query(`
      DO $$
      BEGIN
        BEGIN
          EXECUTE 'CREATE EXTENSION IF NOT EXISTS pg_trgm';
        EXCEPTION
          WHEN insufficient_privilege THEN
            RAISE NOTICE 'pg_trgm could not be enabled; using fallback product-name index';
        END;

        IF EXISTS (
          SELECT 1 FROM pg_extension WHERE extname = 'pg_trgm'
        ) THEN
          EXECUTE 'CREATE INDEX IF NOT EXISTS "IDX_catalog_products_name_trgm"
                   ON "catalog_products" USING gin ("name" gin_trgm_ops)';
        ELSE
          EXECUTE 'CREATE INDEX IF NOT EXISTS "IDX_catalog_products_name"
                   ON "catalog_products" ("name")';
        END IF;
      END
      $$;
    `);

    await queryRunner.query(`
      DO $$
      BEGIN
        IF NOT EXISTS (
          SELECT 1 FROM pg_constraint
          WHERE conname = 'FK_catalog_products_category'
        ) THEN
          ALTER TABLE "catalog_products"
          ADD CONSTRAINT "FK_catalog_products_category"
          FOREIGN KEY ("categoryId")
          REFERENCES "catalog_product_categories"("id")
          ON DELETE SET NULL
          ON UPDATE NO ACTION;
        END IF;
      END
      $$;
    `);

    await queryRunner.query(`
      DO $$
      BEGIN
        IF NOT EXISTS (
          SELECT 1 FROM pg_constraint
          WHERE conname = 'FK_catalog_inventory_product'
        ) THEN
          ALTER TABLE "catalog_inventory"
          ADD CONSTRAINT "FK_catalog_inventory_product"
          FOREIGN KEY ("productId")
          REFERENCES "catalog_products"("id")
          ON DELETE CASCADE
          ON UPDATE NO ACTION;
        END IF;
      END
      $$;
    `);

    await queryRunner.query(`
      DO $$
      BEGIN
        IF NOT EXISTS (
          SELECT 1 FROM pg_constraint
          WHERE conname = 'FK_catalog_inventory_warehouse'
        ) THEN
          ALTER TABLE "catalog_inventory"
          ADD CONSTRAINT "FK_catalog_inventory_warehouse"
          FOREIGN KEY ("warehouseId")
          REFERENCES "catalog_warehouses"("id")
          ON DELETE CASCADE
          ON UPDATE NO ACTION;
        END IF;
      END
      $$;
    `);

    await queryRunner.query(`
      DO $$
      BEGIN
        IF NOT EXISTS (
          SELECT 1 FROM pg_constraint
          WHERE conname = 'FK_commission_rules_product_category'
        ) THEN
          ALTER TABLE "commission_rules"
          ADD CONSTRAINT "FK_commission_rules_product_category"
          FOREIGN KEY ("product_category_id")
          REFERENCES "catalog_product_categories"("id")
          ON DELETE CASCADE
          ON UPDATE NO ACTION;
        END IF;
      END
      $$;
    `);

    await queryRunner.query(`
      DO $$
      BEGIN
        IF NOT EXISTS (
          SELECT 1 FROM pg_constraint
          WHERE conname = 'FK_commission_rules_manufacturer'
        ) THEN
          ALTER TABLE "commission_rules"
          ADD CONSTRAINT "FK_commission_rules_manufacturer"
          FOREIGN KEY ("manufacturer_id")
          REFERENCES "catalog_factories"("id")
          ON DELETE CASCADE
          ON UPDATE NO ACTION;
        END IF;
      END
      $$;
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "commission_rules" DROP CONSTRAINT IF EXISTS "FK_commission_rules_manufacturer"`,
    );
    await queryRunner.query(
      `ALTER TABLE "commission_rules" DROP CONSTRAINT IF EXISTS "FK_commission_rules_product_category"`,
    );
    await queryRunner.query(
      `ALTER TABLE "catalog_inventory" DROP CONSTRAINT IF EXISTS "FK_catalog_inventory_warehouse"`,
    );
    await queryRunner.query(
      `ALTER TABLE "catalog_inventory" DROP CONSTRAINT IF EXISTS "FK_catalog_inventory_product"`,
    );
    await queryRunner.query(
      `ALTER TABLE "catalog_products" DROP CONSTRAINT IF EXISTS "FK_catalog_products_category"`,
    );

    await queryRunner.query(`DROP TABLE IF EXISTS "commission_rules"`);
    await queryRunner.query(`DROP TABLE IF EXISTS "catalog_inventory"`);
    await queryRunner.query(
      `DROP INDEX IF EXISTS "IDX_catalog_products_name_trgm"`,
    );
    await queryRunner.query(`DROP INDEX IF EXISTS "IDX_catalog_products_name"`);
    await queryRunner.query(
      `DROP INDEX IF EXISTS "IDX_catalog_products_category_id"`,
    );
    await queryRunner.query(
      `ALTER TABLE "catalog_products" DROP COLUMN IF EXISTS "categoryId"`,
    );
    await queryRunner.query(`DROP TABLE IF EXISTS "catalog_warehouses"`);
    await queryRunner.query(
      `DROP TABLE IF EXISTS "catalog_product_categories"`,
    );
  }
}
