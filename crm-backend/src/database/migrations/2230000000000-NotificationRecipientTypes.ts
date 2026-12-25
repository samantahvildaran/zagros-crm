import { MigrationInterface, QueryRunner } from 'typeorm';

export class NotificationRecipientTypes2230000000000 implements MigrationInterface {
  name = 'NotificationRecipientTypes2230000000000';

  async up(q: QueryRunner) {
    await q.query(`
      ALTER TABLE "user_notifications"
      ADD COLUMN IF NOT EXISTS "recipientType"
      character varying(10) NOT NULL DEFAULT 'user'
    `);

    await q.query(`
      UPDATE "user_notifications"
      SET "recipientType" = 'user'
      WHERE "recipientType" IS NULL
    `);

    await q.query(`
      CREATE INDEX IF NOT EXISTS "idx_notifications_recipient_read"
      ON "user_notifications"
      ("recipientType", "userId", "readAt", "createdAt")
    `);
  }

  async down(q: QueryRunner) {
    await q.query(`
      DROP INDEX IF EXISTS "idx_notifications_recipient_read"
    `);

    await q.query(`
      ALTER TABLE "user_notifications"
      DROP COLUMN IF EXISTS "recipientType"
    `);
  }
}
