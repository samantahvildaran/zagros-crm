import { MigrationInterface, QueryRunner } from 'typeorm';

export class SalesTeamManyToManyMemberships2560000000000 implements MigrationInterface {
  name = 'SalesTeamManyToManyMemberships2560000000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "sales_team_memberships" (
        "teamId" integer NOT NULL,
        "userId" uuid NOT NULL,
        "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
        CONSTRAINT "PK_sales_team_memberships"
          PRIMARY KEY ("teamId", "userId")
      )
    `);

    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "IDX_sales_team_memberships_team_id"
      ON "sales_team_memberships" ("teamId")
    `);

    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "IDX_sales_team_memberships_user_id"
      ON "sales_team_memberships" ("userId")
    `);

    await queryRunner.query(`
      DO $$
      BEGIN
        IF NOT EXISTS (
          SELECT 1
          FROM pg_constraint
          WHERE conname = 'FK_sales_team_memberships_team'
        ) THEN
          ALTER TABLE "sales_team_memberships"
          ADD CONSTRAINT "FK_sales_team_memberships_team"
          FOREIGN KEY ("teamId")
          REFERENCES "sales_teams"("id")
          ON DELETE CASCADE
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
          WHERE conname = 'FK_sales_team_memberships_user'
        ) THEN
          ALTER TABLE "sales_team_memberships"
          ADD CONSTRAINT "FK_sales_team_memberships_user"
          FOREIGN KEY ("userId")
          REFERENCES "users"("id")
          ON DELETE CASCADE
          ON UPDATE NO ACTION;
        END IF;
      END
      $$;
    `);

    // انتقال عضویت‌های فعلی بدون از دست رفتن داده‌ها
    await queryRunner.query(`
      INSERT INTO "sales_team_memberships" ("teamId", "userId")
      SELECT "teamId", "id"
      FROM "users"
      WHERE "teamId" IS NOT NULL
      ON CONFLICT ("teamId", "userId") DO NOTHING
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      DROP TABLE IF EXISTS "sales_team_memberships"
    `);
  }
}
