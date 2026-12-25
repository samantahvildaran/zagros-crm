import { MigrationInterface, QueryRunner, TableColumn } from 'typeorm';
export class EnhanceCrmTasks2090000000000 implements MigrationInterface {
  name = 'EnhanceCrmTasks2090000000000';
  async up(q: QueryRunner) {
    const t = await q.getTable('crm_tasks');
    if (!t?.findColumnByName('completedAt'))
      await q.addColumn(
        'crm_tasks',
        new TableColumn({
          name: 'completedAt',
          type: 'timestamp',
          isNullable: true,
        }),
      );
    if (!t?.findColumnByName('deletedAt'))
      await q.addColumn(
        'crm_tasks',
        new TableColumn({
          name: 'deletedAt',
          type: 'timestamp',
          isNullable: true,
        }),
      );
  }
  async down(q: QueryRunner) {
    const t = await q.getTable('crm_tasks');
    if (t?.findColumnByName('deletedAt'))
      await q.dropColumn('crm_tasks', 'deletedAt');
    if (t?.findColumnByName('completedAt'))
      await q.dropColumn('crm_tasks', 'completedAt');
  }
}
