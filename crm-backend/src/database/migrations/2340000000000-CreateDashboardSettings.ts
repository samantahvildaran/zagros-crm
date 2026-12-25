import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateDashboardSettings2340000000000 implements MigrationInterface {
  name = 'CreateDashboardSettings2340000000000';
  async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE IF NOT EXISTS "dashboard_settings" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "singletonKey" varchar(40) NOT NULL DEFAULT 'default', "quickActions" jsonb NOT NULL DEFAULT '[]'::jsonb, "updatedAt" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "PK_dashboard_settings" PRIMARY KEY ("id"), CONSTRAINT "UQ_dashboard_settings_singleton" UNIQUE ("singletonKey"))`,
    );
  }
  async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query('DROP TABLE IF EXISTS "dashboard_settings"');
  }
}
