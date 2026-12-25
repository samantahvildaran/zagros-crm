import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddTransactionCodes1750000000000 implements MigrationInterface {
  name = 'AddTransactionCodes1750000000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE "wallet_transactions"
      ADD COLUMN IF NOT EXISTS "transactionId" varchar(64)
    `);
    await queryRunner.query(`
      ALTER TABLE "wallet_transactions"
      ADD COLUMN IF NOT EXISTS "trackingCode" varchar(32)
    `);
    await queryRunner.query(`
      ALTER TABLE "wallet_transactions"
      ADD COLUMN IF NOT EXISTS "bank" varchar(64)
    `);

    await queryRunner.query(`
      UPDATE wallet_transactions
      SET "transactionId" = CONCAT('TXN-', UPPER(TO_HEX(EXTRACT(EPOCH FROM "createdAt")::BIGINT)), '-', UPPER(SUBSTRING(MD5(RANDOM()::TEXT), 1, 5))),
          "trackingCode" = LPAD(FLOOR(RANDOM() * 90000000000 + 10000000000)::TEXT, 11, '0')
      WHERE "transactionId" IS NULL
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "wallet_transactions" DROP COLUMN IF EXISTS "bank"`,
    );
    await queryRunner.query(
      `ALTER TABLE "wallet_transactions" DROP COLUMN IF EXISTS "trackingCode"`,
    );
    await queryRunner.query(
      `ALTER TABLE "wallet_transactions" DROP COLUMN IF EXISTS "transactionId"`,
    );
  }
}
