import {
  MigrationInterface,
  QueryRunner,
  Table,
  TableForeignKey,
  TableIndex,
} from 'typeorm';
export class CreateAiSuggestionDecisions2120000000000 implements MigrationInterface {
  name = 'CreateAiSuggestionDecisions2120000000000';
  async up(q: QueryRunner) {
    if (await q.hasTable('ai_suggestion_decisions')) return;
    await q.createTable(
      new Table({
        name: 'ai_suggestion_decisions',
        columns: [
          {
            name: 'id',
            type: 'uuid',
            isPrimary: true,
            isGenerated: true,
            generationStrategy: 'uuid',
          },
          { name: 'userId', type: 'uuid' },
          { name: 'suggestionKey', type: 'varchar', length: '200' },
          { name: 'status', type: 'varchar', length: '20' },
          { name: 'feedback', type: 'text', isNullable: true },
          { name: 'createdAt', type: 'timestamp', default: 'now()' },
          { name: 'updatedAt', type: 'timestamp', default: 'now()' },
        ],
        uniques: [
          {
            name: 'uq_ai_suggestion_decision',
            columnNames: ['userId', 'suggestionKey'],
          },
        ],
      }),
    );
    await q.createForeignKey(
      'ai_suggestion_decisions',
      new TableForeignKey({
        name: 'fk_ai_suggestion_decision_user',
        columnNames: ['userId'],
        referencedTableName: 'users',
        referencedColumnNames: ['id'],
        onDelete: 'CASCADE',
      }),
    );
    await q.createIndex(
      'ai_suggestion_decisions',
      new TableIndex({
        name: 'idx_ai_suggestion_decisions_user_status',
        columnNames: ['userId', 'status'],
      }),
    );
  }
  async down(q: QueryRunner) {
    if (await q.hasTable('ai_suggestion_decisions'))
      await q.dropTable('ai_suggestion_decisions', true);
  }
}
