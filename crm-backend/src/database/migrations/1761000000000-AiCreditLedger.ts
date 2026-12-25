import { MigrationInterface, QueryRunner } from 'typeorm';

export class AiCreditLedger1761000000000 implements MigrationInterface {
  name = 'AiCreditLedger1761000000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      DO $$ BEGIN
        CREATE TYPE "ai_credit_transactions_type_enum" AS ENUM('charge', 'usage', 'adjustment', 'refund');
      EXCEPTION WHEN duplicate_object THEN null;
      END $$;
    `);
    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "ai_credit_transactions" (
        "id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        "userId" uuid NOT NULL,
        "type" "ai_credit_transactions_type_enum" NOT NULL,
        "amount" numeric(15,2) NOT NULL,
        "balanceAfter" numeric(15,2) NOT NULL,
        "usdAmount" numeric(18,8) NOT NULL DEFAULT 0,
        "usdRate" integer NOT NULL DEFAULT 0,
        "promptTokens" integer NOT NULL DEFAULT 0,
        "completionTokens" integer NOT NULL DEFAULT 0,
        "model" varchar(64),
        "referenceId" varchar(64),
        "description" text,
        "createdAt" timestamptz NOT NULL DEFAULT now()
      )
    `);
    await queryRunner.query(
      `CREATE INDEX IF NOT EXISTS "idx_ai_credit_tx_user" ON "ai_credit_transactions" ("userId")`,
    );
    await queryRunner.query(
      `CREATE INDEX IF NOT EXISTS "idx_ai_credit_tx_created" ON "ai_credit_transactions" ("createdAt")`,
    );
    await queryRunner.query(
      `CREATE INDEX IF NOT EXISTS "idx_ai_credit_tx_ref" ON "ai_credit_transactions" ("referenceId")`,
    );
    await queryRunner.query(
      `ALTER TABLE "ai_messages" ADD COLUMN IF NOT EXISTS "costToman" numeric(15,2) NOT NULL DEFAULT 0`,
    );
    await queryRunner.query(
      `ALTER TABLE "ai_messages" ADD COLUMN IF NOT EXISTS "usdRate" integer NOT NULL DEFAULT 0`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "ai_messages" DROP COLUMN IF EXISTS "usdRate"`,
    );
    await queryRunner.query(
      `ALTER TABLE "ai_messages" DROP COLUMN IF EXISTS "costToman"`,
    );
    await queryRunner.query(`DROP TABLE IF EXISTS "ai_credit_transactions"`);
    await queryRunner.query(
      `DROP TYPE IF EXISTS "ai_credit_transactions_type_enum"`,
    );
  }
}
