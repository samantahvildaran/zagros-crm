import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateMobileCallLogs2420000000000 implements MigrationInterface {
  name = 'CreateMobileCallLogs2420000000000';

  async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `DO $$ BEGIN CREATE TYPE "mobile_call_logs_direction_enum" AS ENUM ('incoming','outgoing'); EXCEPTION WHEN duplicate_object THEN null; END $$`,
    );
    await queryRunner.query(
      `DO $$ BEGIN CREATE TYPE "mobile_call_logs_status_enum" AS ENUM ('answered','missed','rejected','busy','failed','canceled'); EXCEPTION WHEN duplicate_object THEN null; END $$`,
    );
    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "mobile_call_logs" (
        "id" uuid NOT NULL DEFAULT uuid_generate_v4(),
        "userId" uuid NOT NULL,
        "customerId" uuid,
        "phoneNumber" varchar(20) NOT NULL,
        "direction" "mobile_call_logs_direction_enum" NOT NULL,
        "status" "mobile_call_logs_status_enum" NOT NULL,
        "startedAt" timestamptz NOT NULL,
        "endedAt" timestamptz,
        "durationSeconds" integer NOT NULL DEFAULT 0,
        "deviceCallId" varchar(120),
        "simSlot" smallint,
        "phoneAccountId" varchar(120),
        "note" text,
        "source" varchar(30) NOT NULL DEFAULT 'android',
        "metadata" jsonb,
        "createdAt" timestamptz NOT NULL DEFAULT now(),
        "updatedAt" timestamptz NOT NULL DEFAULT now(),
        CONSTRAINT "PK_mobile_call_logs" PRIMARY KEY ("id"),
        CONSTRAINT "CHK_mobile_call_logs_duration" CHECK ("durationSeconds" >= 0),
        CONSTRAINT "FK_mobile_call_logs_user" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE,
        CONSTRAINT "FK_mobile_call_logs_customer" FOREIGN KEY ("customerId") REFERENCES "customers"("id") ON DELETE SET NULL
      )`);
    await queryRunner.query(
      `CREATE INDEX IF NOT EXISTS "idx_mobile_call_logs_user_started" ON "mobile_call_logs" ("userId", "startedAt" DESC)`,
    );
    await queryRunner.query(
      `CREATE INDEX IF NOT EXISTS "idx_mobile_call_logs_customer" ON "mobile_call_logs" ("customerId")`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX IF NOT EXISTS "uq_mobile_call_logs_user_device_call" ON "mobile_call_logs" ("userId", "deviceCallId") WHERE "deviceCallId" IS NOT NULL`,
    );
  }

  async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE IF EXISTS "mobile_call_logs"`);
    await queryRunner.query(
      `DROP TYPE IF EXISTS "mobile_call_logs_status_enum"`,
    );
    await queryRunner.query(
      `DROP TYPE IF EXISTS "mobile_call_logs_direction_enum"`,
    );
  }
}
