import { MigrationInterface, QueryRunner } from 'typeorm';

export class ValidateCustomerPhones2490000000000 implements MigrationInterface {
  name = 'ValidateCustomerPhones2490000000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    const invalid = await queryRunner.query(`
      SELECT "id", "phone"
      FROM "customers"
      WHERE "phone" IS NOT NULL
        AND "phone" !~ '^09[0-9]{9}$'
      LIMIT 1
    `);

    if (invalid.length) {
      throw new Error(
        'customers contains invalid phone values. Fix every non-null phone to exactly 11 digits starting with 09 before running migration 249.',
      );
    }

    await queryRunner.query(`
      ALTER TABLE "customers"
      ALTER COLUMN "phone" TYPE varchar(11)
    `);

    await queryRunner.query(`
      ALTER TABLE "customers"
      DROP CONSTRAINT IF EXISTS "CHK_customers_phone"
    `);

    await queryRunner.query(`
      ALTER TABLE "customers"
      ADD CONSTRAINT "CHK_customers_phone"
      CHECK ("phone" IS NULL OR "phone" ~ '^09[0-9]{9}$')
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE "customers"
      DROP CONSTRAINT IF EXISTS "CHK_customers_phone"
    `);

    await queryRunner.query(`
      ALTER TABLE "customers"
      ALTER COLUMN "phone" TYPE varchar(20)
    `);
  }
}
