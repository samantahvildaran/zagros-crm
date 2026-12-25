import { MigrationInterface, QueryRunner } from 'typeorm';

export class ExpandInventoryStockUnits2550000000000 implements MigrationInterface {
  name = 'ExpandInventoryStockUnits2550000000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE "catalog_inventory"
      DROP CONSTRAINT IF EXISTS "CHK_catalog_inventory_stock_unit"
    `);

    await queryRunner.query(`
      ALTER TABLE "catalog_inventory"
      ADD CONSTRAINT "CHK_catalog_inventory_stock_unit"
      CHECK ("stockUnit" IN (
        'pallet',
        'carton',
        'ton',
        'kg',
        'meter',
        'liter'
      ))
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE "catalog_inventory"
      DROP CONSTRAINT IF EXISTS "CHK_catalog_inventory_stock_unit"
    `);

    // برای بازگشت به نسخه قدیمی، واحدهای جدید به کارتن تبدیل می‌شوند.
    await queryRunner.query(`
      UPDATE "catalog_inventory"
      SET "stockUnit" = 'carton'
      WHERE "stockUnit" NOT IN ('pallet', 'carton')
    `);

    await queryRunner.query(`
      ALTER TABLE "catalog_inventory"
      ADD CONSTRAINT "CHK_catalog_inventory_stock_unit"
      CHECK ("stockUnit" IN ('pallet', 'carton'))
    `);
  }
}
