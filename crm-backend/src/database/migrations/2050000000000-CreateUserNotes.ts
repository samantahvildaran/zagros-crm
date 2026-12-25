import {
  MigrationInterface,
  QueryRunner,
  Table,
  TableForeignKey,
  TableIndex,
} from 'typeorm';
export class CreateUserNotes2050000000000 implements MigrationInterface {
  name = 'CreateUserNotes2050000000000';
  async up(q: QueryRunner) {
    if (await q.hasTable('user_notes')) return;
    await q.createTable(
      new Table({
        name: 'user_notes',
        columns: [
          {
            name: 'id',
            type: 'uuid',
            isPrimary: true,
            isGenerated: true,
            generationStrategy: 'uuid',
          },
          { name: 'ownerId', type: 'uuid' },
          { name: 'title', type: 'varchar', length: '200' },
          { name: 'body', type: 'text', default: "''" },
          { name: 'color', type: 'varchar', length: '32', default: "'amber'" },
          { name: 'tags', type: 'jsonb', default: "'[]'" },
          { name: 'checklist', type: 'jsonb', default: "'[]'" },
          { name: 'archivedAt', type: 'timestamp', isNullable: true },
          { name: 'deletedAt', type: 'timestamp', isNullable: true },
          { name: 'createdAt', type: 'timestamp', default: 'now()' },
          { name: 'updatedAt', type: 'timestamp', default: 'now()' },
        ],
      }),
    );
    await q.createForeignKey(
      'user_notes',
      new TableForeignKey({
        name: 'fk_user_notes_owner',
        columnNames: ['ownerId'],
        referencedTableName: 'users',
        referencedColumnNames: ['id'],
        onDelete: 'CASCADE',
      }),
    );
    await q.createIndex(
      'user_notes',
      new TableIndex({
        name: 'idx_user_notes_owner_active',
        columnNames: ['ownerId', 'deletedAt', 'archivedAt'],
      }),
    );
  }
  async down(q: QueryRunner) {
    if (await q.hasTable('user_notes')) await q.dropTable('user_notes', true);
  }
}
