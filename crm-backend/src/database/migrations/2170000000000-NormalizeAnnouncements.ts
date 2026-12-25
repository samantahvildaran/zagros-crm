import { MigrationInterface, QueryRunner } from 'typeorm';
export class NormalizeAnnouncements2170000000000 implements MigrationInterface {
  name = 'NormalizeAnnouncements2170000000000';
  async up(q: QueryRunner) {
    await q.query(
      `CREATE TABLE IF NOT EXISTS "announcement_audiences" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "announcementId" uuid NOT NULL, "userId" uuid NOT NULL, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "PK_announcement_audiences" PRIMARY KEY ("id"), CONSTRAINT "UQ_announcement_audience" UNIQUE ("announcementId", "userId"))`,
    );
    await q.query(
      `CREATE INDEX IF NOT EXISTS "idx_announcement_audience_user" ON "announcement_audiences" ("userId")`,
    );
    await q.query(
      `CREATE TABLE IF NOT EXISTS "announcement_read_receipts" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "announcementId" uuid NOT NULL, "userId" uuid NOT NULL, "readAt" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "PK_announcement_read_receipts" PRIMARY KEY ("id"), CONSTRAINT "UQ_announcement_receipt" UNIQUE ("announcementId", "userId"))`,
    );
    await q.query(
      `CREATE TABLE IF NOT EXISTS "announcement_attachments" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "announcementId" uuid NOT NULL, "originalName" varchar(255) NOT NULL, "storageName" varchar(255) NOT NULL, "mimeType" varchar(100) NOT NULL, "size" integer NOT NULL, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "PK_announcement_attachments" PRIMARY KEY ("id"))`,
    );
    await q.query(
      `CREATE INDEX IF NOT EXISTS "idx_announcement_attachment_parent" ON "announcement_attachments" ("announcementId")`,
    );
  }
  async down(q: QueryRunner) {
    for (const table of [
      'announcement_attachments',
      'announcement_read_receipts',
      'announcement_audiences',
    ])
      await q.query(`DROP TABLE IF EXISTS "${table}"`);
  }
}
