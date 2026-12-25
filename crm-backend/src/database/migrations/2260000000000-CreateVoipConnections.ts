import {
  MigrationInterface,
  QueryRunner,
  Table,
  TableForeignKey,
  TableIndex,
  TableUnique,
} from 'typeorm';

export class CreateVoipConnections2260000000000 implements MigrationInterface {
  name = 'CreateVoipConnections2260000000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.createTable(
      new Table({
        name: 'voip_connections',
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
            name: 'name',
            type: 'varchar',
            length: '100',
            isNullable: false,
          },
          {
            name: 'type',
            type: 'varchar',
            length: '40',
            default: "'local_asterisk'",
          },
          {
            name: 'enabled',
            type: 'boolean',
            default: true,
          },
          {
            name: 'host',
            type: 'varchar',
            length: '255',
            isNullable: false,
          },
          {
            name: 'port',
            type: 'integer',
            isNullable: true,
          },
          {
            name: 'username',
            type: 'varchar',
            length: '255',
            isNullable: false,
          },
          {
            name: 'encryptedSecret',
            type: 'text',
            isNullable: false,
          },
          {
            name: 'timeoutMs',
            type: 'integer',
            default: 5000,
          },
          {
            name: 'incomingEnabled',
            type: 'boolean',
            default: true,
          },
          {
            name: 'outgoingEnabled',
            type: 'boolean',
            default: true,
          },
          {
            name: 'popupEnabled',
            type: 'boolean',
            default: true,
          },
          {
            name: 'callHistoryEnabled',
            type: 'boolean',
            default: true,
          },
          {
            name: 'autoLookupCustomer',
            type: 'boolean',
            default: true,
          },
          {
            name: 'allowCreateUnknownCustomer',
            type: 'boolean',
            default: true,
          },
          {
            name: 'extensions',
            type: 'jsonb',
            default: "'[]'::jsonb",
          },
          {
            name: 'lastConnectionStatus',
            type: 'varchar',
            length: '30',
            default: "'not_tested'",
          },
          {
            name: 'lastConnectedAt',
            type: 'timestamp',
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
            default: 'CURRENT_TIMESTAMP',
          },
          {
            name: 'updatedAt',
            type: 'timestamp',
            default: 'CURRENT_TIMESTAMP',
          },
        ],
      }),
      true,
    );

    await queryRunner.createIndex(
      'voip_connections',
      new TableIndex({
        name: 'IDX_voip_connections_userId',
        columnNames: ['userId'],
      }),
    );

    await queryRunner.createUniqueConstraint(
      'voip_connections',
      new TableUnique({
        name: 'UQ_voip_connections_userId_name',
        columnNames: ['userId', 'name'],
      }),
    );

    await queryRunner.createForeignKey(
      'voip_connections',
      new TableForeignKey({
        name: 'FK_voip_connections_user',
        columnNames: ['userId'],
        referencedTableName: 'users',
        referencedColumnNames: ['id'],
        onDelete: 'CASCADE',
      }),
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.dropTable('voip_connections', true);
  }
}
