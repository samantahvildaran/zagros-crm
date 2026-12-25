import { MigrationInterface, QueryRunner } from 'typeorm';

export class MakeFollowUpMethodOptional2400000000000 implements MigrationInterface {
  name = 'MakeFollowUpMethodOptional2400000000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    const hasTable = await queryRunner.hasTable('sales_follow_ups');

    if (!hasTable) {
      return;
    }

    await queryRunner.query(`
      ALTER TABLE "sales_follow_ups"
      DROP CONSTRAINT IF EXISTS "FK_sales_follow_ups_method"
    `);

    await queryRunner.query(`
      ALTER TABLE "sales_follow_ups"
      ALTER COLUMN "followUpMethodDefinitionId" DROP NOT NULL
    `);

    await queryRunner.query(`
      ALTER TABLE "sales_follow_ups"
      ADD CONSTRAINT "FK_sales_follow_ups_method"
      FOREIGN KEY ("followUpMethodDefinitionId")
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
      DROP CONSTRAINT IF EXISTS "FK_sales_follow_ups_method"
    `);

    const fallback = await queryRunner.query(`
      SELECT "id"
      FROM "definitions"
      WHERE "type" = 'follow_up_method' AND "isActive" = true
      ORDER BY "sortOrder" ASC, "name" ASC
      LIMIT 1
    `);

    if (fallback?.[0]?.id) {
      await queryRunner.query(
        `
          UPDATE "sales_follow_ups"
          SET "followUpMethodDefinitionId" = $1
          WHERE "followUpMethodDefinitionId" IS NULL
        `,
        [fallback[0].id],
      );

      await queryRunner.query(`
        ALTER TABLE "sales_follow_ups"
        ALTER COLUMN "followUpMethodDefinitionId" SET NOT NULL
      `);
    }

    await queryRunner.query(`
      ALTER TABLE "sales_follow_ups"
      ADD CONSTRAINT "FK_sales_follow_ups_method"
      FOREIGN KEY ("followUpMethodDefinitionId")
      REFERENCES "definitions"("id")
      ON DELETE RESTRICT
      ON UPDATE NO ACTION
    `);
  }
}
