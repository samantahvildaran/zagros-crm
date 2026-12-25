import { MigrationInterface, QueryRunner } from 'typeorm';
export class AiSuggestionTraceability2150000000000 implements MigrationInterface {
  name = 'AiSuggestionTraceability2150000000000';
  async up(q: QueryRunner) {
    await q.query(
      `ALTER TABLE "ai_daily_suggestions" ADD COLUMN IF NOT EXISTS "promptVersion" varchar(40) NOT NULL DEFAULT 'daily-sales-v1'`,
    );
    await q.query(
      `ALTER TABLE "ai_daily_suggestions" ADD COLUMN IF NOT EXISTS "model" varchar(80)`,
    );
    await q.query(
      `ALTER TABLE "ai_daily_suggestions" ADD COLUMN IF NOT EXISTS "inputHash" varchar(64)`,
    );
    await q.query(
      `ALTER TABLE "ai_daily_suggestions" ADD COLUMN IF NOT EXISTS "confidence" decimal(5,2)`,
    );
    await q.query(
      `ALTER TABLE "ai_daily_suggestions" ADD COLUMN IF NOT EXISTS "sourceSummary" jsonb NOT NULL DEFAULT '{}'`,
    );
  }
  async down(q: QueryRunner) {
    for (const column of [
      'sourceSummary',
      'confidence',
      'inputHash',
      'model',
      'promptVersion',
    ])
      await q.query(
        `ALTER TABLE "ai_daily_suggestions" DROP COLUMN IF EXISTS "${column}"`,
      );
  }
}
