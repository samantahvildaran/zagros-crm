import { MigrationInterface, QueryRunner } from 'typeorm';

export class MakeSalesStageOptional2410000000000 implements MigrationInterface {
  name = 'MakeSalesStageOptional2410000000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    const hasTable = await queryRunner.hasTable('sales_follow_ups');

    if (!hasTable) {
      return;
    }

    await queryRunner.query(`
      ALTER TABLE "sales_follow_ups"
      DROP CONSTRAINT IF EXISTS "FK_sales_follow_ups_sales_stage"
    `);

    await queryRunner.query(`
      ALTER TABLE "sales_follow_ups"
      ALTER COLUMN "salesStageDefinitionId" DROP NOT NULL
    `);

    await queryRunner.query(`
      ALTER TABLE "sales_follow_ups"
      ADD CONSTRAINT "FK_sales_follow_ups_sales_stage"
      FOREIGN KEY ("salesStageDefinitionId")
      REFERENCES "definitions"("id")
      ON DELETE SET NULL
      ON UPDATE NO ACTION
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    const hasTable = await queryRunner.hasTable('sales_follow_ups');

    if (!hasTable) {
      return;
    }

    await queryRunner.query(`
      ALTER TABLE "sales_follow_ups"
      DROP CONSTRAINT IF EXISTS "FK_sales_follow_ups_sales_stage"
    `);

    const fallback = await queryRunner.query(`
      SELECT "id"
      FROM "definitions"
      WHERE "type" = 'sales_stage' AND "isActive" = true
      ORDER BY "sortOrder" ASC, "name" ASC
      LIMIT 1
    `);

    if (!fallback?.[0]?.id) {
      throw new Error(
        'Rollback requires at least one active sales_stage definition',
      );
    }

    await queryRunner.query(
      `
        UPDATE "sales_follow_ups"
        SET "salesStageDefinitionId" = $1
        WHERE "salesStageDefinitionId" IS NULL
      `,
      [fallback[0].id],
    );

    await queryRunner.query(`
      ALTER TABLE "sales_follow_ups"
      ALTER COLUMN "salesStageDefinitionId" SET NOT NULL
    `);

    await queryRunner.query(`
      ALTER TABLE "sales_follow_ups"
      ADD CONSTRAINT "FK_sales_follow_ups_sales_stage"
      FOREIGN KEY ("salesStageDefinitionId")
      REFERENCES "definitions"("id")
      ON DELETE RESTRICT
      ON UPDATE NO ACTION
    `);
  }
}
