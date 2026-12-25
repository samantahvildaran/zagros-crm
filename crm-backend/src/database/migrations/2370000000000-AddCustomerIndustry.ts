import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddCustomerIndustry2370000000000 implements MigrationInterface {
  name = 'AddCustomerIndustry2370000000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    // The column may already exist in databases where the schema was
    // synchronized or changed manually before this migration was introduced.
    await queryRunner.query(`
      ALTER TABLE "customers"
      ADD COLUMN IF NOT EXISTS "industryId" uuid
    `);

    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "idx_customers_industryId"
      ON "customers" ("industryId")
    `);

    // Add the FK only when no FK already exists for customers.industryId.
    // This avoids creating a duplicate FK with a different generated name.
    await queryRunner.query(`
      DO $$
      BEGIN
        IF NOT EXISTS (
          SELECT 1
          FROM pg_constraint c
          JOIN pg_class t ON t.oid = c.conrelid
          JOIN pg_namespace n ON n.oid = t.relnamespace
          JOIN unnest(c.conkey) WITH ORDINALITY AS cols(attnum, ord) ON TRUE
          JOIN pg_attribute a
            ON a.attrelid = t.oid
           AND a.attnum = cols.attnum
          WHERE c.contype = 'f'
            AND n.nspname = current_schema()
            AND t.relname = 'customers'
            AND a.attname = 'industryId'
        ) THEN
          ALTER TABLE "customers"
          ADD CONSTRAINT "FK_customers_industryId_definitions"
          FOREIGN KEY ("industryId")
          REFERENCES "definitions"("id")
          ON DELETE SET NULL
          ON UPDATE NO ACTION;
        END IF;
      END
      $$;
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE "customers"
      DROP CONSTRAINT IF EXISTS "FK_customers_industryId_definitions"
    `);

    await queryRunner.query(`
      DROP INDEX IF EXISTS "idx_customers_industryId"
    `);

    await queryRunner.query(`
      ALTER TABLE "customers"
      DROP COLUMN IF EXISTS "industryId"
    `);
  }
}
