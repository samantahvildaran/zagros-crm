import {
  MigrationInterface,
  QueryRunner,
  TableColumn,
  TableForeignKey,
  TableIndex,
} from 'typeorm';

export class AddCustomerDefinitions1980000000000 implements MigrationInterface {
  name = 'AddCustomerDefinitions1980000000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    const table = await queryRunner.getTable('customers');

    if (!table) {
      throw new Error('customers table does not exist');
    }

    const columns = [
      'customerTypeId',
      'activityTypeId',
      'purchasePowerId',
      'referralSourceId',
    ];

    for (const columnName of columns) {
      if (!table.findColumnByName(columnName)) {
        await queryRunner.addColumn(
          'customers',
          new TableColumn({
            name: columnName,
            type: 'uuid',
            isNullable: true,
          }),
        );
      }
    }

    const refreshed = await queryRunner.getTable('customers');

    if (!refreshed) {
      throw new Error('customers table does not exist');
    }

    const definitions = [
      {
        column: 'customerTypeId',
        index: 'idx_customers_customerTypeId',
        foreignKey: 'fk_customers_customerTypeId_definition',
      },
      {
        column: 'activityTypeId',
        index: 'idx_customers_activityTypeId',
        foreignKey: 'fk_customers_activityTypeId_definition',
      },
      {
        column: 'purchasePowerId',
        index: 'idx_customers_purchasePowerId',
        foreignKey: 'fk_customers_purchasePowerId_definition',
      },
      {
        column: 'referralSourceId',
        index: 'idx_customers_referralSourceId',
        foreignKey: 'fk_customers_referralSourceId_definition',
      },
    ];

    for (const item of definitions) {
      if (!refreshed.indices.some((index) => index.name === item.index)) {
        await queryRunner.createIndex(
          'customers',
          new TableIndex({
            name: item.index,
            columnNames: [item.column],
          }),
        );
      }

      if (
        !refreshed.foreignKeys.some(
          (foreignKey) => foreignKey.name === item.foreignKey,
        )
      ) {
        await queryRunner.createForeignKey(
          'customers',
          new TableForeignKey({
            name: item.foreignKey,
            columnNames: [item.column],
            referencedTableName: 'customer_definitions',
            referencedColumnNames: ['id'],
            onDelete: 'SET NULL',
          }),
        );
      }
    }
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    const table = await queryRunner.getTable('customers');
    if (!table) return;

    const definitions = [
      {
        column: 'customerTypeId',
        index: 'idx_customers_customerTypeId',
        foreignKey: 'fk_customers_customerTypeId_definition',
      },
      {
        column: 'activityTypeId',
        index: 'idx_customers_activityTypeId',
        foreignKey: 'fk_customers_activityTypeId_definition',
      },
      {
        column: 'purchasePowerId',
        index: 'idx_customers_purchasePowerId',
        foreignKey: 'fk_customers_purchasePowerId_definition',
      },
      {
        column: 'referralSourceId',
        index: 'idx_customers_referralSourceId',
        foreignKey: 'fk_customers_referralSourceId_definition',
      },
    ];

    for (const item of definitions) {
      const refreshed = await queryRunner.getTable('customers');
      if (!refreshed) break;

      const foreignKey = refreshed.foreignKeys.find(
        (fk) => fk.name === item.foreignKey,
      );
      if (foreignKey) {
        await queryRunner.dropForeignKey('customers', foreignKey);
      }

      const index = refreshed.indices.find((idx) => idx.name === item.index);
      if (index) {
        await queryRunner.dropIndex('customers', index);
      }

      if (refreshed.findColumnByName(item.column)) {
        await queryRunner.dropColumn('customers', item.column);
      }
    }
  }
}
