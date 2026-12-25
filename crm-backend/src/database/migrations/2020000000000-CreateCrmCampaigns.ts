import {
  MigrationInterface,
  QueryRunner,
  Table,
  TableForeignKey,
  TableIndex,
} from 'typeorm';
export class CreateCrmCampaigns2020000000000 implements MigrationInterface {
  name = 'CreateCrmCampaigns2020000000000';
  async up(q: QueryRunner) {
    if (!(await q.hasTable('crm_campaigns')))
      await q.createTable(
        new Table({
          name: 'crm_campaigns',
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
            { name: 'campaignTypeDefinitionId', type: 'uuid' },
            { name: 'campaignStatusDefinitionId', type: 'uuid' },
            { name: 'targetAudienceDefinitionId', type: 'uuid' },
            { name: 'startAt', type: 'timestamp' },
            { name: 'endAt', type: 'timestamp' },
            {
              name: 'budget',
              type: 'decimal',
              precision: 15,
              scale: 2,
              isNullable: true,
            },
            { name: 'assignedUserId', type: 'uuid', isNullable: true },
            { name: 'createdByUserId', type: 'uuid', isNullable: true },
            { name: 'notes', type: 'text', isNullable: true },
            { name: 'createdAt', type: 'timestamp', default: 'now()' },
            { name: 'updatedAt', type: 'timestamp', default: 'now()' },
          ],
        }),
        true,
      );
    for (const [n, c, t, d] of [
      [
        'fk_crm_campaign_type',
        'campaignTypeDefinitionId',
        'definitions',
        'RESTRICT',
      ],
      [
        'fk_crm_campaign_status',
        'campaignStatusDefinitionId',
        'definitions',
        'RESTRICT',
      ],
      [
        'fk_crm_campaign_audience',
        'targetAudienceDefinitionId',
        'definitions',
        'RESTRICT',
      ],
      ['fk_crm_campaign_assigned', 'assignedUserId', 'users', 'SET NULL'],
      ['fk_crm_campaign_created', 'createdByUserId', 'users', 'SET NULL'],
    ] as const) {
      const x = await q.getTable('crm_campaigns');
      if (!x?.foreignKeys.some((f) => f.columnNames.includes(c)))
        await q.createForeignKey(
          'crm_campaigns',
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
      ['idx_crm_campaigns_status', 'campaignStatusDefinitionId'],
      ['idx_crm_campaigns_start', 'startAt'],
      ['idx_crm_campaigns_end', 'endAt'],
    ] as const) {
      const x = await q.getTable('crm_campaigns');
      if (!x?.indices.some((i) => i.name === n))
        await q.createIndex(
          'crm_campaigns',
          new TableIndex({ name: n, columnNames: [c] }),
        );
    }
  }
  async down(q: QueryRunner) {
    if (await q.hasTable('crm_campaigns'))
      await q.dropTable('crm_campaigns', true);
  }
}
