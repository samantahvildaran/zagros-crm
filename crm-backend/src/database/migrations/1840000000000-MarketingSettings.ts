import { MigrationInterface, QueryRunner } from 'typeorm';
export class MarketingSettings1840000000000 implements MigrationInterface {
  name = 'MarketingSettings1840000000000';
  async up(q: QueryRunner) {
    await q.query(
      `CREATE TABLE IF NOT EXISTS "marketing_settings" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "userId" uuid NOT NULL, "key" varchar(80) NOT NULL, "value" jsonb NOT NULL DEFAULT '{}'::jsonb, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "PK_marketing_settings" PRIMARY KEY ("id"), CONSTRAINT "UQ_marketing_settings_user_key" UNIQUE ("userId", "key"))`,
    );
  }
  async down(q: QueryRunner) {
    await q.query(`DROP TABLE IF EXISTS "marketing_settings"`);
  }
}
