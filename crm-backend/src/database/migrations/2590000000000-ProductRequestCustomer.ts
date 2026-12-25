import { MigrationInterface, QueryRunner } from 'typeorm';
export class ProductRequestCustomer2590000000000 implements MigrationInterface {
  name = 'ProductRequestCustomer2590000000000';
  async up(q: QueryRunner) { await q.query(`ALTER TABLE "product_requests" ADD COLUMN IF NOT EXISTS "customerId" uuid`); await q.query(`ALTER TABLE "product_requests" ADD COLUMN IF NOT EXISTS "customerName" varchar(200) NOT NULL DEFAULT ''`); }
  async down(q: QueryRunner) { await q.query(`ALTER TABLE "product_requests" DROP COLUMN IF EXISTS "customerId"`); await q.query(`ALTER TABLE "product_requests" DROP COLUMN IF EXISTS "customerName"`); }
}
