import {
  MigrationInterface,
  QueryRunner,
  Table,
  TableForeignKey,
  TableIndex,
} from 'typeorm';
export class CreateLetters2060000000000 implements MigrationInterface {
  name = 'CreateLetters2060000000000';
  async up(q: QueryRunner) {
    if (await q.hasTable('letters')) return;
    await q.createTable(
      new Table({
        name: 'letters',
        columns: [
          {
            name: 'id',
            type: 'uuid',
            isPrimary: true,
            isGenerated: true,
            generationStrategy: 'uuid',
          },
          { name: 'senderId', type: 'uuid' },
          { name: 'subject', type: 'varchar', length: '250' },
          { name: 'body', type: 'text' },
          { name: 'status', type: 'varchar', length: '20', default: "'draft'" },
          { name: 'recipientIds', type: 'jsonb', default: "'[]'" },
          { name: 'readBy', type: 'jsonb', default: "'[]'" },
          { name: 'createdAt', type: 'timestamp', default: 'now()' },
          { name: 'updatedAt', type: 'timestamp', default: 'now()' },
        ],
      }),
    );
    await q.createForeignKey(
      'letters',
      new TableForeignKey({
        name: 'fk_letters_sender',
        columnNames: ['senderId'],
        referencedTableName: 'users',
        referencedColumnNames: ['id'],
        onDelete: 'RESTRICT',
      }),
    );
    await q.createIndex(
      'letters',
      new TableIndex({
        name: 'idx_letters_sender_status',
        columnNames: ['senderId', 'status'],
      }),
    );
  }
  async down(q: QueryRunner) {
    if (await q.hasTable('letters')) await q.dropTable('letters', true);
  }
}
