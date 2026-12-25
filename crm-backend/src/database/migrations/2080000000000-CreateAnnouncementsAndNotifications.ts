import {
  MigrationInterface,
  QueryRunner,
  Table,
  TableForeignKey,
  TableIndex,
} from 'typeorm';
export class CreateAnnouncementsAndNotifications2080000000000 implements MigrationInterface {
  name = 'CreateAnnouncementsAndNotifications2080000000000';
  async up(q: QueryRunner) {
    if (!(await q.hasTable('user_notifications'))) {
      await q.createTable(
        new Table({
          name: 'user_notifications',
          columns: [
            {
              name: 'id',
              type: 'uuid',
              isPrimary: true,
              isGenerated: true,
              generationStrategy: 'uuid',
            },
            { name: 'userId', type: 'uuid' },
            { name: 'type', type: 'varchar', length: '40' },
            { name: 'title', type: 'varchar', length: '200' },
            { name: 'body', type: 'text', default: "''" },
            {
              name: 'targetUrl',
              type: 'varchar',
              length: '500',
              isNullable: true,
            },
            { name: 'readAt', type: 'timestamp', isNullable: true },
            { name: 'createdAt', type: 'timestamp', default: 'now()' },
          ],
        }),
      );
      await q.createForeignKey(
        'user_notifications',
        new TableForeignKey({
          name: 'fk_notifications_user',
          columnNames: ['userId'],
          referencedTableName: 'users',
          referencedColumnNames: ['id'],
          onDelete: 'CASCADE',
        }),
      );
      await q.createIndex(
        'user_notifications',
        new TableIndex({
          name: 'idx_notifications_user_read',
          columnNames: ['userId', 'readAt', 'createdAt'],
        }),
      );
    }
    if (!(await q.hasTable('announcements'))) {
      await q.createTable(
        new Table({
          name: 'announcements',
          columns: [
            {
              name: 'id',
              type: 'uuid',
              isPrimary: true,
              isGenerated: true,
              generationStrategy: 'uuid',
            },
            { name: 'authorId', type: 'uuid' },
            { name: 'title', type: 'varchar', length: '250' },
            { name: 'body', type: 'text' },
            {
              name: 'audienceType',
              type: 'varchar',
              length: '20',
              default: "'all'",
            },
            { name: 'audienceUserIds', type: 'jsonb', default: "'[]'" },
            { name: 'readBy', type: 'jsonb', default: "'[]'" },
            { name: 'publishedAt', type: 'timestamp', isNullable: true },
            { name: 'createdAt', type: 'timestamp', default: 'now()' },
            { name: 'updatedAt', type: 'timestamp', default: 'now()' },
          ],
        }),
      );
      await q.createForeignKey(
        'announcements',
        new TableForeignKey({
          name: 'fk_announcements_author',
          columnNames: ['authorId'],
          referencedTableName: 'users',
          referencedColumnNames: ['id'],
          onDelete: 'RESTRICT',
        }),
      );
      await q.createIndex(
        'announcements',
        new TableIndex({
          name: 'idx_announcements_published',
          columnNames: ['publishedAt'],
        }),
      );
    }
  }
  async down(q: QueryRunner) {
    if (await q.hasTable('announcements'))
      await q.dropTable('announcements', true);
    if (await q.hasTable('user_notifications'))
      await q.dropTable('user_notifications', true);
  }
}
