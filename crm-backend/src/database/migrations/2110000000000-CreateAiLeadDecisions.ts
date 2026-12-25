import {
  MigrationInterface,
  QueryRunner,
  Table,
  TableForeignKey,
  TableIndex,
} from 'typeorm';
export class CreateAiLeadDecisions2110000000000 implements MigrationInterface {
  name = 'CreateAiLeadDecisions2110000000000';
  async up(q: QueryRunner) {
    if (await q.hasTable('ai_lead_decisions')) return;
    await q.createTable(
      new Table({
        name: 'ai_lead_decisions',
        columns: [
          {
            name: 'id',
            type: 'uuid',
            isPrimary: true,
            isGenerated: true,
            generationStrategy: 'uuid',
          },
          { name: 'userId', type: 'uuid' },
          { name: 'customerId', type: 'uuid' },
          { name: 'status', type: 'varchar', length: '20' },
          { name: 'leadId', type: 'uuid', isNullable: true },
          { name: 'createdAt', type: 'timestamp', default: 'now()' },
          { name: 'updatedAt', type: 'timestamp', default: 'now()' },
        ],
        uniques: [
          {
            name: 'uq_ai_lead_decision_user_customer',
            columnNames: ['userId', 'customerId'],
          },
        ],
      }),
    );
    for (const [name, column, table, onDelete] of [
      ['fk_ai_lead_decision_user', 'userId', 'users', 'CASCADE'],
      ['fk_ai_lead_decision_customer', 'customerId', 'customers', 'CASCADE'],
      ['fk_ai_lead_decision_lead', 'leadId', 'leads', 'SET NULL'],
    ] as const)
      await q.createForeignKey(
        'ai_lead_decisions',
        new TableForeignKey({
          name,
          columnNames: [column],
          referencedTableName: table,
          referencedColumnNames: ['id'],
          onDelete,
        }),
      );
    await q.createIndex(
      'ai_lead_decisions',
      new TableIndex({
        name: 'idx_ai_lead_decisions_user',
        columnNames: ['userId', 'status'],
      }),
    );
  }
  async down(q: QueryRunner) {
    if (await q.hasTable('ai_lead_decisions'))
      await q.dropTable('ai_lead_decisions', true);
  }
}
