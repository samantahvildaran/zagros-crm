import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddPointRateToLoyaltySettings1718000000000 implements MigrationInterface {
  name = 'AddPointRateToLoyaltySettings1718000000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE "loyalty_settings"
      ADD COLUMN IF NOT EXISTS "pointsUnit" integer NOT NULL DEFAULT 1
    `);

    await queryRunner.query(`
      ALTER TABLE "loyalty_settings"
      ADD COLUMN IF NOT EXISTS "amountPerUnit" numeric(15,2) NOT NULL DEFAULT 0
    `);

    await queryRunner.query(`
      ALTER TABLE "loyalty_settings"
      ADD COLUMN IF NOT EXISTS "currency" character varying(10) NOT NULL DEFAULT 'IRT'
    `);

    await queryRunner.query(`
      ALTER TABLE "loyalty_settings"
      ADD COLUMN IF NOT EXISTS "earningEnabled" boolean NOT NULL DEFAULT true
    `);

    await queryRunner.query(`
      ALTER TABLE "loyalty_settings"
      ADD COLUMN IF NOT EXISTS "redeemEnabled" boolean NOT NULL DEFAULT true
    `);

    await queryRunner.query(`
      ALTER TABLE "loyalty_settings"
      ADD COLUMN IF NOT EXISTS "deletedAt" TIMESTAMP NULL
    `);

    // pointValue is absent only on installations created from a newer schema.
    if (await queryRunner.hasColumn('loyalty_settings', 'pointValue')) {
      await queryRunner.query(`
        UPDATE "loyalty_settings"
        SET
          "amountPerUnit" = COALESCE(NULLIF("pointValue", 0), "amountPerUnit"),
          "pointsUnit" = CASE WHEN "pointsUnit" < 1 THEN 1 ELSE "pointsUnit" END
      `);
    }
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE "loyalty_settings" DROP COLUMN IF EXISTS "deletedAt"
    `);

    await queryRunner.query(`
      ALTER TABLE "loyalty_settings" DROP COLUMN IF EXISTS "redeemEnabled"
    `);

    await queryRunner.query(`
      ALTER TABLE "loyalty_settings" DROP COLUMN IF EXISTS "earningEnabled"
    `);

    await queryRunner.query(`
      ALTER TABLE "loyalty_settings" DROP COLUMN IF EXISTS "currency"
    `);

    await queryRunner.query(`
      ALTER TABLE "loyalty_settings" DROP COLUMN IF EXISTS "amountPerUnit"
    `);

    await queryRunner.query(`
      ALTER TABLE "loyalty_settings" DROP COLUMN IF EXISTS "pointsUnit"
    `);
  }
}
