import { MigrationInterface, QueryRunner } from 'typeorm';
export class AiLeadEvents2160000000000 implements MigrationInterface {
  name = 'AiLeadEvents2160000000000';
  async up(q: QueryRunner) {
    await q.query(
      `CREATE TABLE IF NOT EXISTS "ai_lead_events" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "userId" uuid NOT NULL, "customerId" uuid NOT NULL, "event" varchar(20) NOT NULL, "leadId" uuid, "metadata" jsonb NOT NULL DEFAULT '{}', "createdAt" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "PK_ai_lead_events" PRIMARY KEY ("id"))`,
    );
    await q.query(
      `CREATE INDEX IF NOT EXISTS "idx_ai_lead_events_user_customer" ON "ai_lead_events" ("userId", "customerId", "createdAt")`,
    );
  }
  async down(q: QueryRunner) {
    await q.query(`DROP TABLE IF EXISTS "ai_lead_events"`);
  }
}
