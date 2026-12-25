import { MigrationInterface, QueryRunner } from 'typeorm';

export class IntentRules1830000000000 implements MigrationInterface {
  name = 'IntentRules1830000000000';
  async up(queryRunner: QueryRunner) {
    await queryRunner.query(
      `CREATE TABLE IF NOT EXISTS "intent_rules" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "userId" uuid NOT NULL, "name" varchar(180) NOT NULL, "status" varchar(20) NOT NULL DEFAULT 'active', "signals" jsonb NOT NULL DEFAULT '{}'::jsonb, "configuration" jsonb NOT NULL DEFAULT '{}'::jsonb, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "PK_intent_rules" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE INDEX IF NOT EXISTS "idx_intent_rules_user_status" ON "intent_rules" ("userId", "status")`,
    );
  }
  async down(queryRunner: QueryRunner) {
    await queryRunner.query('DROP TABLE IF EXISTS "intent_rules"');
  }
}
