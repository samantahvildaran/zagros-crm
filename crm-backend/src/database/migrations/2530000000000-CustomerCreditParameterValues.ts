import { MigrationInterface, QueryRunner } from 'typeorm';

export class CustomerCreditParameterValues2530000000000 implements MigrationInterface {
  name = 'CustomerCreditParameterValues2530000000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    const invalidOrder = await queryRunner.query(`
      SELECT "id"
      FROM "customer_credit_parameters"
      WHERE NOT (
        "gradeA" >= "gradeB"
        AND "gradeB" >= "gradeC"
        AND "gradeC" >= "gradeD"
        AND "gradeD" >= "gradeE"
      )
      LIMIT 1
    `);

    if (invalidOrder.length) {
      throw new Error(
        'customer_credit_parameters contains invalid grade order. Fix values to A >= B >= C >= D >= E before migration 253.',
      );
    }

    await queryRunner.query(`
      ALTER TABLE "customer_credit_parameters"
      DROP CONSTRAINT IF EXISTS "CHK_customer_credit_parameters_grade_order"
    `);

    await queryRunner.query(`
      ALTER TABLE "customer_credit_parameters"
      ADD CONSTRAINT "CHK_customer_credit_parameters_grade_order"
      CHECK (
        "gradeA" >= "gradeB"
        AND "gradeB" >= "gradeC"
        AND "gradeC" >= "gradeD"
        AND "gradeD" >= "gradeE"
      )
    `);

    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "customer_credit_parameter_values" (
        "id" uuid NOT NULL DEFAULT gen_random_uuid(),
        "customerId" uuid NOT NULL,
        "parameterId" uuid NOT NULL,
        "value" numeric(18,3) NOT NULL,
        "grade" varchar(1) NOT NULL,
        "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
        "updatedAt" TIMESTAMP NOT NULL DEFAULT now(),
        CONSTRAINT "PK_customer_credit_parameter_values" PRIMARY KEY ("id"),
        CONSTRAINT "UQ_customer_credit_parameter_values_customer_parameter"
          UNIQUE ("customerId", "parameterId"),
        CONSTRAINT "CHK_customer_credit_parameter_values_non_negative"
          CHECK ("value" >= 0),
        CONSTRAINT "CHK_customer_credit_parameter_values_grade"
          CHECK ("grade" IN ('A', 'B', 'C', 'D', 'E')),
        CONSTRAINT "FK_customer_credit_parameter_values_customer"
          FOREIGN KEY ("customerId")
          REFERENCES "customers"("id")
          ON DELETE CASCADE
          ON UPDATE NO ACTION,
        CONSTRAINT "FK_customer_credit_parameter_values_parameter"
          FOREIGN KEY ("parameterId")
          REFERENCES "customer_credit_parameters"("id")
          ON DELETE RESTRICT
          ON UPDATE NO ACTION
      )
    `);

    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "IDX_customer_credit_parameter_values_customer"
      ON "customer_credit_parameter_values" ("customerId")
    `);

    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "IDX_customer_credit_parameter_values_parameter"
      ON "customer_credit_parameter_values" ("parameterId")
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      DROP TABLE IF EXISTS "customer_credit_parameter_values"
    `);

    await queryRunner.query(`
      ALTER TABLE "customer_credit_parameters"
      DROP CONSTRAINT IF EXISTS "CHK_customer_credit_parameters_grade_order"
    `);
  }
}
