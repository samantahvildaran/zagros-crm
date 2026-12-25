import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddUserJobTitle2270000000000 implements MigrationInterface {
  name = 'AddUserJobTitle2270000000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "users"
       ADD COLUMN IF NOT EXISTS "jobTitle" character varying(100)`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "users"
       DROP COLUMN IF EXISTS "jobTitle"`,
    );
  }
}
