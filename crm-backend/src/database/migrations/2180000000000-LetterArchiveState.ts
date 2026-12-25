import { MigrationInterface, QueryRunner } from 'typeorm';
export class LetterArchiveState2180000000000 implements MigrationInterface {
  name = 'LetterArchiveState2180000000000';
  async up(q: QueryRunner) {
    await q.query(
      `ALTER TABLE "letters" ADD COLUMN IF NOT EXISTS "archivedBy" jsonb NOT NULL DEFAULT '[]'`,
    );
  }
  async down(q: QueryRunner) {
    await q.query(`ALTER TABLE "letters" DROP COLUMN IF EXISTS "archivedBy"`);
  }
}
