import { MigrationInterface, QueryRunner } from 'typeorm';

export class SalesShipments2570000000000 implements MigrationInterface {
  name = 'SalesShipments2570000000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "sales_shipments" (
        "id" SERIAL NOT NULL,
        "quote_id" integer NOT NULL,
        "owner_id" uuid NOT NULL,
        "customer_id" uuid,
        "customer_name" varchar(200) NOT NULL,
        "customer_phone" varchar(20),
        "destination" varchar(250),
        "vehicle_type" varchar(100),
        "weight" numeric(18,3),
        "weight_unit" varchar(10) NOT NULL DEFAULT 'ton',
        "freight_amount" numeric(18,0) NOT NULL DEFAULT 0,
        "shipping_company_id" uuid,
        "shipping_company_name" varchar(150),
        "announcements" jsonb NOT NULL DEFAULT '[]'::jsonb,
        "admin_comment" text,
        "status" varchar(30) NOT NULL DEFAULT 'draft',
        "sms_sent" boolean NOT NULL DEFAULT false,
        "sms_meta" jsonb,
        "finalized_at" timestamptz,
        "created_at" timestamptz NOT NULL DEFAULT NOW(),
        "updated_at" timestamptz NOT NULL DEFAULT NOW(),
        CONSTRAINT "PK_sales_shipments" PRIMARY KEY ("id"),
        CONSTRAINT "UQ_sales_shipments_quote_id" UNIQUE ("quote_id"),
        CONSTRAINT "FK_sales_shipments_quote"
          FOREIGN KEY ("quote_id") REFERENCES "sales_quotes"("id")
          ON DELETE RESTRICT,
        CONSTRAINT "FK_sales_shipments_owner"
          FOREIGN KEY ("owner_id") REFERENCES "users"("id")
          ON DELETE RESTRICT,
        CONSTRAINT "FK_sales_shipments_customer"
          FOREIGN KEY ("customer_id") REFERENCES "customers"("id")
          ON DELETE SET NULL,
        CONSTRAINT "FK_sales_shipments_shipping_company"
          FOREIGN KEY ("shipping_company_id") REFERENCES "shipping_companies"("id")
          ON DELETE SET NULL,
        CONSTRAINT "CHK_sales_shipments_status"
          CHECK ("status" IN ('draft', 'announced', 'finalized')),
        CONSTRAINT "CHK_sales_shipments_weight_unit"
          CHECK ("weight_unit" IN ('kg', 'ton')),
        CONSTRAINT "CHK_sales_shipments_numbers"
          CHECK (
            ("weight" IS NULL OR "weight" > 0)
            AND "freight_amount" >= 0
          )
      )
    `);

    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "IDX_sales_shipments_status"
      ON "sales_shipments" ("status")
    `);

    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "IDX_sales_shipments_owner_id"
      ON "sales_shipments" ("owner_id")
    `);

    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "IDX_sales_shipments_shipping_company_id"
      ON "sales_shipments" ("shipping_company_id")
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE IF EXISTS "sales_shipments"`);
  }
}
