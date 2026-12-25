import { MigrationInterface, QueryRunner } from 'typeorm';

export class ValidateWarehousePhonesAndInventory2480000000000 implements MigrationInterface {
  name = 'ValidateWarehousePhonesAndInventory2480000000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    // داده‌های نامعتبر قدیمی را قبل از اعمال constraint متوقف می‌کنیم تا
    // migration بی‌صدا اطلاعات را truncate نکند.
    const invalidPhones = await queryRunner.query(`
      SELECT "id"
      FROM "catalog_warehouses"
      WHERE
        "phone" !~ '^[0-9]{1,11}$'
        OR "managerPhone" !~ '^[0-9]{1,11}$'
      LIMIT 1
    `);

    if (invalidPhones.length) {
      throw new Error(
        'catalog_warehouses contains invalid phone values. Fix them to digits with maximum length 11 before running this migration.',
      );
    }

    const invalidInventory = await queryRunner.query(`
      SELECT "id"
      FROM "catalog_inventory"
      WHERE "quantity" < 0
      LIMIT 1
    `);

    if (invalidInventory.length) {
      throw new Error(
        'catalog_inventory contains negative quantity values. Fix them before running this migration.',
      );
    }

    await queryRunner.query(`
      ALTER TABLE "catalog_warehouses"
      ALTER COLUMN "phone" TYPE varchar(11),
      ALTER COLUMN "managerPhone" TYPE varchar(11)
    `);

    await queryRunner.query(`
      ALTER TABLE "catalog_warehouses"
      DROP CONSTRAINT IF EXISTS "CHK_catalog_warehouses_phone"
    `);
    await queryRunner.query(`
      ALTER TABLE "catalog_warehouses"
      ADD CONSTRAINT "CHK_catalog_warehouses_phone"
      CHECK ("phone" ~ '^[0-9]{1,11}$')
    `);

    await queryRunner.query(`
      ALTER TABLE "catalog_warehouses"
      DROP CONSTRAINT IF EXISTS "CHK_catalog_warehouses_manager_phone"
    `);
    await queryRunner.query(`
      ALTER TABLE "catalog_warehouses"
      ADD CONSTRAINT "CHK_catalog_warehouses_manager_phone"
      CHECK ("managerPhone" ~ '^[0-9]{1,11}$')
    `);

    await queryRunner.query(`
      ALTER TABLE "catalog_inventory"
      DROP CONSTRAINT IF EXISTS "CHK_catalog_inventory_quantity_non_negative"
    `);
    await queryRunner.query(`
      ALTER TABLE "catalog_inventory"
      ADD CONSTRAINT "CHK_catalog_inventory_quantity_non_negative"
      CHECK ("quantity" >= 0)
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE "catalog_inventory"
      DROP CONSTRAINT IF EXISTS "CHK_catalog_inventory_quantity_non_negative"
    `);

    await queryRunner.query(`
      ALTER TABLE "catalog_warehouses"
      DROP CONSTRAINT IF EXISTS "CHK_catalog_warehouses_manager_phone"
    `);
    await queryRunner.query(`
      ALTER TABLE "catalog_warehouses"
      DROP CONSTRAINT IF EXISTS "CHK_catalog_warehouses_phone"
    `);

    await queryRunner.query(`
      ALTER TABLE "catalog_warehouses"
      ALTER COLUMN "phone" TYPE varchar(32),
      ALTER COLUMN "managerPhone" TYPE varchar(32)
    `);
  }
}
