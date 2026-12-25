import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddSalesFollowUpResult2430000000000 implements MigrationInterface {
  name = 'AddSalesFollowUpResult2430000000000';

  async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "sales_follow_ups" ADD COLUMN IF NOT EXISTS "resultType" varchar(50), ADD COLUMN IF NOT EXISTS "resultNote" text, ADD COLUMN IF NOT EXISTS "resultRegisteredAt" timestamp`,
    );
  }

  async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "sales_follow_ups" DROP COLUMN IF EXISTS "resultRegisteredAt", DROP COLUMN IF EXISTS "resultNote", DROP COLUMN IF EXISTS "resultType"`,
    );
  }
}
