import { MigrationInterface, QueryRunner } from 'typeorm';
export class NotificationIdempotency2140000000000 implements MigrationInterface {
  name = 'NotificationIdempotency2140000000000';
  async up(q: QueryRunner) {
    await q.query(
      `ALTER TABLE "user_notifications" ADD COLUMN IF NOT EXISTS "idempotencyKey" varchar(160)`,
    );
    await q.query(
      `CREATE UNIQUE INDEX IF NOT EXISTS "idx_notification_idempotency" ON "user_notifications" ("idempotencyKey") WHERE "idempotencyKey" IS NOT NULL`,
    );
  }
  async down(q: QueryRunner) {
    await q.query(`DROP INDEX IF EXISTS "idx_notification_idempotency"`);
    await q.query(
      `ALTER TABLE "user_notifications" DROP COLUMN IF EXISTS "idempotencyKey"`,
    );
  }
}
