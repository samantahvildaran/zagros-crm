import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddUserAllowedMenus2320000000000 implements MigrationInterface {
  name = 'AddUserAllowedMenus2320000000000';

  async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "users" ADD COLUMN IF NOT EXISTS "allowedMenus" jsonb`,
    );
  }

  async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "users" DROP COLUMN IF EXISTS "allowedMenus"`,
    );
  }
}
