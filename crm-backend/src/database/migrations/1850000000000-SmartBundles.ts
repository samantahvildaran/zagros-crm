import { MigrationInterface, QueryRunner } from 'typeorm';
export class SmartBundles1850000000000 implements MigrationInterface {
  name = 'SmartBundles1850000000000';
  async up(q: QueryRunner) {
    await q.query(
      `CREATE TABLE IF NOT EXISTS "smart_bundles" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "userId" uuid NOT NULL, "sourceProductId" integer NOT NULL, "sourceProductName" varchar(255) NOT NULL, "bundledProducts" jsonb NOT NULL DEFAULT '[]'::jsonb, "status" varchar(20) NOT NULL DEFAULT 'active', "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "PK_smart_bundles" PRIMARY KEY ("id"))`,
    );
    await q.query(
      `CREATE INDEX IF NOT EXISTS "idx_smart_bundles_user_status" ON "smart_bundles" ("userId", "status")`,
    );
  }
  async down(q: QueryRunner) {
    await q.query(`DROP TABLE IF EXISTS "smart_bundles"`);
  }
}
