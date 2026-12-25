import { MigrationInterface, QueryRunner } from 'typeorm';

export class HardenOtpPurpose2620000000000 implements MigrationInterface {
  name = 'HardenOtpPurpose2620000000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      DO $$
      BEGIN
        IF to_regclass('public.otp_codes') IS NULL THEN
          RAISE EXCEPTION
            'otp_codes table does not exist. Run earlier migrations first.';
        END IF;

        IF NOT EXISTS (
          SELECT 1
          FROM information_schema.columns
          WHERE table_schema = 'public'
            AND table_name = 'otp_codes'
            AND column_name = 'purpose'
        ) THEN
          ALTER TABLE "otp_codes"
            ADD COLUMN "purpose" varchar(64) NOT NULL DEFAULT 'register';
        ELSE
          -- Repair legacy rows before enforcing NOT NULL.
          UPDATE "otp_codes"
          SET "purpose" = 'register'
          WHERE "purpose" IS NULL
             OR btrim("purpose"::text) = '';

          ALTER TABLE "otp_codes"
            ALTER COLUMN "purpose" TYPE varchar(64)
            USING "purpose"::varchar(64);

          ALTER TABLE "otp_codes"
            ALTER COLUMN "purpose" SET DEFAULT 'register';

          ALTER TABLE "otp_codes"
            ALTER COLUMN "purpose" SET NOT NULL;
        END IF;
      END
      $$;
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    const rows = await queryRunner.query(`
      SELECT COUNT(*)::int AS count
      FROM "otp_codes"
      WHERE char_length("purpose") > 20
    `);

    if (Number(rows?.[0]?.count || 0) > 0) {
      throw new Error(
        'Cannot shrink otp_codes.purpose to varchar(20): values longer than 20 characters exist.',
      );
    }

    await queryRunner.query(`
      ALTER TABLE "otp_codes"
        ALTER COLUMN "purpose" DROP DEFAULT;

      ALTER TABLE "otp_codes"
        ALTER COLUMN "purpose" TYPE varchar(20)
        USING "purpose"::varchar(20);
    `);
  }
}
