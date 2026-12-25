import { MigrationInterface, QueryRunner } from 'typeorm';

export class DropProductRequestVehicleWeight2460000000000 implements MigrationInterface {
  name = 'DropProductRequestVehicleWeight2460000000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "product_requests" DROP COLUMN IF EXISTS "vehicleWeight"`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "product_requests" ADD COLUMN IF NOT EXISTS "vehicleWeight" numeric DEFAULT 0`,
    );
  }
}
