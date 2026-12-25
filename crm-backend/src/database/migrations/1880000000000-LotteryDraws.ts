import { MigrationInterface, QueryRunner } from 'typeorm';
export class LotteryDraws1880000000000 implements MigrationInterface {
  name = 'LotteryDraws1880000000000';
  async up(q: QueryRunner) {
    await q.query(
      `CREATE TABLE IF NOT EXISTS "lottery_draws" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "userId" uuid NOT NULL, "participants" jsonb NOT NULL, "winners" jsonb NOT NULL, "auditHash" varchar(128) NOT NULL, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "PK_lottery_draws" PRIMARY KEY ("id"))`,
    );
    await q.query(
      `CREATE INDEX IF NOT EXISTS "idx_lottery_draws_user_created" ON "lottery_draws" ("userId","createdAt")`,
    );
  }
  async down(q: QueryRunner) {
    await q.query(`DROP TABLE IF EXISTS "lottery_draws"`);
  }
}
