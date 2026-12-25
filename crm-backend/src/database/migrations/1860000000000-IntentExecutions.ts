import { MigrationInterface, QueryRunner } from 'typeorm';
export class IntentExecutions1860000000000 implements MigrationInterface {
  name = 'IntentExecutions1860000000000';
  async up(q: QueryRunner) {
    await q.query(
      `CREATE TABLE IF NOT EXISTS "intent_executions" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "userId" uuid NOT NULL, "ruleId" uuid NOT NULL, "customerId" uuid NULL, "signal" varchar(40) NOT NULL, "status" varchar(20) NOT NULL DEFAULT 'eligible', "snapshot" jsonb NOT NULL DEFAULT '{}'::jsonb, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "PK_intent_executions" PRIMARY KEY ("id"))`,
    );
    await q.query(
      `CREATE INDEX IF NOT EXISTS "idx_intent_executions_rule_created" ON "intent_executions" ("userId", "ruleId", "createdAt")`,
    );
  }
  async down(q: QueryRunner) {
    await q.query(`DROP TABLE IF EXISTS "intent_executions"`);
  }
}
