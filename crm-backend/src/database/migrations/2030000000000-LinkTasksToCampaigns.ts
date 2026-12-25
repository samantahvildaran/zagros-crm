import {
  MigrationInterface,
  QueryRunner,
  TableForeignKey,
  TableIndex,
} from 'typeorm';
export class LinkTasksToCampaigns2030000000000 implements MigrationInterface {
  name = 'LinkTasksToCampaigns2030000000000';
  async up(q: QueryRunner) {
    const table = await q.getTable('crm_tasks');
    if (!table?.findColumnByName('campaignId')) return;
    if (!table.foreignKeys.some((fk) => fk.columnNames.includes('campaignId')))
      await q.createForeignKey(
        'crm_tasks',
        new TableForeignKey({
          name: 'fk_tasks_campaign',
          columnNames: ['campaignId'],
          referencedTableName: 'crm_campaigns',
          referencedColumnNames: ['id'],
          onDelete: 'SET NULL',
        }),
      );
    const refreshed = await q.getTable('crm_tasks');
    if (!refreshed?.indices.some((i) => i.name === 'idx_tasks_campaign'))
      await q.createIndex(
        'crm_tasks',
        new TableIndex({
          name: 'idx_tasks_campaign',
          columnNames: ['campaignId'],
        }),
      );
  }
  async down(q: QueryRunner) {
    const table = await q.getTable('crm_tasks');
    const index = table?.indices.find((i) => i.name === 'idx_tasks_campaign');
    if (index) await q.dropIndex('crm_tasks', index);
    const refreshed = await q.getTable('crm_tasks');
    const fk = refreshed?.foreignKeys.find(
      (i) => i.name === 'fk_tasks_campaign',
    );
    if (fk) await q.dropForeignKey('crm_tasks', fk);
  }
}
