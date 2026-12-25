import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateAiDailySuggestions1753000000000 implements MigrationInterface {
  name = 'CreateAiDailySuggestions1753000000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "ai_daily_suggestions" (
        "id" uuid NOT NULL DEFAULT uuid_generate_v4(),
        "userId" uuid NOT NULL,
        "suggestionDate" date NOT NULL,
        "payload" jsonb NOT NULL,
        "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
        "updatedAt" TIMESTAMP NOT NULL DEFAULT now(),
        CONSTRAINT "PK_ai_daily_suggestions" PRIMARY KEY ("id"),
        CONSTRAINT "UQ_ai_daily_suggestions_user_date"
          UNIQUE ("userId", "suggestionDate")
      )
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query('DROP TABLE IF EXISTS "ai_daily_suggestions"');
  }
}
