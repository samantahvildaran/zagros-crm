import { MigrationInterface, QueryRunner, TableColumn } from 'typeorm';

export class AddUnitToCatalogProducts1930000000000 implements MigrationInterface {
  name = 'AddUnitToCatalogProducts1930000000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    const table = await queryRunner.getTable('catalog_products');

    if (!table) {
      // کاتالوگ در بعضی نصب‌های تازه هنوز ایجاد نشده است. این migration
      // باید قابل‌اجرای مجدد باشد و نبود یک ماژول اختیاری، کل bootstrap را نشکند.
      return;
    }

    if (!table.findColumnByName('unit')) {
      await queryRunner.addColumn(
        'catalog_products',
        new TableColumn({
          name: 'unit',
          type: 'varchar',
          length: '20',
          isNullable: false,
          default: "'kg'",
        }),
      );
    }
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    const table = await queryRunner.getTable('catalog_products');

    if (table?.findColumnByName('unit')) {
      await queryRunner.dropColumn('catalog_products', 'unit');
    }
  }
}
