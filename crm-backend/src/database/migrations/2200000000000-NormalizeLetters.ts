import { MigrationInterface, QueryRunner } from 'typeorm';
export class NormalizeLetters2200000000000 implements MigrationInterface {
  name = 'NormalizeLetters2200000000000';
  async up(q: QueryRunner) {
    await q.query(
      `CREATE TABLE IF NOT EXISTS "letter_recipients" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "letterId" uuid NOT NULL, "userId" uuid NOT NULL, "readAt" TIMESTAMP, "archivedAt" TIMESTAMP, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "PK_letter_recipients" PRIMARY KEY ("id"), CONSTRAINT "UQ_letter_recipient" UNIQUE ("letterId", "userId"))`,
    );
    await q.query(
      `CREATE INDEX IF NOT EXISTS "idx_letter_recipient_user" ON "letter_recipients" ("userId", "readAt", "archivedAt")`,
    );
    await q.query(
      `CREATE TABLE IF NOT EXISTS "letter_attachments" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "letterId" uuid NOT NULL, "originalName" varchar(255) NOT NULL, "storagePath" varchar(255) NOT NULL, "mimeType" varchar(100) NOT NULL, "size" integer NOT NULL, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "PK_letter_attachments" PRIMARY KEY ("id"))`,
    );
    await q.query(
      `CREATE INDEX IF NOT EXISTS "idx_letter_attachment_parent" ON "letter_attachments" ("letterId")`,
    );
    await q.query(
      `CREATE TABLE IF NOT EXISTS "letter_referrals" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "letterId" uuid NOT NULL, "fromUserId" uuid NOT NULL, "toUserIds" jsonb NOT NULL DEFAULT '[]', "note" text NOT NULL DEFAULT '', "createdAt" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "PK_letter_referrals" PRIMARY KEY ("id"))`,
    );
    await q.query(
      `CREATE INDEX IF NOT EXISTS "idx_letter_referral_parent" ON "letter_referrals" ("letterId")`,
    );
  }
  async down(q: QueryRunner) {
    for (const table of [
      'letter_referrals',
      'letter_attachments',
      'letter_recipients',
    ])
      await q.query(`DROP TABLE IF EXISTS "${table}"`);
  }
}
