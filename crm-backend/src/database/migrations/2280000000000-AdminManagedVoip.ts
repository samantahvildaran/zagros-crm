import { MigrationInterface, QueryRunner } from 'typeorm';

export class AdminManagedVoip2280000000000 implements MigrationInterface {
  name = 'AdminManagedVoip2280000000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE "voip_connections"
      ALTER COLUMN "userId" DROP NOT NULL
    `);

    await queryRunner.query(`
      ALTER TABLE "voip_connections"
      ADD COLUMN IF NOT EXISTS "adminManaged" boolean NOT NULL DEFAULT false
    `);

    await queryRunner.query(`
      ALTER TABLE "voip_connections"
      ADD COLUMN IF NOT EXISTS "channelTechnology" varchar(20) NOT NULL DEFAULT 'PJSIP'
    `);

    await queryRunner.query(`
      ALTER TABLE "voip_connections"
      ADD COLUMN IF NOT EXISTS "dialContext" varchar(100) NOT NULL DEFAULT 'from-internal'
    `);

    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "IDX_voip_connections_adminManaged"
      ON "voip_connections" ("adminManaged")
    `);

    await queryRunner.query(`
      CREATE UNIQUE INDEX IF NOT EXISTS "UQ_voip_single_admin_managed"
      ON "voip_connections" ((1))
      WHERE "adminManaged" = true
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      DROP INDEX IF EXISTS "UQ_voip_single_admin_managed"
    `);

    await queryRunner.query(`
      DROP INDEX IF EXISTS "IDX_voip_connections_adminManaged"
    `);

    await queryRunner.query(`
      DELETE FROM "voip_connections"
      WHERE "adminManaged" = true AND "userId" IS NULL
    `);

    await queryRunner.query(`
      ALTER TABLE "voip_connections"
      DROP COLUMN IF EXISTS "dialContext"
    `);

    await queryRunner.query(`
      ALTER TABLE "voip_connections"
      DROP COLUMN IF EXISTS "channelTechnology"
    `);

    await queryRunner.query(`
      ALTER TABLE "voip_connections"
      DROP COLUMN IF EXISTS "adminManaged"
    `);

    await queryRunner.query(`
      ALTER TABLE "voip_connections"
      ALTER COLUMN "userId" SET NOT NULL
    `);
  }
}
