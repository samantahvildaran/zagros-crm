import { MigrationInterface, QueryRunner, TableColumn } from 'typeorm';
export class EnhanceLetters2070000000000 implements MigrationInterface {
  name = 'EnhanceLetters2070000000000';
  async up(q: QueryRunner) {
    const t = await q.getTable('letters');
    if (!t?.findColumnByName('attachments'))
      await q.addColumn(
        'letters',
        new TableColumn({
          name: 'attachments',
          type: 'jsonb',
          default: "'[]'",
        }),
      );
    if (!t?.findColumnByName('referrals'))
      await q.addColumn(
        'letters',
        new TableColumn({ name: 'referrals', type: 'jsonb', default: "'[]'" }),
      );
  }
  async down(q: QueryRunner) {
    const t = await q.getTable('letters');
    if (t?.findColumnByName('referrals'))
      await q.dropColumn('letters', 'referrals');
    if (t?.findColumnByName('attachments'))
      await q.dropColumn('letters', 'attachments');
  }
}
