import { MigrationInterface, QueryRunner } from 'typeorm';

export class SalesTeamsAndUserMembership2510000000000 implements MigrationInterface {
  name = 'SalesTeamsAndUserMembership2510000000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "sales_teams" (
        "id" SERIAL NOT NULL,
        "name" varchar(150) NOT NULL,
        "managerId" uuid,
        "active" boolean NOT NULL DEFAULT true,
        "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
        "updatedAt" TIMESTAMP NOT NULL DEFAULT now(),
        CONSTRAINT "PK_sales_teams" PRIMARY KEY ("id"),
        CONSTRAINT "UQ_sales_teams_name" UNIQUE ("name")
      )
    `);

    await queryRunner.query(`
      ALTER TABLE "users"
      ADD COLUMN IF NOT EXISTS "teamId" integer
    `);

    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "IDX_users_team_id"
      ON "users" ("teamId")
    `);

    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "IDX_sales_teams_manager_id"
      ON "sales_teams" ("managerId")
    `);

    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "IDX_sales_teams_active"
      ON "sales_teams" ("active")
    `);

    await queryRunner.query(`
      DO $$
      BEGIN
        IF NOT EXISTS (
          SELECT 1
          FROM pg_constraint
          WHERE conname = 'FK_users_sales_team'
        ) THEN
          ALTER TABLE "users"
          ADD CONSTRAINT "FK_users_sales_team"
          FOREIGN KEY ("teamId")
          REFERENCES "sales_teams"("id")
          ON DELETE RESTRICT
          ON UPDATE NO ACTION;
        END IF;
      END
      $$;
    `);

    await queryRunner.query(`
      DO $$
      BEGIN
        IF NOT EXISTS (
          SELECT 1
          FROM pg_constraint
          WHERE conname = 'FK_sales_teams_manager'
        ) THEN
          ALTER TABLE "sales_teams"
          ADD CONSTRAINT "FK_sales_teams_manager"
          FOREIGN KEY ("managerId")
          REFERENCES "users"("id")
          ON DELETE SET NULL
          ON UPDATE NO ACTION;
        END IF;
      END
      $$;
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE "sales_teams"
      DROP CONSTRAINT IF EXISTS "FK_sales_teams_manager"
    `);

    await queryRunner.query(`
      ALTER TABLE "users"
      DROP CONSTRAINT IF EXISTS "FK_users_sales_team"
    `);

    await queryRunner.query(`
      DROP INDEX IF EXISTS "IDX_users_team_id"
    `);

    await queryRunner.query(`
      ALTER TABLE "users"
      DROP COLUMN IF EXISTS "teamId"
    `);

    await queryRunner.query(`
      DROP TABLE IF EXISTS "sales_teams"
    `);
  }
}
