import {
  MigrationInterface,
  QueryRunner,
  Table,
  TableForeignKey,
  TableIndex,
} from 'typeorm';

export class CreateMessengerSettings1950000000000 implements MigrationInterface {
  name = 'CreateMessengerSettings1950000000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    const exists = await queryRunner.hasTable('messenger_settings');

    if (!exists) {
      await queryRunner.createTable(
        new Table({
          name: 'messenger_settings',
          columns: [
            {
              name: 'id',
              type: 'uuid',
              isPrimary: true,
              isGenerated: true,
              generationStrategy: 'uuid',
            },
            {
              name: 'userId',
              type: 'uuid',
              isNullable: false,
            },
            {
              name: 'platform',
              type: 'varchar',
              length: '20',
              isNullable: false,
            },
            {
              name: 'enabled',
              type: 'boolean',
              isNullable: false,
              default: false,
            },
            {
              name: 'botUsername',
              type: 'varchar',
              length: '120',
              isNullable: true,
            },
            {
              name: 'botTokenEncrypted',
              type: 'text',
              isNullable: true,
            },
            {
              name: 'tokenLast4',
              type: 'varchar',
              length: '12',
              isNullable: true,
            },
            {
              name: 'lastTestOk',
              type: 'boolean',
              isNullable: true,
            },
            {
              name: 'lastTestAt',
              type: 'timestamp with time zone',
              isNullable: true,
            },
            {
              name: 'lastError',
              type: 'text',
              isNullable: true,
            },
            {
              name: 'createdAt',
              type: 'timestamp',
              default: 'now()',
            },
            {
              name: 'updatedAt',
              type: 'timestamp',
              default: 'now()',
            },
          ],
        }),
        true,
      );
    }

    const table = await queryRunner.getTable('messenger_settings');

    if (
      table &&
      !table.indices.some(
        (index) => index.name === 'uq_messenger_settings_user_platform',
      )
    ) {
      await queryRunner.createIndex(
        'messenger_settings',
        new TableIndex({
          name: 'uq_messenger_settings_user_platform',
          columnNames: ['userId', 'platform'],
          isUnique: true,
        }),
      );
    }

    const refreshed = await queryRunner.getTable('messenger_settings');

    if (
      refreshed &&
      !refreshed.foreignKeys.some(
        (key) =>
          key.columnNames.length === 1 && key.columnNames[0] === 'userId',
      )
    ) {
      await queryRunner.createForeignKey(
        'messenger_settings',
        new TableForeignKey({
          columnNames: ['userId'],
          referencedTableName: 'users',
          referencedColumnNames: ['id'],
          onDelete: 'CASCADE',
        }),
      );
    }
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    if (await queryRunner.hasTable('messenger_settings')) {
      await queryRunner.dropTable('messenger_settings', true);
    }
  }
}
