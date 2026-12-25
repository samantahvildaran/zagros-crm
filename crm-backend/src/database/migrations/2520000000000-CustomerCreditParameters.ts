import { MigrationInterface, QueryRunner } from 'typeorm';

export class CustomerCreditParameters2520000000000 implements MigrationInterface {
  name = 'CustomerCreditParameters2520000000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "customer_credit_parameters" (
        "id" uuid NOT NULL DEFAULT gen_random_uuid(),
        "name" varchar(100) NOT NULL,
        "unit" varchar(40),
        "gradeA" numeric(18,3) NOT NULL,
        "gradeB" numeric(18,3) NOT NULL,
        "gradeC" numeric(18,3) NOT NULL,
        "gradeD" numeric(18,3) NOT NULL,
        "gradeE" numeric(18,3) NOT NULL,
        "isActive" boolean NOT NULL DEFAULT true,
        "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
        "updatedAt" TIMESTAMP NOT NULL DEFAULT now(),
        CONSTRAINT "PK_customer_credit_parameters" PRIMARY KEY ("id"),
        CONSTRAINT "UQ_customer_credit_parameters_name" UNIQUE ("name"),
        CONSTRAINT "CHK_customer_credit_parameters_a" CHECK ("gradeA" >= 0),
        CONSTRAINT "CHK_customer_credit_parameters_b" CHECK ("gradeB" >= 0),
        CONSTRAINT "CHK_customer_credit_parameters_c" CHECK ("gradeC" >= 0),
        CONSTRAINT "CHK_customer_credit_parameters_d" CHECK ("gradeD" >= 0),
        CONSTRAINT "CHK_customer_credit_parameters_e" CHECK ("gradeE" >= 0)
      )
    `);

    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "IDX_customer_credit_parameters_active"
      ON "customer_credit_parameters" ("isActive")
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      DROP TABLE IF EXISTS "customer_credit_parameters"
    `);
  }
}
