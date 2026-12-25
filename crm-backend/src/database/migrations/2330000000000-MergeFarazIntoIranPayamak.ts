import { MigrationInterface, QueryRunner } from 'typeorm';

export class MergeFarazIntoIranPayamak2330000000000 implements MigrationInterface {
  name = 'MergeFarazIntoIranPayamak2330000000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      UPDATE "sms_settings"
      SET
        "provider" = 'iran_payamak',
        "baseUrl" = CASE
          WHEN "baseUrl" IS NULL OR "baseUrl" LIKE '%ippanel.com%'
            THEN 'https://api.iranpayamak.com/ws/v1'
          ELSE "baseUrl"
        END,
        "lastConnectionStatus" = 'not_tested',
        "lastConnectedAt" = NULL,
        "lastError" = NULL
      WHERE "provider" = 'faraz_sms'
    `);

    await queryRunner.query(`
      ALTER TABLE "sms_settings"
      ALTER COLUMN "provider" SET DEFAULT 'iran_payamak'
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE "sms_settings"
      ALTER COLUMN "provider" SET DEFAULT 'faraz_sms'
    `);
  }
}
