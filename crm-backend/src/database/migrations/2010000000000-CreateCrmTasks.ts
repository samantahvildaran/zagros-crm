import {
  MigrationInterface,
  QueryRunner,
  Table,
  TableForeignKey,
  TableIndex,
} from 'typeorm';
export class CreateCrmTasks2010000000000 implements MigrationInterface {
  name = 'CreateCrmTasks2010000000000';
  async up(q: QueryRunner) {
    if (!(await q.hasTable('crm_tasks')))
      await q.createTable(
        new Table({
          name: 'crm_tasks',
          columns: [
            {
              name: 'id',
              type: 'uuid',
              isPrimary: true,
              isGenerated: true,
              generationStrategy: 'uuid',
            },
            { name: 'title', type: 'varchar', length: '200' },
            { name: 'description', type: 'text', isNullable: true },
            { name: 'startAt', type: 'timestamp' },
            { name: 'endAt', type: 'timestamp', isNullable: true },
            { name: 'allDay', type: 'boolean', default: false },
            {
              name: 'activityTypeDefinitionId',
              type: 'uuid',
              isNullable: true,
            },
            {
              name: 'activityStatusDefinitionId',
              type: 'uuid',
              isNullable: true,
            },
            { name: 'assignedUserId', type: 'uuid' },
            { name: 'createdByUserId', type: 'uuid' },
            { name: 'customerId', type: 'uuid', isNullable: true },
            { name: 'leadId', type: 'uuid', isNullable: true },
            { name: 'campaignId', type: 'uuid', isNullable: true },
            {
              name: 'priority',
              type: 'varchar',
              length: '20',
              isNullable: true,
            },
            { name: 'createdAt', type: 'timestamp', default: 'now()' },
            { name: 'updatedAt', type: 'timestamp', default: 'now()' },
          ],
        }),
        true,
      );
    for (const [n, c, t, d] of [
      ['fk_tasks_type', 'activityTypeDefinitionId', 'definitions', 'SET NULL'],
      [
        'fk_tasks_status',
        'activityStatusDefinitionId',
        'definitions',
        'SET NULL',
      ],
      ['fk_tasks_assigned', 'assignedUserId', 'users', 'RESTRICT'],
      ['fk_tasks_created', 'createdByUserId', 'users', 'RESTRICT'],
      ['fk_tasks_customer', 'customerId', 'customers', 'SET NULL'],
      ['fk_tasks_lead', 'leadId', 'leads', 'SET NULL'],
    ] as const) {
      const table = await q.getTable('crm_tasks');
      if (!table?.foreignKeys.some((f) => f.columnNames.includes(c)))
        await q.createForeignKey(
          'crm_tasks',
          new TableForeignKey({
            name: n,
            columnNames: [c],
            referencedTableName: t,
            referencedColumnNames: ['id'],
            onDelete: d,
          }),
        );
    }
    for (const [n, c] of [
      ['idx_tasks_assigned_user', 'assignedUserId'],
      ['idx_tasks_start_at', 'startAt'],
      ['idx_tasks_status', 'activityStatusDefinitionId'],
      ['idx_tasks_customer', 'customerId'],
      ['idx_tasks_lead', 'leadId'],
    ] as const) {
      const table = await q.getTable('crm_tasks');
      if (!table?.indices.some((i) => i.name === n))
        await q.createIndex(
          'crm_tasks',
          new TableIndex({ name: n, columnNames: [c] }),
        );
    }
  }
  async down(q: QueryRunner) {
    if (await q.hasTable('crm_tasks')) await q.dropTable('crm_tasks', true);
  }
}
