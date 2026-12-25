import { MigrationInterface, QueryRunner, TableForeignKey } from 'typeorm';

export class RenameCustomerDefinitionsToDefinitions1990000000000 implements MigrationInterface {
  name = 'RenameCustomerDefinitionsToDefinitions1990000000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    const hasLegacyTable = await queryRunner.hasTable('customer_definitions');
    const hasDefinitionsTable = await queryRunner.hasTable('definitions');

    if (hasLegacyTable && hasDefinitionsTable) {
      // در بعضی نصب‌ها TypeORM پیش از اجرای migration جدول مقصد و FKهای وابسته
      // را ساخته است. حذف جدول مقصد در آن وضعیت هم migration را متوقف می‌کند و
      // هم استفاده از CASCADE باعث حذف FKهای معتبر می‌شود. داده‌ها را با حفظ id
      // ادغام می‌کنیم تا ارجاعات موجود سالم بمانند و سپس فقط جدول قدیمی حذف شود.
      await queryRunner.query(`
        INSERT INTO "definitions"
          ("id", "type", "name", "isActive", "sortOrder", "createdAt", "updatedAt")
        SELECT
          "id", "type", "name", "isActive", "sortOrder", "createdAt", "updatedAt"
        FROM "customer_definitions"
        ON CONFLICT ("id") DO UPDATE SET
          "type" = EXCLUDED."type",
          "name" = EXCLUDED."name",
          "isActive" = EXCLUDED."isActive",
          "sortOrder" = EXCLUDED."sortOrder",
          "updatedAt" = EXCLUDED."updatedAt"
      `);
      const customersBeforeDrop = await queryRunner.getTable('customers');
      const legacyForeignKeys =
        customersBeforeDrop?.foreignKeys.filter(
          (foreignKey) =>
            foreignKey.referencedTableName === 'customer_definitions',
        ) || [];
      for (const foreignKey of legacyForeignKeys) {
        await queryRunner.dropForeignKey('customers', foreignKey);
      }
      await queryRunner.dropTable('customer_definitions');
    } else if (hasLegacyTable) {
      await queryRunner.renameTable('customer_definitions', 'definitions');
    }

    await queryRunner.query(
      'ALTER INDEX IF EXISTS "uq_customer_definitions_type_name" RENAME TO "uq_definitions_type_name"',
    );
    await queryRunner.query(
      'ALTER INDEX IF EXISTS "idx_customer_definitions_type_sort" RENAME TO "idx_definitions_type_sort"',
    );

    const customers = await queryRunner.getTable('customers');
    const references = [
      ['customerTypeId', 'fk_customers_customerTypeId_definition'],
      ['activityTypeId', 'fk_customers_activityTypeId_definition'],
      ['purchasePowerId', 'fk_customers_purchasePowerId_definition'],
      ['referralSourceId', 'fk_customers_referralSourceId_definition'],
    ] as const;

    for (const [columnName, name] of references) {
      if (
        customers?.findColumnByName(columnName) &&
        !customers.foreignKeys.some((foreignKey) =>
          foreignKey.columnNames.includes(columnName),
        )
      ) {
        await queryRunner.createForeignKey(
          'customers',
          new TableForeignKey({
            name,
            columnNames: [columnName],
            referencedTableName: 'definitions',
            referencedColumnNames: ['id'],
            onDelete: 'SET NULL',
          }),
        );
      }
    }
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    const hasDefinitionsTable = await queryRunner.hasTable('definitions');
    const hasLegacyTable = await queryRunner.hasTable('customer_definitions');

    await queryRunner.query(
      'ALTER INDEX IF EXISTS "uq_definitions_type_name" RENAME TO "uq_customer_definitions_type_name"',
    );
    await queryRunner.query(
      'ALTER INDEX IF EXISTS "idx_definitions_type_sort" RENAME TO "idx_customer_definitions_type_sort"',
    );

    if (hasDefinitionsTable && !hasLegacyTable) {
      await queryRunner.renameTable('definitions', 'customer_definitions');
    }
  }
}
