import { MigrationInterface, QueryRunner } from 'typeorm';

export class ReferralAttribution1910000000000 implements MigrationInterface {
  name = 'ReferralAttribution1910000000000';
  async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      'ALTER TABLE "users" ADD COLUMN IF NOT EXISTS "referredByUserId" uuid NULL',
    );
    await queryRunner.query(
      'CREATE INDEX IF NOT EXISTS "idx_users_referred_by" ON "users" ("referredByUserId")',
    );
  }
  async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query('DROP INDEX IF EXISTS "idx_users_referred_by"');
    await queryRunner.query(
      'ALTER TABLE "users" DROP COLUMN IF EXISTS "referredByUserId"',
    );
  }
}
