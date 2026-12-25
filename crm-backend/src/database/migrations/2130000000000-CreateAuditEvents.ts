import { MigrationInterface, QueryRunner } from 'typeorm';
export class CreateAuditEvents2130000000000 implements MigrationInterface {
  name = 'CreateAuditEvents2130000000000';
  async up(q: QueryRunner) {
    await q.query(
      `CREATE TABLE IF NOT EXISTS "audit_events" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "actorId" uuid, "action" varchar(40) NOT NULL, "resourceType" varchar(40) NOT NULL, "resourceId" uuid, "metadata" jsonb NOT NULL DEFAULT '{}', "createdAt" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "PK_audit_events" PRIMARY KEY ("id"))`,
    );
    await q.query(
      `CREATE INDEX IF NOT EXISTS "idx_audit_actor_created" ON "audit_events" ("actorId", "createdAt")`,
    );
    await q.query(
      `CREATE INDEX IF NOT EXISTS "idx_audit_resource" ON "audit_events" ("resourceType", "resourceId", "createdAt")`,
    );
  }
  async down(q: QueryRunner) {
    await q.query(`DROP TABLE IF EXISTS "audit_events"`);
  }
}
