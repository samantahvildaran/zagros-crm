import { MigrationInterface, QueryRunner, Table, TableIndex } from 'typeorm';

export class CreateDefinitions1970000000000 implements MigrationInterface {
  name = 'CreateDefinitions1970000000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    if (!(await queryRunner.hasTable('customer_definitions'))) {
      await queryRunner.createTable(
        new Table({
          name: 'customer_definitions',
          columns: [
            {
              name: 'id',
              type: 'uuid',
              isPrimary: true,
              isGenerated: true,
              generationStrategy: 'uuid',
            },
            {
              name: 'type',
              type: 'varchar',
              length: '32',
              isNullable: false,
            },
            {
              name: 'name',
              type: 'varchar',
              length: '100',
              isNullable: false,
            },
            {
              name: 'isActive',
              type: 'boolean',
              isNullable: false,
              default: true,
            },
            {
              name: 'sortOrder',
              type: 'integer',
              isNullable: false,
              default: 0,
            },
            {
              name: 'createdAt',
              type: 'timestamp',
              default: 'now()',
            },
            {
              name: 'updatedAt',
              type: 'timestamp',
              default: 'now()',
            },
          ],
        }),
        true,
      );
    }

    const definitionsTable = await queryRunner.getTable('customer_definitions');

    if (
      definitionsTable &&
      !definitionsTable.indices.some(
        (index) => index.name === 'uq_customer_definitions_type_name',
      )
    ) {
      await queryRunner.createIndex(
        'customer_definitions',
        new TableIndex({
          name: 'uq_customer_definitions_type_name',
          columnNames: ['type', 'name'],
          isUnique: true,
        }),
      );
    }

    if (
      definitionsTable &&
      !definitionsTable.indices.some(
        (index) => index.name === 'idx_customer_definitions_type_sort',
      )
    ) {
      await queryRunner.createIndex(
        'customer_definitions',
        new TableIndex({
          name: 'idx_customer_definitions_type_sort',
          columnNames: ['type', 'sortOrder'],
        }),
      );
    }

    if (!(await queryRunner.hasTable('shipping_companies'))) {
      await queryRunner.createTable(
        new Table({
          name: 'shipping_companies',
          columns: [
            {
              name: 'id',
              type: 'uuid',
              isPrimary: true,
              isGenerated: true,
              generationStrategy: 'uuid',
            },
            {
              name: 'name',
              type: 'varchar',
              length: '150',
              isNullable: false,
            },
            {
              name: 'address',
              type: 'text',
              isNullable: true,
            },
            {
              name: 'phone',
              type: 'varchar',
              length: '30',
              isNullable: true,
            },
            {
              name: 'responsiblePerson',
              type: 'varchar',
              length: '120',
              isNullable: true,
            },
            {
              name: 'isActive',
              type: 'boolean',
              isNullable: false,
              default: true,
            },
            {
              name: 'sortOrder',
              type: 'integer',
              isNullable: false,
              default: 0,
            },
            {
              name: 'createdAt',
              type: 'timestamp',
              default: 'now()',
            },
            {
              name: 'updatedAt',
              type: 'timestamp',
              default: 'now()',
            },
          ],
        }),
        true,
      );
    }

    const shippingTable = await queryRunner.getTable('shipping_companies');

    if (
      shippingTable &&
      !shippingTable.indices.some(
        (index) => index.name === 'uq_shipping_companies_name',
      )
    ) {
      await queryRunner.createIndex(
        'shipping_companies',
        new TableIndex({
          name: 'uq_shipping_companies_name',
          columnNames: ['name'],
          isUnique: true,
        }),
      );
    }

    if (
      shippingTable &&
      !shippingTable.indices.some(
        (index) => index.name === 'idx_shipping_companies_active_sort',
      )
    ) {
      await queryRunner.createIndex(
        'shipping_companies',
        new TableIndex({
          name: 'idx_shipping_companies_active_sort',
          columnNames: ['isActive', 'sortOrder'],
        }),
      );
    }
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    if (await queryRunner.hasTable('shipping_companies')) {
      await queryRunner.dropTable('shipping_companies', true);
    }

    if (await queryRunner.hasTable('customer_definitions')) {
      await queryRunner.dropTable('customer_definitions', true);
    }
  }
}
