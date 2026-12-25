import { MigrationInterface, QueryRunner } from 'typeorm';

export class SalesReservations2540000000000 implements MigrationInterface {
  name = 'SalesReservations2540000000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "sales_reservations" (
        "id" SERIAL NOT NULL,
        "owner_id" uuid NOT NULL,
        "customer_id" uuid NOT NULL,
        "customer_name" varchar(200) NOT NULL,
        "customer_phone" varchar(11),
        "reservation_date" varchar(10) NOT NULL,
        "description" text,
        "items" jsonb NOT NULL DEFAULT '[]'::jsonb,
        "subtotal" numeric(18,2) NOT NULL DEFAULT 0,
        "discount_type" varchar(20) NOT NULL DEFAULT 'percent',
        "discount_value" numeric(18,2) NOT NULL DEFAULT 0,
        "discount_amount" numeric(18,2) NOT NULL DEFAULT 0,
        "total" numeric(18,2) NOT NULL DEFAULT 0,
        "settlement_method" varchar(20) NOT NULL DEFAULT 'cash',
        "remainder_method" varchar(20),
        "status" varchar(30) NOT NULL DEFAULT 'draft',
        "accounting_note" text,
        "approved_at" timestamptz,
        "quote_id" integer,
        "created_at" timestamptz NOT NULL DEFAULT NOW(),
        "updated_at" timestamptz NOT NULL DEFAULT NOW(),
        CONSTRAINT "PK_sales_reservations" PRIMARY KEY ("id"),
        CONSTRAINT "FK_sales_reservations_owner"
          FOREIGN KEY ("owner_id") REFERENCES "users"("id")
          ON DELETE RESTRICT,
        CONSTRAINT "FK_sales_reservations_customer"
          FOREIGN KEY ("customer_id") REFERENCES "customers"("id")
          ON DELETE RESTRICT,
        CONSTRAINT "FK_sales_reservations_quote"
          FOREIGN KEY ("quote_id") REFERENCES "sales_quotes"("id")
          ON DELETE SET NULL,
        CONSTRAINT "CHK_sales_reservations_status"
          CHECK ("status" IN (
            'draft',
            'pending_accounting',
            'approved',
            'rejected',
            'converted'
          )),
        CONSTRAINT "CHK_sales_reservations_discount_type"
          CHECK ("discount_type" IN ('percent', 'amount')),
        CONSTRAINT "CHK_sales_reservations_settlement_method"
          CHECK ("settlement_method" IN ('cash', 'check', 'credit')),
        CONSTRAINT "CHK_sales_reservations_remainder_method"
          CHECK (
            "remainder_method" IS NULL
            OR "remainder_method" IN ('cash', 'check')
          ),
        CONSTRAINT "CHK_sales_reservations_money"
          CHECK (
            "subtotal" >= 0
            AND "discount_value" >= 0
            AND "discount_amount" >= 0
            AND "total" >= 0
          )
      )
    `);

    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "IDX_sales_reservations_owner_created"
      ON "sales_reservations" ("owner_id", "created_at" DESC)
    `);

    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "IDX_sales_reservations_status_created"
      ON "sales_reservations" ("status", "created_at" DESC)
    `);

    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "IDX_sales_reservations_customer"
      ON "sales_reservations" ("customer_id")
    `);

    await queryRunner.query(`
      CREATE UNIQUE INDEX IF NOT EXISTS "UQ_sales_reservations_quote_id"
      ON "sales_reservations" ("quote_id")
      WHERE "quote_id" IS NOT NULL
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE IF EXISTS "sales_reservations"`);
  }
}
