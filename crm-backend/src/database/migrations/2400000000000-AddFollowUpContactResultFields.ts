import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddFollowUpContactResultFields2400000000000 implements MigrationInterface {
  name = 'AddFollowUpContactResultFields2400000000000';
  async up(q: QueryRunner) {
    await q.query(
      `ALTER TABLE "sales_follow_ups" ADD COLUMN IF NOT EXISTS "customerHistoryDefinitionId" uuid`,
    );
    await q.query(
      `ALTER TABLE "sales_follow_ups" ADD COLUMN IF NOT EXISTS "estimatedCredit" smallint`,
    );
    await q.query(
      `CREATE INDEX IF NOT EXISTS "idx_sales_follow_ups_history" ON "sales_follow_ups" ("customerHistoryDefinitionId")`,
    );
  }
  async down(q: QueryRunner) {
    await q.query(`DROP INDEX IF EXISTS "idx_sales_follow_ups_history"`);
    await q.query(
      `ALTER TABLE "sales_follow_ups" DROP COLUMN IF EXISTS "customerHistoryDefinitionId"`,
    );
    await q.query(
      `ALTER TABLE "sales_follow_ups" DROP COLUMN IF EXISTS "estimatedCredit"`,
    );
  }
}
