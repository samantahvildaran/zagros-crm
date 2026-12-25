import { MigrationInterface, QueryRunner } from 'typeorm';

export class ExpandOtpPurpose2620000000000 implements MigrationInterface {
  name = 'ExpandOtpPurpose2620000000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE "otp_codes"
      ALTER COLUMN "purpose" TYPE varchar(64)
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
      ALTER COLUMN "purpose" TYPE varchar(20)
    `);
  }
}
