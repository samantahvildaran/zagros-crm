import { MigrationInterface, QueryRunner } from 'typeorm';

export class AdminEmployeesAndPermissions2220000000000 implements MigrationInterface {
  name = 'AdminEmployeesAndPermissions2220000000000';

  async up(q: QueryRunner) {
    await q.query(`
      CREATE TABLE IF NOT EXISTS "admin_permissions" (
        "id" SERIAL NOT NULL,
        "name" character varying(100) NOT NULL,
        "menus" jsonb NOT NULL DEFAULT '[]',
        "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
        "updatedAt" TIMESTAMP NOT NULL DEFAULT now(),
        CONSTRAINT "PK_admin_permissions_id" PRIMARY KEY ("id"),
        CONSTRAINT "UQ_admin_permissions_name" UNIQUE ("name")
      )
    `);

    await q.query(`
      ALTER TABLE "admin_users"
      ADD COLUMN IF NOT EXISTS "mobile" character varying(11)
    `);

    await q.query(`
      ALTER TABLE "admin_users"
      ADD COLUMN IF NOT EXISTS "email" character varying(150)
    `);

    await q.query(`
      ALTER TABLE "admin_users"
      ADD COLUMN IF NOT EXISTS "permissionId" integer
    `);

    await q.query(`
      CREATE UNIQUE INDEX IF NOT EXISTS "IDX_admin_users_mobile_unique"
      ON "admin_users" ("mobile")
      WHERE "mobile" IS NOT NULL
    `);

    await q.query(`
      CREATE UNIQUE INDEX IF NOT EXISTS "IDX_admin_users_email_unique"
      ON "admin_users" ("email")
      WHERE "email" IS NOT NULL
    `);

    await q.query(`
      CREATE INDEX IF NOT EXISTS "IDX_admin_users_permission"
      ON "admin_users" ("permissionId")
    `);

    await q.query(`
      DO $$
      BEGIN
        IF NOT EXISTS (
          SELECT 1
          FROM pg_constraint
          WHERE conname = 'FK_admin_users_permission'
        ) THEN
          ALTER TABLE "admin_users"
          ADD CONSTRAINT "FK_admin_users_permission"
          FOREIGN KEY ("permissionId")
          REFERENCES "admin_permissions"("id")
          ON DELETE SET NULL
          ON UPDATE NO ACTION;
        END IF;
      END
      $$;
    `);
  }

  async down(q: QueryRunner) {
    await q.query(`
      ALTER TABLE "admin_users"
      DROP CONSTRAINT IF EXISTS "FK_admin_users_permission"
    `);

    await q.query(`
      DROP INDEX IF EXISTS "IDX_admin_users_permission"
    `);

    await q.query(`
      DROP INDEX IF EXISTS "IDX_admin_users_email_unique"
    `);

    await q.query(`
      DROP INDEX IF EXISTS "IDX_admin_users_mobile_unique"
    `);

    await q.query(`
      ALTER TABLE "admin_users"
      DROP COLUMN IF EXISTS "permissionId"
    `);

    await q.query(`
      ALTER TABLE "admin_users"
      DROP COLUMN IF EXISTS "email"
    `);

    await q.query(`
      ALTER TABLE "admin_users"
      DROP COLUMN IF EXISTS "mobile"
    `);

    await q.query(`
      DROP TABLE IF EXISTS "admin_permissions"
    `);
  }
}
