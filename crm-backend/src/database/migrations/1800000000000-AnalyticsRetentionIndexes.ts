import { MigrationInterface, QueryRunner } from 'typeorm';

/** Keeps retention jobs index-backed as analytics tables grow. */
export class AnalyticsRetentionIndexes1800000000000 implements MigrationInterface {
  name = 'AnalyticsRetentionIndexes1800000000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE INDEX IF NOT EXISTS "idx_abandoned_updated" ON "abandoned_carts" ("updatedAt")`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP INDEX IF EXISTS "idx_abandoned_updated"`);
  }
}
