import { MigrationInterface, QueryRunner } from 'typeorm';
export class IntentOffers1870000000000 implements MigrationInterface {
  name = 'IntentOffers1870000000000';
  async up(q: QueryRunner) {
    await q.query(
      `CREATE TABLE IF NOT EXISTS "intent_offers" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "userId" uuid NOT NULL, "executionId" uuid NOT NULL, "customerId" uuid NULL, "code" varchar(64) NOT NULL, "discountPercent" numeric(10,2) NOT NULL, "expiresAt" TIMESTAMPTZ NOT NULL, "status" varchar(20) NOT NULL DEFAULT 'pending', "metadata" jsonb NOT NULL DEFAULT '{}'::jsonb, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "PK_intent_offers" PRIMARY KEY ("id"), CONSTRAINT "UQ_intent_offers_code" UNIQUE ("code"), CONSTRAINT "UQ_intent_offers_execution" UNIQUE ("userId", "executionId"))`,
    );
  }
  async down(q: QueryRunner) {
    await q.query(`DROP TABLE IF EXISTS "intent_offers"`);
  }
}
