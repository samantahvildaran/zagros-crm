import { MigrationInterface, QueryRunner } from 'typeorm';

export class MessagingFoundation1820000000000 implements MigrationInterface {
  name = 'MessagingFoundation1820000000000';

  async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE IF NOT EXISTS "message_campaigns" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "userId" uuid NOT NULL, "title" varchar(180) NOT NULL, "body" text NOT NULL, "status" varchar(20) NOT NULL DEFAULT 'draft', "audienceFilter" jsonb NOT NULL DEFAULT '{}'::jsonb, "scheduledAt" TIMESTAMP NULL, "recipientCount" integer NOT NULL DEFAULT 0, "costPreview" numeric(18,2) NOT NULL DEFAULT 0, "idempotencyKey" varchar(80) NOT NULL, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "PK_message_campaigns" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX IF NOT EXISTS "uq_message_campaigns_user_key" ON "message_campaigns" ("userId", "idempotencyKey")`,
    );
    await queryRunner.query(
      `CREATE INDEX IF NOT EXISTS "idx_message_campaigns_user_status" ON "message_campaigns" ("userId", "status")`,
    );
    await queryRunner.query(
      `CREATE TABLE IF NOT EXISTS "message_recipients" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "userId" uuid NOT NULL, "campaignId" uuid NOT NULL, "customerExternalId" varchar(64) NULL, "mobile" varchar(20) NOT NULL, "status" varchar(20) NOT NULL DEFAULT 'pending', "lastError" text NULL, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "PK_message_recipients" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE INDEX IF NOT EXISTS "idx_message_recipients_user_campaign" ON "message_recipients" ("userId", "campaignId")`,
    );
    await queryRunner.query(
      `CREATE INDEX IF NOT EXISTS "idx_message_recipients_user_mobile" ON "message_recipients" ("userId", "mobile")`,
    );
    await queryRunner.query(
      `CREATE TABLE IF NOT EXISTS "message_delivery_attempts" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "recipientId" uuid NOT NULL, "attemptNumber" integer NOT NULL, "status" varchar(20) NOT NULL, "providerResponse" jsonb NULL, "attemptedAt" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "PK_message_delivery_attempts" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `ALTER TABLE "message_delivery_attempts" ADD COLUMN IF NOT EXISTS "providerMessageId" varchar(120) NULL`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX IF NOT EXISTS "uq_delivery_attempt_recipient_number" ON "message_delivery_attempts" ("recipientId", "attemptNumber")`,
    );
    await queryRunner.query(
      `CREATE TABLE IF NOT EXISTS "sms_opt_outs" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "userId" uuid NOT NULL, "mobile" varchar(20) NOT NULL, "reason" varchar(30) NOT NULL DEFAULT 'customer_request', "createdAt" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "PK_sms_opt_outs" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX IF NOT EXISTS "uq_sms_opt_out_user_mobile" ON "sms_opt_outs" ("userId", "mobile")`,
    );
  }

  async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query('DROP TABLE IF EXISTS "message_delivery_attempts"');
    await queryRunner.query('DROP TABLE IF EXISTS "message_recipients"');
    await queryRunner.query('DROP TABLE IF EXISTS "sms_opt_outs"');
    await queryRunner.query('DROP TABLE IF EXISTS "message_campaigns"');
  }
}
