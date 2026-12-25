import { MigrationInterface, QueryRunner } from 'typeorm';

export class AdminCustomerSalesAssignment2300000000000 implements MigrationInterface {
  name = 'AdminCustomerSalesAssignment2300000000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    // مشتری باید مستقل از کارمند فروش باشد.
    await queryRunner.query(`
      ALTER TABLE "customers"
      ALTER COLUMN "userId" DROP NOT NULL
    `);

    // نام FK در نسخه‌های قبلی ممکن است متفاوت باشد؛ هر FK روی userId را پیدا کن.
    await queryRunner.query(`
      DO $$
      DECLARE
        fk_name text;
      BEGIN
        SELECT con.conname
        INTO fk_name
        FROM pg_constraint con
        JOIN pg_class rel
          ON rel.oid = con.conrelid
        WHERE rel.relname = 'customers'
          AND con.contype = 'f'
          AND EXISTS (
            SELECT 1
            FROM unnest(con.conkey) AS keycol(attnum)
            JOIN pg_attribute attr
              ON attr.attrelid = rel.oid
             AND attr.attnum = keycol.attnum
            WHERE attr.attname = 'userId'
          )
        LIMIT 1;

        IF fk_name IS NOT NULL THEN
          EXECUTE format(
            'ALTER TABLE "customers" DROP CONSTRAINT %I',
            fk_name
          );
        END IF;
      END $$;
    `);

    await queryRunner.query(`
      ALTER TABLE "customers"
      ADD CONSTRAINT "FK_customers_sales_employee"
      FOREIGN KEY ("userId")
      REFERENCES "users"("id")
      ON DELETE SET NULL
      ON UPDATE NO ACTION
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE "customers"
      DROP CONSTRAINT IF EXISTS "FK_customers_sales_employee"
    `);

    await queryRunner.query(`
      ALTER TABLE "customers"
      ADD CONSTRAINT "FK_customers_sales_employee"
      FOREIGN KEY ("userId")
      REFERENCES "users"("id")
      ON DELETE CASCADE
      ON UPDATE NO ACTION
    `);

    // فقط در صورتی NOT NULL را برگردان که رکورد بدون کارشناس وجود نداشته باشد.
    await queryRunner.query(`
      DO $$
      BEGIN
        IF NOT EXISTS (
          SELECT 1
          FROM "customers"
          WHERE "userId" IS NULL
        ) THEN
          ALTER TABLE "customers"
          ALTER COLUMN "userId" SET NOT NULL;
        END IF;
      END $$;
    `);
  }
}
