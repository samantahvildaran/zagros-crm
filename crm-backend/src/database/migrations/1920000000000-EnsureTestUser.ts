import { MigrationInterface, QueryRunner } from 'typeorm';

/** Creates/repairs the VPS test account without storing a plaintext password. */
export class EnsureTestUser1920000000000 implements MigrationInterface {
  name = 'EnsureTestUser1920000000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      INSERT INTO "users"
        ("firstName", "familyName", "username", "password", "mobile",
         "mobileValidated", "planId", "paymentStatus", "status", "planPrice",
         "planStartDate", "createdAt", "updatedAt")
      SELECT
        'Zagros', 'Rayan', 'Zagrosrayan',
        '$2b$10$F2RbrqLYIWt463vFhNco9u2G3eh/ThkHcy7AM3HzVo4x4VZzPLcoy',
        '98009800', true, p.id, 'paid', 'active', 0, now(), now(), now()
      FROM (SELECT id FROM "plans" ORDER BY id ASC LIMIT 1) p
      WHERE NOT EXISTS (
        SELECT 1 FROM "users" WHERE LOWER("username") = LOWER('Zagrosrayan')
      )
    `);

    await queryRunner.query(`
      UPDATE "users"
      SET "password" = '$2b$10$F2RbrqLYIWt463vFhNco9u2G3eh/ThkHcy7AM3HzVo4x4VZzPLcoy',
          "status" = 'active', "mobileValidated" = true, "updatedAt" = now()
      WHERE LOWER("username") = LOWER('Zagrosrayan')
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `DELETE FROM "users" WHERE LOWER("username") = LOWER('Zagrosrayan')`,
    );
  }
}
