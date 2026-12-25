import {
  MigrationInterface,
  QueryRunner,
  Table,
  TableForeignKey,
  TableIndex,
} from 'typeorm';

export class CreateLeads2000000000000 implements MigrationInterface {
  name = 'CreateLeads2000000000000';

  async up(queryRunner: QueryRunner) {
    if (!(await queryRunner.hasTable('leads'))) {
      await queryRunner.createTable(
        new Table({
          name: 'leads',
          columns: [
            {
              name: 'id',
              type: 'uuid',
              isPrimary: true,
              isGenerated: true,
              generationStrategy: 'uuid',
            },
            { name: 'title', type: 'varchar', length: '200' },
            {
              name: 'firstName',
              type: 'varchar',
              length: '100',
              default: "''",
            },
            { name: 'lastName', type: 'varchar', length: '100', default: "''" },
            { name: 'phone', type: 'varchar', length: '20' },
            { name: 'email', type: 'varchar', length: '150', isNullable: true },
            { name: 'customerId', type: 'uuid', isNullable: true },
            { name: 'sourceDefinitionId', type: 'uuid', isNullable: true },
            { name: 'statusDefinitionId', type: 'uuid', isNullable: true },
            { name: 'salesStageDefinitionId', type: 'uuid', isNullable: true },
            { name: 'industryDefinitionId', type: 'uuid', isNullable: true },
            { name: 'assignedUserId', type: 'uuid', isNullable: true },
            {
              name: 'estimatedValue',
              type: 'decimal',
              precision: 15,
              scale: 2,
              isNullable: true,
            },
            { name: 'nextFollowUpAt', type: 'timestamp', isNullable: true },
            { name: 'notes', type: 'text', isNullable: true },
            { name: 'isActive', type: 'boolean', default: true },
            { name: 'createdByUserId', type: 'uuid', isNullable: true },
            { name: 'createdAt', type: 'timestamp', default: 'now()' },
            { name: 'updatedAt', type: 'timestamp', default: 'now()' },
          ],
        }),
        true,
      );
    }
    const references = [
      ['fk_leads_customer', 'customerId', 'customers'],
      ['fk_leads_source', 'sourceDefinitionId', 'definitions'],
      ['fk_leads_status', 'statusDefinitionId', 'definitions'],
      ['fk_leads_stage', 'salesStageDefinitionId', 'definitions'],
      ['fk_leads_industry', 'industryDefinitionId', 'definitions'],
      ['fk_leads_assigned_user', 'assignedUserId', 'users'],
      ['fk_leads_created_user', 'createdByUserId', 'users'],
    ] as const;
    for (const [name, column, target] of references) {
      const table = await queryRunner.getTable('leads');
      if (!table?.foreignKeys.some((fk) => fk.columnNames.includes(column)))
        await queryRunner.createForeignKey(
          'leads',
          new TableForeignKey({
            name,
            columnNames: [column],
            referencedTableName: target,
            referencedColumnNames: ['id'],
            onDelete: 'SET NULL',
          }),
        );
    }
    const indexes = [
      ['idx_leads_assigned_user', 'assignedUserId'],
      ['idx_leads_status', 'statusDefinitionId'],
      ['idx_leads_stage', 'salesStageDefinitionId'],
      ['idx_leads_follow_up', 'nextFollowUpAt'],
      ['idx_leads_created_at', 'createdAt'],
    ] as const;
    for (const [name, column] of indexes) {
      const table = await queryRunner.getTable('leads');
      if (!table?.indices.some((index) => index.name === name))
        await queryRunner.createIndex(
          'leads',
          new TableIndex({ name, columnNames: [column] }),
        );
    }
  }
  async down(queryRunner: QueryRunner) {
    if (await queryRunner.hasTable('leads'))
      await queryRunner.dropTable('leads', true);
  }
}
