import { MigrationInterface, QueryRunner, TableColumn } from 'typeorm';

export class AddCatalogLogos2040000000000 implements MigrationInterface {
  name = 'AddCatalogLogos2040000000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    for (const tableName of ['catalog_factories', 'catalog_brands']) {
      const table = await queryRunner.getTable(tableName);
      if (table && !table.findColumnByName('logoUrl')) {
        await queryRunner.addColumn(
          tableName,
          new TableColumn({
            name: 'logoUrl',
            type: 'varchar',
            isNullable: true,
          }),
        );
      }
    }
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    for (const tableName of ['catalog_factories', 'catalog_brands']) {
      const table = await queryRunner.getTable(tableName);
      if (table?.findColumnByName('logoUrl'))
        await queryRunner.dropColumn(tableName, 'logoUrl');
    }
  }
}
