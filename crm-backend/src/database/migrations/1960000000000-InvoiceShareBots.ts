import {
  MigrationInterface,
  QueryRunner,
  Table,
  TableColumn,
  TableIndex,
} from 'typeorm';

export class InvoiceShareBots1960000000000 implements MigrationInterface {
  name = 'InvoiceShareBots1960000000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    const settingsTable = await queryRunner.getTable('messenger_settings');

    if (settingsTable && !settingsTable.findColumnByName('webhookKey')) {
      await queryRunner.addColumn(
        'messenger_settings',
        new TableColumn({
          name: 'webhookKey',
          type: 'varchar',
          length: '64',
          isNullable: true,
        }),
      );
    }

    const refreshedSettings = await queryRunner.getTable('messenger_settings');

    if (
      refreshedSettings &&
      !refreshedSettings.indices.some(
        (index) => index.name === 'uq_messenger_settings_webhook_key',
      )
    ) {
      await queryRunner.createIndex(
        'messenger_settings',
        new TableIndex({
          name: 'uq_messenger_settings_webhook_key',
          columnNames: ['webhookKey'],
          isUnique: true,
        }),
      );
    }

    if (!(await queryRunner.hasTable('invoice_share_tokens'))) {
      await queryRunner.createTable(
        new Table({
          name: 'invoice_share_tokens',
          columns: [
            {
              name: 'id',
              type: 'uuid',
              isPrimary: true,
              isGenerated: true,
              generationStrategy: 'uuid',
            },
            {
              name: 'ownerId',
              type: 'varchar',
              length: '64',
            },
            {
              name: 'quoteId',
              type: 'integer',
            },
            {
              name: 'platform',
              type: 'varchar',
              length: '20',
            },
            {
              name: 'tokenHash',
              type: 'char',
              length: '64',
            },
            {
              name: 'jpgPath',
              type: 'text',
            },
            {
              name: 'pdfPath',
              type: 'text',
            },
            {
              name: 'expiresAt',
              type: 'timestamp with time zone',
            },
            {
              name: 'processingAt',
              type: 'timestamp with time zone',
              isNullable: true,
            },
            {
              name: 'usedAt',
              type: 'timestamp with time zone',
              isNullable: true,
            },
            {
              name: 'chatId',
              type: 'varchar',
              length: '128',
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
          ],
        }),
        true,
      );
    }

    const shareTable = await queryRunner.getTable('invoice_share_tokens');

    if (
      shareTable &&
      !shareTable.indices.some(
        (index) => index.name === 'uq_invoice_share_token_hash',
      )
    ) {
      await queryRunner.createIndex(
        'invoice_share_tokens',
        new TableIndex({
          name: 'uq_invoice_share_token_hash',
          columnNames: ['tokenHash'],
          isUnique: true,
        }),
      );
    }

    if (
      shareTable &&
      !shareTable.indices.some(
        (index) => index.name === 'idx_invoice_share_owner_quote',
      )
    ) {
      await queryRunner.createIndex(
        'invoice_share_tokens',
        new TableIndex({
          name: 'idx_invoice_share_owner_quote',
          columnNames: ['ownerId', 'quoteId', 'platform'],
        }),
      );
    }

    if (
      shareTable &&
      !shareTable.indices.some(
        (index) => index.name === 'idx_invoice_share_expires_at',
      )
    ) {
      await queryRunner.createIndex(
        'invoice_share_tokens',
        new TableIndex({
          name: 'idx_invoice_share_expires_at',
          columnNames: ['expiresAt'],
        }),
      );
    }
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    if (await queryRunner.hasTable('invoice_share_tokens')) {
      await queryRunner.dropTable('invoice_share_tokens', true);
    }

    const settingsTable = await queryRunner.getTable('messenger_settings');

    if (settingsTable) {
      const index = settingsTable.indices.find(
        (item) => item.name === 'uq_messenger_settings_webhook_key',
      );

      if (index) {
        await queryRunner.dropIndex('messenger_settings', index);
      }

      if (settingsTable.findColumnByName('webhookKey')) {
        await queryRunner.dropColumn('messenger_settings', 'webhookKey');
      }
    }
  }
}
