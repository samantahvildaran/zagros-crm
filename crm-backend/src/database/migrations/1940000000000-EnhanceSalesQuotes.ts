import { MigrationInterface, QueryRunner, TableColumn } from 'typeorm';

export class EnhanceSalesQuotes1940000000000 implements MigrationInterface {
  name = 'EnhanceSalesQuotes1940000000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    const table = await queryRunner.getTable('sales_quotes');

    if (!table) {
      throw new Error('Table "sales_quotes" does not exist.');
    }

    const addIfMissing = async (column: TableColumn) => {
      const current = await queryRunner.getTable('sales_quotes');
      if (!current?.findColumnByName(column.name)) {
        await queryRunner.addColumn('sales_quotes', column);
      }
    };

    await addIfMissing(
      new TableColumn({
        name: 'customerId',
        type: 'uuid',
        isNullable: true,
      }),
    );

    await addIfMissing(
      new TableColumn({
        name: 'customerPhone',
        type: 'varchar',
        length: '20',
        isNullable: true,
      }),
    );

    await addIfMissing(
      new TableColumn({
        name: 'subtotal',
        type: 'numeric',
        isNullable: false,
        default: '0',
      }),
    );

    await addIfMissing(
      new TableColumn({
        name: 'discountType',
        type: 'varchar',
        isNullable: false,
        default: "'percent'",
      }),
    );

    await addIfMissing(
      new TableColumn({
        name: 'discountValue',
        type: 'numeric',
        isNullable: false,
        default: '0',
      }),
    );

    await addIfMissing(
      new TableColumn({
        name: 'discountAmount',
        type: 'numeric',
        isNullable: false,
        default: '0',
      }),
    );

    await addIfMissing(
      new TableColumn({
        name: 'settlementMethod',
        type: 'varchar',
        isNullable: false,
        default: "'cash'",
      }),
    );

    await queryRunner.query(`
      UPDATE "sales_quotes"
      SET "subtotal" = "total"
      WHERE COALESCE("subtotal", 0) = 0
        AND COALESCE("total", 0) <> 0
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    const columns = [
      'settlementMethod',
      'discountAmount',
      'discountValue',
      'discountType',
      'subtotal',
      'customerPhone',
      'customerId',
    ];

    for (const column of columns) {
      const table = await queryRunner.getTable('sales_quotes');
      if (table?.findColumnByName(column)) {
        await queryRunner.dropColumn('sales_quotes', column);
      }
    }
  }
}
