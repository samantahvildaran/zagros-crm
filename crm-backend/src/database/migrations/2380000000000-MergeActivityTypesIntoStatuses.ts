import { MigrationInterface, QueryRunner } from 'typeorm';

export class MergeActivityTypesIntoStatuses2380000000000 implements MigrationInterface {
  name = 'MergeActivityTypesIntoStatuses2380000000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    /*
     * Keep legacy activity_type definition rows for backward compatibility
     * with old customer records, but create an activity_status equivalent for
     * every legacy activity type. Existing status rows with the same name win.
     *
     * The generated UUID is deterministic, so the operation is safe even on
     * databases where this migration logic was partially applied manually.
     */
    await queryRunner.query(`
      INSERT INTO "definitions" (
        "id",
        "type",
        "name",
        "isActive",
        "sortOrder",
        "color",
        "icon",
        "createdAt",
        "updatedAt"
      )
      SELECT
        md5('radasoft:activity-status:' || source."id"::text)::uuid,
        'activity_status',
        source."name",
        source."isActive",
        source."sortOrder",
        source."color",
        source."icon",
        source."createdAt",
        source."updatedAt"
      FROM "definitions" source
      WHERE source."type" = 'activity_type'
        AND NOT EXISTS (
          SELECT 1
          FROM "definitions" status
          WHERE status."type" = 'activity_status'
            AND status."name" = source."name"
        )
      ON CONFLICT DO NOTHING
    `);

    /*
     * Move the old task activity type into activity status only when the task
     * does not already have an explicit status. Existing status data always
     * has priority.
     */
    await queryRunner.query(`
      DO $$
      BEGIN
        IF EXISTS (
          SELECT 1
          FROM information_schema.columns
          WHERE table_schema = current_schema()
            AND table_name = 'crm_tasks'
            AND column_name = 'activityTypeDefinitionId'
        ) THEN
          UPDATE "crm_tasks" task
          SET "activityStatusDefinitionId" = status."id"
          FROM "definitions" source
          INNER JOIN "definitions" status
            ON status."type" = 'activity_status'
           AND status."name" = source."name"
          WHERE source."type" = 'activity_type'
            AND task."activityTypeDefinitionId" = source."id"
            AND task."activityStatusDefinitionId" IS NULL;
        END IF;
      END
      $$;
    `);

    /* PostgreSQL also removes the FK/indexes attached to this column. */
    await queryRunner.query(`
      ALTER TABLE "crm_tasks"
      DROP COLUMN IF EXISTS "activityTypeDefinitionId"
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE "crm_tasks"
      ADD COLUMN IF NOT EXISTS "activityTypeDefinitionId" uuid
    `);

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
            AND t.relname = 'crm_tasks'
            AND a.attname = 'activityTypeDefinitionId'
        ) THEN
          ALTER TABLE "crm_tasks"
          ADD CONSTRAINT "FK_crm_tasks_activityTypeDefinitionId_definitions"
          FOREIGN KEY ("activityTypeDefinitionId")
          REFERENCES "definitions"("id")
          ON DELETE SET NULL
          ON UPDATE NO ACTION;
        END IF;
      END
      $$;
    `);

    /*
     * Best-effort rollback: if a legacy activity_type with the same name still
     * exists, restore the old task field from the current status. We do not
     * delete activity_status rows because they may have been edited or used
     * after the forward migration.
     */
    await queryRunner.query(`
      UPDATE "crm_tasks" task
      SET "activityTypeDefinitionId" = legacy."id"
      FROM "definitions" status
      INNER JOIN "definitions" legacy
        ON legacy."type" = 'activity_type'
       AND legacy."name" = status."name"
      WHERE status."type" = 'activity_status'
        AND task."activityStatusDefinitionId" = status."id"
        AND task."activityTypeDefinitionId" IS NULL
    `);
  }
}
