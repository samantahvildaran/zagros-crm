import { MigrationInterface, QueryRunner } from 'typeorm';

export class InventoryStockUnitAndSalesTargets2500000000000 implements MigrationInterface {
  name = 'InventoryStockUnitAndSalesTargets2500000000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE "catalog_inventory"
      ADD COLUMN IF NOT EXISTS "stockUnit" varchar(20) NOT NULL DEFAULT 'carton'
    `);

    await queryRunner.query(`
      ALTER TABLE "catalog_inventory"
      DROP CONSTRAINT IF EXISTS "CHK_catalog_inventory_stock_unit"
    `);

    await queryRunner.query(`
      ALTER TABLE "catalog_inventory"
      ADD CONSTRAINT "CHK_catalog_inventory_stock_unit"
      CHECK ("stockUnit" IN ('pallet', 'carton'))
    `);

    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "sales_targets" (
        "id" SERIAL NOT NULL,
        "teamName" varchar(150) NOT NULL,
        "targetAmount" numeric(18,0) NOT NULL,
        "deadline" date NOT NULL,
        "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
        "updatedAt" TIMESTAMP NOT NULL DEFAULT now(),
        CONSTRAINT "PK_sales_targets" PRIMARY KEY ("id"),
        CONSTRAINT "CHK_sales_targets_amount_positive"
          CHECK ("targetAmount" > 0)
      )
    `);

    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "IDX_sales_targets_deadline"
      ON "sales_targets" ("deadline")
    `);

    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "IDX_sales_targets_team_name"
      ON "sales_targets" ("teamName")
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE IF EXISTS "sales_targets"`);

    await queryRunner.query(`
      ALTER TABLE "catalog_inventory"
      DROP CONSTRAINT IF EXISTS "CHK_catalog_inventory_stock_unit"
    `);

    await queryRunner.query(`
      ALTER TABLE "catalog_inventory"
      DROP COLUMN IF EXISTS "stockUnit"
    `);
  }
}
