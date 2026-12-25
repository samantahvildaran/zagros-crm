import { MigrationInterface, QueryRunner } from 'typeorm';
export class NotificationMetadata2190000000000 implements MigrationInterface {
  name = 'NotificationMetadata2190000000000';
  async up(q: QueryRunner) {
    await q.query(
      `ALTER TABLE "user_notifications" ADD COLUMN IF NOT EXISTS "actorId" uuid`,
    );
    await q.query(
      `ALTER TABLE "user_notifications" ADD COLUMN IF NOT EXISTS "metadata" jsonb NOT NULL DEFAULT '{}'`,
    );
  }
  async down(q: QueryRunner) {
    await q.query(
      `ALTER TABLE "user_notifications" DROP COLUMN IF EXISTS "metadata"`,
    );
    await q.query(
      `ALTER TABLE "user_notifications" DROP COLUMN IF EXISTS "actorId"`,
    );
  }
}
