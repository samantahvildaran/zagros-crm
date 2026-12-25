import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateSalesFollowUps2390000000000 implements MigrationInterface {
  name = 'CreateSalesFollowUps2390000000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    const hasFollowUps = await queryRunner.hasTable('sales_follow_ups');

    if (!hasFollowUps) {
      await queryRunner.query(`
        CREATE TABLE "sales_follow_ups" (
          "id" uuid NOT NULL DEFAULT uuid_generate_v4(),
          "userId" uuid NOT NULL,
          "customerId" uuid NOT NULL,
          "leadId" uuid,
          "productId" integer NOT NULL,
          "salesStageDefinitionId" uuid NOT NULL,
          "followUpMethodDefinitionId" uuid NOT NULL,
          "referralSourceDefinitionId" uuid,
          "purchasePowerDefinitionId" uuid,
          "activityStatusDefinitionId" uuid,
          "priceDecisionDefinitionId" uuid,
          "priorityDefinitionId" uuid,
          "successProbability" smallint NOT NULL DEFAULT 50,
          "note" text,
          "nextFollowUpAt" timestamp,
          "isActive" boolean NOT NULL DEFAULT true,
          "createdAt" timestamp NOT NULL DEFAULT now(),
          "updatedAt" timestamp NOT NULL DEFAULT now(),
          CONSTRAINT "PK_sales_follow_ups" PRIMARY KEY ("id"),
          CONSTRAINT "CHK_sales_follow_ups_probability"
            CHECK ("successProbability" >= 0 AND "successProbability" <= 100),
          CONSTRAINT "FK_sales_follow_ups_user"
            FOREIGN KEY ("userId") REFERENCES "users"("id")
            ON DELETE CASCADE ON UPDATE NO ACTION,
          CONSTRAINT "FK_sales_follow_ups_customer"
            FOREIGN KEY ("customerId") REFERENCES "customers"("id")
            ON DELETE RESTRICT ON UPDATE NO ACTION,
          CONSTRAINT "FK_sales_follow_ups_lead"
            FOREIGN KEY ("leadId") REFERENCES "leads"("id")
            ON DELETE SET NULL ON UPDATE NO ACTION,
          CONSTRAINT "FK_sales_follow_ups_product"
            FOREIGN KEY ("productId") REFERENCES "catalog_products"("id")
            ON DELETE RESTRICT ON UPDATE NO ACTION,
          CONSTRAINT "FK_sales_follow_ups_sales_stage"
            FOREIGN KEY ("salesStageDefinitionId") REFERENCES "definitions"("id")
            ON DELETE RESTRICT ON UPDATE NO ACTION,
          CONSTRAINT "FK_sales_follow_ups_method"
            FOREIGN KEY ("followUpMethodDefinitionId") REFERENCES "definitions"("id")
            ON DELETE RESTRICT ON UPDATE NO ACTION,
          CONSTRAINT "FK_sales_follow_ups_source"
            FOREIGN KEY ("referralSourceDefinitionId") REFERENCES "definitions"("id")
            ON DELETE SET NULL ON UPDATE NO ACTION,
          CONSTRAINT "FK_sales_follow_ups_purchase_power"
            FOREIGN KEY ("purchasePowerDefinitionId") REFERENCES "definitions"("id")
            ON DELETE SET NULL ON UPDATE NO ACTION,
          CONSTRAINT "FK_sales_follow_ups_activity_status"
            FOREIGN KEY ("activityStatusDefinitionId") REFERENCES "definitions"("id")
            ON DELETE SET NULL ON UPDATE NO ACTION,
          CONSTRAINT "FK_sales_follow_ups_price_decision"
            FOREIGN KEY ("priceDecisionDefinitionId") REFERENCES "definitions"("id")
            ON DELETE SET NULL ON UPDATE NO ACTION,
          CONSTRAINT "FK_sales_follow_ups_priority"
            FOREIGN KEY ("priorityDefinitionId") REFERENCES "definitions"("id")
            ON DELETE SET NULL ON UPDATE NO ACTION
        )
      `);
    }

    const hasNeeds = await queryRunner.hasTable('sales_follow_up_needs');

    if (!hasNeeds) {
      await queryRunner.query(`
        CREATE TABLE "sales_follow_up_needs" (
          "followUpId" uuid NOT NULL,
          "definitionId" uuid NOT NULL,
          CONSTRAINT "PK_sales_follow_up_needs"
            PRIMARY KEY ("followUpId", "definitionId"),
          CONSTRAINT "FK_sales_follow_up_needs_follow_up"
            FOREIGN KEY ("followUpId") REFERENCES "sales_follow_ups"("id")
            ON DELETE CASCADE ON UPDATE NO ACTION,
          CONSTRAINT "FK_sales_follow_up_needs_definition"
            FOREIGN KEY ("definitionId") REFERENCES "definitions"("id")
            ON DELETE RESTRICT ON UPDATE NO ACTION
        )
      `);
    }

    for (const statement of [
      `CREATE INDEX IF NOT EXISTS "idx_sales_follow_ups_user" ON "sales_follow_ups" ("userId")`,
      `CREATE INDEX IF NOT EXISTS "idx_sales_follow_ups_customer" ON "sales_follow_ups" ("customerId")`,
      `CREATE INDEX IF NOT EXISTS "idx_sales_follow_ups_lead" ON "sales_follow_ups" ("leadId")`,
      `CREATE INDEX IF NOT EXISTS "idx_sales_follow_ups_product" ON "sales_follow_ups" ("productId")`,
      `CREATE INDEX IF NOT EXISTS "idx_sales_follow_ups_stage" ON "sales_follow_ups" ("salesStageDefinitionId")`,
      `CREATE INDEX IF NOT EXISTS "idx_sales_follow_ups_next" ON "sales_follow_ups" ("nextFollowUpAt")`,
      `CREATE INDEX IF NOT EXISTS "idx_sales_follow_ups_created" ON "sales_follow_ups" ("createdAt")`,
      `CREATE INDEX IF NOT EXISTS "idx_sales_follow_up_needs_definition" ON "sales_follow_up_needs" ("definitionId")`,
    ]) {
      await queryRunner.query(statement);
    }

    await queryRunner.query(`
      INSERT INTO "definitions"
        ("id", "type", "name", "isActive", "sortOrder", "color", "icon", "createdAt", "updatedAt")
      VALUES
        (md5('radasoft:customer_need:cost')::uuid, 'customer_need', 'کاهش هزینه', true, 10, '#0EA5E9', 'target', now(), now()),
        (md5('radasoft:customer_need:sales')::uuid, 'customer_need', 'افزایش فروش', true, 20, '#16A34A', 'target', now(), now()),
        (md5('radasoft:customer_need:automation')::uuid, 'customer_need', 'اتوماسیون فرآیند', true, 30, '#7C3AED', 'briefcase', now(), now()),
        (md5('radasoft:customer_need:support')::uuid, 'customer_need', 'پشتیبانی', true, 40, '#2563EB', 'message', now(), now()),
        (md5('radasoft:customer_need:reporting')::uuid, 'customer_need', 'گزارش‌گیری', true, 50, '#D97706', 'presentation', now(), now()),
        (md5('radasoft:customer_need:scale')::uuid, 'customer_need', 'مقیاس‌پذیری', true, 60, '#0891B2', 'target', now(), now()),

        (md5('radasoft:price_decision:announced')::uuid, 'price_decision', 'قیمت اعلام شده', true, 10, '#2563EB', 'coins', now(), now()),
        (md5('radasoft:price_decision:unsuitable')::uuid, 'price_decision', 'قیمت مناسب نیست', true, 20, '#DC2626', 'coins', now(), now()),

        (md5('radasoft:follow_up_priority:high')::uuid, 'follow_up_priority', 'زیاد', true, 10, '#DC2626', 'star', now(), now()),
        (md5('radasoft:follow_up_priority:medium')::uuid, 'follow_up_priority', 'متوسط', true, 20, '#D97706', 'star', now(), now()),
        (md5('radasoft:follow_up_priority:low')::uuid, 'follow_up_priority', 'کم', true, 30, '#64748B', 'star', now(), now())
      ON CONFLICT ("type", "name") DO NOTHING
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE IF EXISTS "sales_follow_up_needs"`);
    await queryRunner.query(`DROP TABLE IF EXISTS "sales_follow_ups"`);

    await queryRunner.query(`
      DELETE FROM "definitions"
      WHERE ("type" = 'customer_need' AND "name" IN (
        'کاهش هزینه',
        'افزایش فروش',
        'اتوماسیون فرآیند',
        'پشتیبانی',
        'گزارش‌گیری',
        'مقیاس‌پذیری'
      ))
      OR ("type" = 'price_decision' AND "name" IN (
        'قیمت اعلام شده',
        'قیمت مناسب نیست'
      ))
      OR ("type" = 'follow_up_priority' AND "name" IN (
        'زیاد',
        'متوسط',
        'کم'
      ))
    `);
  }
}
