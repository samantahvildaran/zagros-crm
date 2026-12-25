import { MigrationInterface, QueryRunner } from 'typeorm';

export class CampaignGrantSync1810000000000 implements MigrationInterface {
  name = 'CampaignGrantSync1810000000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "campaign_grants" (
        "id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        "userId" uuid NOT NULL,
        "campaignId" uuid NOT NULL,
        "grantKey" varchar(191) NOT NULL,
        "campaignKind" varchar(50) NOT NULL DEFAULT '',
        "rewardType" varchar(50) NOT NULL DEFAULT '',
        "rewardValue" varchar(100) NOT NULL DEFAULT '',
        "points" integer NOT NULL DEFAULT 0,
        "amount" numeric(18,2) NOT NULL DEFAULT 0,
        "couponCode" varchar(64),
        "customerExternalId" varchar(64),
        "grantedAt" timestamptz NOT NULL,
        "createdAt" timestamp NOT NULL DEFAULT now(),
        CONSTRAINT "uq_campaign_grants_user_key" UNIQUE ("userId", "grantKey")
      )
    `);
    await queryRunner.query(
      `CREATE INDEX IF NOT EXISTS "idx_campaign_grants_user_campaign" ON "campaign_grants" ("userId", "campaignId")`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE IF EXISTS "campaign_grants"`);
  }
}
