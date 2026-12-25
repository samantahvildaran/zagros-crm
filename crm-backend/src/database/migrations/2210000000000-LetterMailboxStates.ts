import { MigrationInterface, QueryRunner } from 'typeorm';
export class LetterMailboxStates2210000000000 implements MigrationInterface {
  name = 'LetterMailboxStates2210000000000';
  async up(q: QueryRunner) {
    await q.query(
      `ALTER TABLE "letters" ADD COLUMN IF NOT EXISTS "starredBy" jsonb NOT NULL DEFAULT '[]'`,
    );
    await q.query(
      `ALTER TABLE "letters" ADD COLUMN IF NOT EXISTS "deletedBy" jsonb NOT NULL DEFAULT '[]'`,
    );
    await q.query(
      `ALTER TABLE "letters" ADD COLUMN IF NOT EXISTS "scheduledAt" TIMESTAMP`,
    );
  }
  async down(q: QueryRunner) {
    await q.query(`ALTER TABLE "letters" DROP COLUMN IF EXISTS "scheduledAt"`);
    await q.query(`ALTER TABLE "letters" DROP COLUMN IF EXISTS "deletedBy"`);
    await q.query(`ALTER TABLE "letters" DROP COLUMN IF EXISTS "starredBy"`);
  }
}
