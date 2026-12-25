import { MigrationInterface, QueryRunner } from 'typeorm';

export class InitialSchema1700000000000 implements MigrationInterface {
  name = 'InitialSchema1700000000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
            CREATE TYPE "public"."plans_status_enum" AS ENUM('active', 'inactive')
        `);
    await queryRunner.query(`
            CREATE TABLE "plans" (
                "id" SERIAL NOT NULL,
                "name" character varying NOT NULL,
                "slug" character varying NOT NULL,
                "monthlyPrice" numeric NOT NULL,
                "yearlyPrice" numeric NOT NULL DEFAULT '0',
                "discountPrice" numeric NOT NULL DEFAULT '0',
                "durationDays" integer NOT NULL,
                "description" text NOT NULL,
                "features" jsonb NOT NULL,
                "allowedMenus" jsonb,
                "color" character varying,
                "icon" character varying,
                "status" "public"."plans_status_enum" NOT NULL DEFAULT 'active',
                "sortOrder" integer NOT NULL DEFAULT '0',
                "maxBusinesses" integer NOT NULL DEFAULT '5',
                "userCount" integer NOT NULL DEFAULT '0',
                "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
                "updatedAt" TIMESTAMP NOT NULL DEFAULT now(),
                CONSTRAINT "UQ_e7b71bb444e74ee067df057397e" UNIQUE ("slug"),
                CONSTRAINT "PK_3720521a81c7c24fe9b7202ba61" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE TYPE "public"."orders_status_enum" AS ENUM(
                'pending',
                'processing',
                'on-hold',
                'completed',
                'cancelled',
                'refunded',
                'failed',
                'draft',
                'checkout-draft',
                'trash'
            )
        `);
    await queryRunner.query(`
            CREATE TABLE "orders" (
                "id" uuid NOT NULL DEFAULT uuid_generate_v4(),
                "wpOrderId" integer NOT NULL,
                "orderNumber" character varying(50),
                "status" "public"."orders_status_enum" NOT NULL DEFAULT 'pending',
                "total" numeric(15, 2) NOT NULL DEFAULT '0',
                "discount" numeric(15, 2) NOT NULL DEFAULT '0',
                "shipping" numeric(15, 2) NOT NULL DEFAULT '0',
                "currency" character varying(10) NOT NULL DEFAULT 'IRT',
                "paymentMethod" character varying(50),
                "items" jsonb,
                "billingAddress" jsonb,
                "shippingAddress" jsonb,
                "dateCreated" TIMESTAMP NOT NULL,
                "dateCompleted" TIMESTAMP,
                "customerId" uuid,
                "wpCustomerId" integer,
                "loyaltyPointsUsed" integer NOT NULL DEFAULT '0',
                "loyaltyDiscountAmount" numeric(15, 2) NOT NULL DEFAULT '0',
                "loyaltyPointsEarned" integer NOT NULL DEFAULT '0',
                "loyaltyMemberCode" character varying(50),
                "loyaltyCustomerMobile" character varying(20),
                "loyaltyProcessed" boolean NOT NULL DEFAULT false,
                "userId" uuid NOT NULL,
                "sourceUpdatedAt" TIMESTAMP WITH TIME ZONE,
                "lastSeenAt" TIMESTAMP WITH TIME ZONE,
                "sourceDeletedAt" TIMESTAMP WITH TIME ZONE,
                "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
                "updatedAt" TIMESTAMP NOT NULL DEFAULT now(),
                CONSTRAINT "PK_710e2d4957aa5878dfe94e4ac2f" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE INDEX "idx_orders_user_seen" ON "orders" ("userId", "lastSeenAt")
        `);
    await queryRunner.query(`
            CREATE INDEX "idx_orders_user_updated" ON "orders" ("userId", "sourceUpdatedAt")
        `);
    await queryRunner.query(`
            CREATE UNIQUE INDEX "uq_orders_user_wp_order" ON "orders" ("userId", "wpOrderId")
        `);
    await queryRunner.query(`
            CREATE INDEX "idx_orders_loyaltyMemberCode" ON "orders" ("loyaltyMemberCode")
        `);
    await queryRunner.query(`
            CREATE INDEX "idx_orders_dateCreated" ON "orders" ("dateCreated")
        `);
    await queryRunner.query(`
            CREATE INDEX "idx_orders_createdAt" ON "orders" ("createdAt")
        `);
    await queryRunner.query(`
            CREATE INDEX "idx_orders_status" ON "orders" ("status")
        `);
    await queryRunner.query(`
            CREATE INDEX "idx_orders_userId" ON "orders" ("userId")
        `);
    await queryRunner.query(`
            CREATE INDEX "idx_orders_customerId" ON "orders" ("customerId")
        `);
    await queryRunner.query(`
            CREATE INDEX "idx_orders_wpOrderId" ON "orders" ("wpOrderId")
        `);
    await queryRunner.query(`
            CREATE TABLE "customers" (
                "id" uuid NOT NULL DEFAULT uuid_generate_v4(),
                "wpCustomerId" integer,
                "wpUserId" integer,
                "firstName" character varying(100) NOT NULL DEFAULT '',
                "lastName" character varying(100) NOT NULL DEFAULT '',
                "email" character varying(150),
                "phone" character varying(20),
                "dateOfBirth" date,
                "province" character varying(100),
                "city" character varying(100),
                "address" text,
                "postalCode" character varying(10),
                "totalSpent" numeric(15, 2) NOT NULL DEFAULT '0',
                "orderCount" integer NOT NULL DEFAULT '0',
                "lastOrderAt" TIMESTAMP,
                "firstOrderAt" TIMESTAMP,
                "loyaltyPoints" integer NOT NULL DEFAULT '0',
                "loyaltyTier" character varying(50),
                "isMember" boolean NOT NULL DEFAULT false,
                "memberCode" character varying(50),
                "loyaltyLevel" character varying(50),
                "totalPoints" integer NOT NULL DEFAULT '0',
                "usablePoints" integer NOT NULL DEFAULT '0',
                "walletBalance" numeric(15, 2) NOT NULL DEFAULT '0',
                "walletDeposit" numeric(15, 2) NOT NULL DEFAULT '0',
                "walletWithdraw" numeric(15, 2) NOT NULL DEFAULT '0',
                "loyaltyCashbackBalance" numeric(15, 2) NOT NULL DEFAULT '0',
                "joinedAt" TIMESTAMP,
                "loyaltyLastOrderAt" TIMESTAMP,
                "storageType" character varying(20),
                "isActive" boolean NOT NULL DEFAULT true,
                "metadata" jsonb,
                "userId" uuid NOT NULL,
                "sourceUpdatedAt" TIMESTAMP WITH TIME ZONE,
                "lastSeenAt" TIMESTAMP WITH TIME ZONE,
                "sourceDeletedAt" TIMESTAMP WITH TIME ZONE,
                "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
                "updatedAt" TIMESTAMP NOT NULL DEFAULT now(),
                CONSTRAINT "PK_133ec679a801fab5e070f73d3ea" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE INDEX "idx_customers_user_seen" ON "customers" ("userId", "lastSeenAt")
        `);
    await queryRunner.query(`
            CREATE INDEX "idx_customers_user_updated" ON "customers" ("userId", "sourceUpdatedAt")
        `);
    await queryRunner.query(`
            CREATE UNIQUE INDEX "uq_customers_user_wp_customer" ON "customers" ("userId", "wpCustomerId")
        `);
    await queryRunner.query(`
            CREATE INDEX "idx_customers_isMember" ON "customers" ("isMember")
        `);
    await queryRunner.query(`
            CREATE INDEX "idx_customers_memberCode" ON "customers" ("memberCode")
        `);
    await queryRunner.query(`
            CREATE INDEX "idx_customers_createdAt" ON "customers" ("createdAt")
        `);
    await queryRunner.query(`
            CREATE INDEX "idx_customers_wpUserId" ON "customers" ("wpUserId")
        `);
    await queryRunner.query(`
            CREATE INDEX "idx_customers_wpCustomerId" ON "customers" ("wpCustomerId")
        `);
    await queryRunner.query(`
            CREATE INDEX "idx_customers_userId" ON "customers" ("userId")
        `);
    await queryRunner.query(`
            CREATE INDEX "idx_customers_phone" ON "customers" ("phone")
        `);
    await queryRunner.query(`
            CREATE INDEX "idx_customers_email" ON "customers" ("email")
        `);
    await queryRunner.query(`
            CREATE TYPE "public"."users_persontype_enum" AS ENUM('real', 'legal')
        `);
    await queryRunner.query(`
            CREATE TYPE "public"."users_billingcycle_enum" AS ENUM('monthly', 'yearly')
        `);
    await queryRunner.query(`
            CREATE TYPE "public"."users_paymentstatus_enum" AS ENUM('pending', 'paid', 'failed', 'expired')
        `);
    await queryRunner.query(`
            CREATE TYPE "public"."users_status_enum" AS ENUM('active', 'inactive', 'banned')
        `);
    await queryRunner.query(`
            CREATE TABLE "users" (
                "id" uuid NOT NULL DEFAULT uuid_generate_v4(),
                "referredByUserId" uuid,
                "firstName" character varying(50) NOT NULL,
                "familyName" character varying(50) NOT NULL,
                "username" character varying(30),
                "password" character varying NOT NULL,
                "mobile" character varying(11) NOT NULL,
                "email" character varying(100),
                "mobileValidated" boolean NOT NULL DEFAULT false,
                "personType" "public"."users_persontype_enum" NOT NULL DEFAULT 'real',
                "companyNationalId" character varying(11),
                "registrationNumber" character varying(50),
                "companyPhone" character varying(20),
                "postalCode" character varying(10),
                "companyName" character varying(100),
                "companyProvince" character varying(50),
                "companyCity" character varying(50),
                "companyAddress" text,
                "nationalCode" character varying(10),
                "birthDay" character varying(2),
                "birthMonth" character varying(2),
                "birthYear" character varying(4),
                "businessName" character varying(100),
                "businessType" character varying(50),
                "businessActivity" character varying(50),
                "province" character varying(50),
                "city" character varying(50),
                "homeAddress" text,
                "invoiceContact" character varying(20) NOT NULL DEFAULT 'default',
                "planId" integer NOT NULL,
                "billingCycle" "public"."users_billingcycle_enum" NOT NULL DEFAULT 'monthly',
                "paymentStatus" "public"."users_paymentstatus_enum" NOT NULL DEFAULT 'pending',
                "planStartDate" TIMESTAMP,
                "planEndDate" TIMESTAMP,
                "planPrice" numeric NOT NULL DEFAULT '0',
                "transactionId" character varying,
                "status" "public"."users_status_enum" NOT NULL DEFAULT 'active',
                "refreshToken" character varying,
                "otpCode" character varying,
                "otpExpiresAt" TIMESTAMP,
                "lastLoginAt" TIMESTAMP,
                "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
                "updatedAt" TIMESTAMP NOT NULL DEFAULT now(),
                "walletBalance" numeric(15, 2) NOT NULL DEFAULT '0',
                "smsBalance" numeric(15, 2) NOT NULL DEFAULT '0',
                "aiCreditBalance" numeric(15, 2) NOT NULL DEFAULT '0',
                "avatar" character varying,
                "hasUsedDemoPlan" boolean NOT NULL DEFAULT false,
                "siteChangeCount" integer NOT NULL DEFAULT '0',
                "lastConnectedDomain" character varying(255),
                CONSTRAINT "UQ_d376a9f93bba651f32a2c03a7d3" UNIQUE ("mobile"),
                CONSTRAINT "UQ_97672ac88f789774dd47f7c8be3" UNIQUE ("email"),
                CONSTRAINT "UQ_75f13c761a61bce4c500440b542" UNIQUE ("companyNationalId"),
                CONSTRAINT "UQ_93edaf5ddd196f09a1669400828" UNIQUE ("registrationNumber"),
                CONSTRAINT "UQ_481533ecb1817295e3b7f13bcfa" UNIQUE ("companyPhone"),
                CONSTRAINT "UQ_45a25b239c3f59c2d229ac006a0" UNIQUE ("postalCode"),
                CONSTRAINT "PK_a3ffb1c0c8416b9fc6f907b7433" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE INDEX "IDX_3676155292d72c67cd4e090514" ON "users" ("status")
        `);
    await queryRunner.query(`
            CREATE INDEX "IDX_97672ac88f789774dd47f7c8be" ON "users" ("email")
        `);
    await queryRunner.query(`
            CREATE INDEX "IDX_d376a9f93bba651f32a2c03a7d" ON "users" ("mobile")
        `);
    await queryRunner.query(`
            CREATE INDEX "IDX_fe0bb3f6520ee0469504521e71" ON "users" ("username")
        `);
    await queryRunner.query(`
            CREATE TYPE "public"."wallet_transactions_type_enum" AS ENUM('charge', 'withdraw', 'purchase', 'refund')
        `);
    await queryRunner.query(`
            CREATE TABLE "wallet_transactions" (
                "id" uuid NOT NULL DEFAULT uuid_generate_v4(),
                "userId" uuid NOT NULL,
                "amount" numeric(15, 2) NOT NULL,
                "type" "public"."wallet_transactions_type_enum" NOT NULL,
                "description" text,
                "balanceAfter" numeric(15, 2) NOT NULL DEFAULT '0',
                "transactionId" character varying(64),
                "trackingCode" character varying(32),
                "bank" character varying(64),
                "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
                CONSTRAINT "PK_5120f131bde2cda940ec1a621db" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE INDEX "IDX_024b4f997d0265a77d3b2f807b" ON "wallet_transactions" ("createdAt")
        `);
    await queryRunner.query(`
            CREATE INDEX "IDX_69454773f1e666a14c6a953935" ON "wallet_transactions" ("userId")
        `);
    await queryRunner.query(`
            CREATE TABLE "sync_states" (
                "id" uuid NOT NULL DEFAULT uuid_generate_v4(),
                "apiTokenId" uuid NOT NULL,
                "userId" uuid NOT NULL,
                "entityType" character varying(20) NOT NULL,
                "checkpoint" TIMESTAMP WITH TIME ZONE,
                "cursor" character varying(255),
                "lastSuccessfulSyncAt" TIMESTAMP WITH TIME ZONE,
                "lastFullReconciliationAt" TIMESTAMP WITH TIME ZONE,
                "updatedAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
                CONSTRAINT "PK_805def8a22b06b98ed3ab32db31" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE INDEX "IDX_28888a80cd2ce92297a02df84d" ON "sync_states" ("apiTokenId")
        `);
    await queryRunner.query(`
            CREATE INDEX "IDX_cb597f231a2e5d0c3fff1337df" ON "sync_states" ("userId")
        `);
    await queryRunner.query(`
            CREATE UNIQUE INDEX "uq_sync_states_site_entity" ON "sync_states" ("apiTokenId", "entityType")
        `);
    await queryRunner.query(`
            CREATE TYPE "public"."sms_transactions_type_enum" AS ENUM('charge', 'usage')
        `);
    await queryRunner.query(`
            CREATE TABLE "sms_transactions" (
                "id" uuid NOT NULL DEFAULT uuid_generate_v4(),
                "userId" uuid NOT NULL,
                "amount" numeric(15, 2) NOT NULL,
                "type" "public"."sms_transactions_type_enum" NOT NULL,
                "description" text,
                "balanceAfter" numeric(15, 2) NOT NULL DEFAULT '0',
                "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
                CONSTRAINT "PK_c15edf750aa25c4c3aabaa9ddd6" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE INDEX "IDX_5512a5d16b83d1a7ffb11503c2" ON "sms_transactions" ("createdAt")
        `);
    await queryRunner.query(`
            CREATE INDEX "IDX_c46378e1682e234b236cd964bf" ON "sms_transactions" ("userId")
        `);
    await queryRunner.query(`
            CREATE TABLE "sync_runs" (
                "id" uuid NOT NULL DEFAULT uuid_generate_v4(),
                "apiTokenId" uuid NOT NULL,
                "userId" uuid NOT NULL,
                "status" character varying(20) NOT NULL DEFAULT 'queued',
                "jobId" character varying(100),
                "startedAt" TIMESTAMP WITH TIME ZONE,
                "completedAt" TIMESTAMP WITH TIME ZONE,
                "counters" jsonb NOT NULL DEFAULT '{}',
                "error" text,
                "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
                "updatedAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
                CONSTRAINT "PK_adf13fff41a683b3b991fb90b11" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE INDEX "idx_sync_runs_status_created" ON "sync_runs" ("status", "createdAt")
        `);
    await queryRunner.query(`
            CREATE INDEX "idx_sync_runs_site_created" ON "sync_runs" ("apiTokenId", "createdAt")
        `);
    await queryRunner.query(`
            CREATE TABLE "otp_codes" (
                "id" uuid NOT NULL DEFAULT uuid_generate_v4(),
                "mobile" character varying(11) NOT NULL,
                "code" character varying(4) NOT NULL,
                "purpose" character varying(20) NOT NULL,
                "expiresAt" TIMESTAMP NOT NULL,
                "used" boolean NOT NULL DEFAULT false,
                "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
                CONSTRAINT "PK_9d0487965ac1837d57fec4d6a26" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE INDEX "IDX_041d2913194431049c96fbd236" ON "otp_codes" ("mobile", "purpose", "used")
        `);
    await queryRunner.query(`
            CREATE INDEX "IDX_16b7f6828ad7384479545ad9ad" ON "otp_codes" ("mobile")
        `);
    await queryRunner.query(`
            CREATE TYPE "public"."bank_cards_status_enum" AS ENUM('pending', 'verified', 'rejected')
        `);
    await queryRunner.query(`
            CREATE TABLE "bank_cards" (
                "id" uuid NOT NULL DEFAULT uuid_generate_v4(),
                "userId" uuid NOT NULL,
                "bankKey" character varying(32) NOT NULL,
                "bank" character varying(128) NOT NULL,
                "cardNumber" character varying(32) NOT NULL,
                "accountNumber" character varying(32),
                "sheba" character varying(32),
                "mobile" character varying(11) NOT NULL,
                "nationalId" character varying(10) NOT NULL,
                "status" "public"."bank_cards_status_enum" NOT NULL DEFAULT 'pending',
                "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
                CONSTRAINT "PK_1fce641a809c455751dbebc8d01" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE INDEX "IDX_aa293113503ae2172047740f2a" ON "bank_cards" ("userId")
        `);
    await queryRunner.query(`
            CREATE TYPE "public"."ai_credit_transactions_type_enum" AS ENUM('charge', 'usage', 'adjustment', 'refund')
        `);
    await queryRunner.query(`
            CREATE TABLE "ai_credit_transactions" (
                "id" uuid NOT NULL DEFAULT uuid_generate_v4(),
                "userId" uuid NOT NULL,
                "type" "public"."ai_credit_transactions_type_enum" NOT NULL,
                "amount" numeric(15, 2) NOT NULL,
                "balanceAfter" numeric(15, 2) NOT NULL,
                "usdAmount" numeric(18, 8) NOT NULL DEFAULT '0',
                "usdRate" integer NOT NULL DEFAULT '0',
                "promptTokens" integer NOT NULL DEFAULT '0',
                "completionTokens" integer NOT NULL DEFAULT '0',
                "model" character varying(64),
                "referenceId" character varying(64),
                "description" text,
                "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
                CONSTRAINT "PK_32f28848489fa4938ef2e4e4642" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE INDEX "IDX_beef7a96234dba336720284bf5" ON "ai_credit_transactions" ("referenceId")
        `);
    await queryRunner.query(`
            CREATE INDEX "IDX_189d42c80d4b1803a3cc23a547" ON "ai_credit_transactions" ("createdAt")
        `);
    await queryRunner.query(`
            CREATE INDEX "IDX_fdd35c31ef8ff88aa99ac0c64f" ON "ai_credit_transactions" ("userId")
        `);
    await queryRunner.query(`
            CREATE TABLE "security_nonces" (
                "id" uuid NOT NULL DEFAULT uuid_generate_v4(),
                "nonce" character varying NOT NULL,
                "userId" character varying NOT NULL,
                "expiresAt" TIMESTAMP NOT NULL,
                "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
                CONSTRAINT "UQ_c4ffff39c9d825556e33f4caf9d" UNIQUE ("nonce"),
                CONSTRAINT "PK_25b2515d5374fb48b8744828cce" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE INDEX "IDX_5e2c05947f24510da6fa395ba7" ON "security_nonces" ("expiresAt")
        `);
    await queryRunner.query(`
            CREATE INDEX "IDX_c4ffff39c9d825556e33f4caf9" ON "security_nonces" ("nonce")
        `);
    await queryRunner.query(`
            CREATE TABLE "products" (
                "id" uuid NOT NULL DEFAULT uuid_generate_v4(),
                "wpProductId" integer NOT NULL,
                "name" character varying(200) NOT NULL,
                "sku" character varying(100),
                "description" text,
                "price" numeric(15, 2) NOT NULL DEFAULT '0',
                "regularPrice" numeric(15, 2) NOT NULL DEFAULT '0',
                "salePrice" numeric(15, 2) NOT NULL DEFAULT '0',
                "stockQuantity" integer NOT NULL DEFAULT '0',
                "stockStatus" character varying(50),
                "categories" text,
                "tags" text,
                "images" text,
                "mainImage" character varying(500),
                "isActive" boolean NOT NULL DEFAULT true,
                "totalSales" integer NOT NULL DEFAULT '0',
                "totalRevenue" numeric(15, 2) NOT NULL DEFAULT '0',
                "purchasePoints" integer NOT NULL DEFAULT '0',
                "metadata" jsonb,
                "userId" uuid NOT NULL,
                "sourceUpdatedAt" TIMESTAMP WITH TIME ZONE,
                "lastSeenAt" TIMESTAMP WITH TIME ZONE,
                "sourceDeletedAt" TIMESTAMP WITH TIME ZONE,
                "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
                "updatedAt" TIMESTAMP NOT NULL DEFAULT now(),
                CONSTRAINT "PK_0806c755e0aca124e67c0cf6d7d" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE INDEX "idx_products_createdAt" ON "products" ("createdAt")
        `);
    await queryRunner.query(`
            CREATE INDEX "idx_products_user_seen" ON "products" ("userId", "lastSeenAt")
        `);
    await queryRunner.query(`
            CREATE INDEX "idx_products_user_updated" ON "products" ("userId", "sourceUpdatedAt")
        `);
    await queryRunner.query(`
            CREATE UNIQUE INDEX "uq_products_user_wp_product" ON "products" ("userId", "wpProductId")
        `);
    await queryRunner.query(`
            CREATE TABLE "site_keys" (
                "id" uuid NOT NULL DEFAULT uuid_generate_v4(),
                "domain" character varying NOT NULL,
                "publicKey" text,
                "aesKey" text,
                "verified" boolean NOT NULL DEFAULT false,
                "userId" character varying,
                "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
                "updatedAt" TIMESTAMP NOT NULL DEFAULT now(),
                CONSTRAINT "UQ_e89a12d773ec442b0c3e6743800" UNIQUE ("domain"),
                CONSTRAINT "PK_bae12fca8759496669088974738" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE TABLE "sms_opt_outs" (
                "id" uuid NOT NULL DEFAULT uuid_generate_v4(),
                "userId" uuid NOT NULL,
                "mobile" character varying(20) NOT NULL,
                "reason" character varying(30) NOT NULL DEFAULT 'customer_request',
                "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
                CONSTRAINT "PK_cb72daa612e8f61d5c506461bfb" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE UNIQUE INDEX "IDX_f41fa1e1c9b256dd2a7b359412" ON "sms_opt_outs" ("userId", "mobile")
        `);
    await queryRunner.query(`
            CREATE TABLE "message_recipients" (
                "id" uuid NOT NULL DEFAULT uuid_generate_v4(),
                "userId" uuid NOT NULL,
                "campaignId" uuid NOT NULL,
                "customerExternalId" character varying(64),
                "mobile" character varying(20) NOT NULL,
                "status" character varying(20) NOT NULL DEFAULT 'pending',
                "lastError" text,
                "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
                CONSTRAINT "PK_e402cb51e37423da8d8a94cb3e0" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE INDEX "IDX_f12d2ff82dd746ae19d53a1fce" ON "message_recipients" ("userId", "mobile")
        `);
    await queryRunner.query(`
            CREATE INDEX "IDX_49c035f688e9c74e11f7cb8b84" ON "message_recipients" ("userId", "campaignId")
        `);
    await queryRunner.query(`
            CREATE TABLE "marketing_settings" (
                "id" uuid NOT NULL DEFAULT uuid_generate_v4(),
                "userId" uuid NOT NULL,
                "key" character varying(80) NOT NULL,
                "value" jsonb NOT NULL DEFAULT '{}',
                "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
                "updatedAt" TIMESTAMP NOT NULL DEFAULT now(),
                CONSTRAINT "PK_40a2be80d7fd189c1ec8c4918e6" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE UNIQUE INDEX "IDX_f0b115429a04bd967a4733fff8" ON "marketing_settings" ("userId", "key")
        `);
    await queryRunner.query(`
            CREATE TABLE "message_delivery_attempts" (
                "id" uuid NOT NULL DEFAULT uuid_generate_v4(),
                "recipientId" uuid NOT NULL,
                "attemptNumber" integer NOT NULL,
                "status" character varying(20) NOT NULL,
                "providerResponse" jsonb,
                "providerMessageId" character varying(120),
                "attemptedAt" TIMESTAMP NOT NULL DEFAULT now(),
                CONSTRAINT "PK_84f7f1fb9cc00f1b506e2815f1e" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE UNIQUE INDEX "IDX_9ed71ecded0372e6b24f0495fd" ON "message_delivery_attempts" ("recipientId", "attemptNumber")
        `);
    await queryRunner.query(`
            CREATE TABLE "message_campaigns" (
                "id" uuid NOT NULL DEFAULT uuid_generate_v4(),
                "userId" uuid NOT NULL,
                "title" character varying(180) NOT NULL,
                "body" text NOT NULL,
                "status" character varying(20) NOT NULL DEFAULT 'draft',
                "audienceFilter" jsonb NOT NULL DEFAULT '{}',
                "scheduledAt" TIMESTAMP,
                "recipientCount" integer NOT NULL DEFAULT '0',
                "costPreview" numeric(18, 2) NOT NULL DEFAULT '0',
                "idempotencyKey" character varying(80) NOT NULL,
                "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
                "updatedAt" TIMESTAMP NOT NULL DEFAULT now(),
                CONSTRAINT "PK_183946228582c5f18c02f7b6775" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE UNIQUE INDEX "IDX_ff1d49d89b22a64701e5c19476" ON "message_campaigns" ("userId", "idempotencyKey")
        `);
    await queryRunner.query(`
            CREATE INDEX "IDX_2bd2a5fe2c7f3106478ec5ee15" ON "message_campaigns" ("userId", "status")
        `);
    await queryRunner.query(`
            CREATE TYPE "public"."loyalty_tier_rewards_type_enum" AS ENUM('cashback', 'free_shipping', 'discount')
        `);
    await queryRunner.query(`
            CREATE TABLE "loyalty_tier_rewards" (
                "id" uuid NOT NULL DEFAULT uuid_generate_v4(),
                "tierId" uuid NOT NULL,
                "type" "public"."loyalty_tier_rewards_type_enum" NOT NULL,
                "value" numeric(5, 2),
                "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
                CONSTRAINT "PK_2d66329711819462171eafbceeb" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE INDEX "IDX_8a9f52cf386b267dde32d1fbad" ON "loyalty_tier_rewards" ("tierId")
        `);
    await queryRunner.query(`
            CREATE TABLE "loyalty_tiers" (
                "id" uuid NOT NULL DEFAULT uuid_generate_v4(),
                "name" character varying(100) NOT NULL,
                "fromPoints" integer NOT NULL DEFAULT '0',
                "toPoints" integer NOT NULL DEFAULT '0',
                "isActive" boolean NOT NULL DEFAULT true,
                "priority" integer NOT NULL DEFAULT '0',
                "userId" uuid NOT NULL,
                "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
                "updatedAt" TIMESTAMP NOT NULL DEFAULT now(),
                CONSTRAINT "PK_a669fdbbbe951b211e403c977a6" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE INDEX "IDX_8c77a79142dda72e2bafa19964" ON "loyalty_tiers" ("userId", "fromPoints", "toPoints")
        `);
    await queryRunner.query(`
            CREATE INDEX "IDX_023565aab4a8131612209fe990" ON "loyalty_tiers" ("userId")
        `);
    await queryRunner.query(`
            CREATE TABLE "lottery_draws" (
                "id" uuid NOT NULL DEFAULT uuid_generate_v4(),
                "userId" uuid NOT NULL,
                "participants" jsonb NOT NULL,
                "winners" jsonb NOT NULL,
                "auditHash" character varying(128) NOT NULL,
                "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
                CONSTRAINT "PK_5727c5c27f9505317b03b602601" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE INDEX "IDX_28a5ea72d1978d445788dd3226" ON "lottery_draws" ("userId", "createdAt")
        `);
    await queryRunner.query(`
            CREATE TABLE "loyalty_settings" (
                "id" uuid NOT NULL DEFAULT uuid_generate_v4(),
                "userId" uuid NOT NULL,
                "pointValue" numeric(15, 2) NOT NULL DEFAULT '0',
                "pointsUnit" integer NOT NULL DEFAULT '1',
                "amountPerUnit" numeric(15, 2) NOT NULL DEFAULT '0',
                "currency" character varying(10) NOT NULL DEFAULT 'IRT',
                "isActive" boolean NOT NULL DEFAULT true,
                "earningEnabled" boolean NOT NULL DEFAULT true,
                "redeemEnabled" boolean NOT NULL DEFAULT true,
                "rankingPeriodDays" integer,
                "churnDays" integer NOT NULL DEFAULT '90',
                "deletedAt" TIMESTAMP,
                "metadata" jsonb,
                "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
                "updatedAt" TIMESTAMP NOT NULL DEFAULT now(),
                CONSTRAINT "REL_7fe4ecc72ddf906a73ee4f2359" UNIQUE ("userId"),
                CONSTRAINT "PK_7b34b83dba52e72aa5b9f9c8df3" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE UNIQUE INDEX "IDX_7fe4ecc72ddf906a73ee4f2359" ON "loyalty_settings" ("userId")
        `);
    await queryRunner.query(`
            CREATE TABLE "api_tokens" (
                "id" uuid NOT NULL DEFAULT uuid_generate_v4(),
                "token" text NOT NULL,
                "name" character varying(100) NOT NULL,
                "isActive" boolean NOT NULL DEFAULT true,
                "secretKey" character varying(64),
                "permissions" text,
                "allowedIps" text,
                "siteUrl" character varying(500),
                "siteName" character varying(500),
                "domain" character varying(255),
                "isHandshaked" boolean NOT NULL DEFAULT false,
                "lastHandshakeAt" TIMESTAMP,
                "handshakeData" jsonb,
                "lastUsedAt" TIMESTAMP,
                "expiresAt" TIMESTAMP,
                "metadata" jsonb,
                "userId" uuid NOT NULL,
                "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
                "updatedAt" TIMESTAMP NOT NULL DEFAULT now(),
                CONSTRAINT "UQ_01f4eacf4f2e7a4b4ce4000ce3d" UNIQUE ("token"),
                CONSTRAINT "PK_c587455266b5fa8dace7194caac" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE INDEX "idx_api_tokens_active" ON "api_tokens" ("isActive")
        `);
    await queryRunner.query(`
            CREATE INDEX "idx_api_tokens_siteUrl" ON "api_tokens" ("siteUrl")
        `);
    await queryRunner.query(`
            CREATE INDEX "idx_api_tokens_userId" ON "api_tokens" ("userId")
        `);
    await queryRunner.query(`
            CREATE INDEX "IDX_f465396d0ead150acf26625a93" ON "api_tokens" ("domain")
        `);
    await queryRunner.query(`
            CREATE INDEX "IDX_01f4eacf4f2e7a4b4ce4000ce3" ON "api_tokens" ("token")
        `);
    await queryRunner.query(`
            CREATE INDEX "IDX_8c130b6948c88f9fbb569fdc35" ON "api_tokens" ("isActive")
        `);
    await queryRunner.query(`
            CREATE INDEX "IDX_2a2ce819bd75cc0193bfb2692b" ON "api_tokens" ("userId")
        `);
    await queryRunner.query(`
            CREATE TABLE "intent_rules" (
                "id" uuid NOT NULL DEFAULT uuid_generate_v4(),
                "userId" uuid NOT NULL,
                "name" character varying(180) NOT NULL,
                "status" character varying(20) NOT NULL DEFAULT 'active',
                "signals" jsonb NOT NULL DEFAULT '{}',
                "configuration" jsonb NOT NULL DEFAULT '{}',
                "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
                "updatedAt" TIMESTAMP NOT NULL DEFAULT now(),
                CONSTRAINT "PK_e04c9bf08546b357573b18e8250" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE INDEX "IDX_ffe0a4203105cb3ee3c4fa8aec" ON "intent_rules" ("userId", "status")
        `);
    await queryRunner.query(`
            CREATE TABLE "intent_offers" (
                "id" uuid NOT NULL DEFAULT uuid_generate_v4(),
                "userId" uuid NOT NULL,
                "executionId" uuid NOT NULL,
                "customerId" uuid,
                "code" character varying(64) NOT NULL,
                "discountPercent" numeric(10, 2) NOT NULL,
                "expiresAt" TIMESTAMP WITH TIME ZONE NOT NULL,
                "status" character varying(20) NOT NULL DEFAULT 'pending',
                "metadata" jsonb NOT NULL DEFAULT '{}',
                "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
                "updatedAt" TIMESTAMP NOT NULL DEFAULT now(),
                CONSTRAINT "UQ_796b46187e9ac3d36e9897ed430" UNIQUE ("code"),
                CONSTRAINT "PK_f13b4e6267dc6b15afeed28fd6e" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE UNIQUE INDEX "IDX_e06a2eda55d0b977320ef43dd0" ON "intent_offers" ("userId", "executionId")
        `);
    await queryRunner.query(`
            CREATE TABLE "intent_executions" (
                "id" uuid NOT NULL DEFAULT uuid_generate_v4(),
                "userId" uuid NOT NULL,
                "ruleId" uuid NOT NULL,
                "customerId" uuid,
                "signal" character varying(40) NOT NULL,
                "status" character varying(20) NOT NULL DEFAULT 'eligible',
                "snapshot" jsonb NOT NULL DEFAULT '{}',
                "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
                CONSTRAINT "PK_fdc7092273be2628aa6ee659c5e" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE INDEX "IDX_d80d5194038c803599fde7dddf" ON "intent_executions" ("userId", "ruleId", "createdAt")
        `);
    await queryRunner.query(`
            CREATE TABLE "site_sessions" (
                "id" uuid NOT NULL DEFAULT uuid_generate_v4(),
                "userId" uuid NOT NULL,
                "visitorKey" character varying(100) NOT NULL,
                "customerId" uuid,
                "isMember" boolean NOT NULL DEFAULT false,
                "startedAt" TIMESTAMP WITH TIME ZONE NOT NULL,
                "lastSeenAt" TIMESTAMP WITH TIME ZONE NOT NULL,
                "durationSeconds" integer NOT NULL DEFAULT '0',
                "pageViews" integer NOT NULL DEFAULT '0',
                "metadata" jsonb,
                "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
                "updatedAt" TIMESTAMP NOT NULL DEFAULT now(),
                CONSTRAINT "PK_cafe94e7b0f82a9356246b097d9" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE INDEX "idx_site_sessions_ttl" ON "site_sessions" ("lastSeenAt")
        `);
    await queryRunner.query(`
            CREATE INDEX "idx_site_sessions_user_visitor" ON "site_sessions" ("userId", "visitorKey")
        `);
    await queryRunner.query(`
            CREATE INDEX "idx_site_sessions_user_last" ON "site_sessions" ("userId", "lastSeenAt")
        `);
    await queryRunner.query(`
            CREATE TABLE "order_line_items" (
                "id" uuid NOT NULL DEFAULT uuid_generate_v4(),
                "userId" uuid NOT NULL,
                "orderId" uuid NOT NULL,
                "wpOrderId" integer NOT NULL,
                "customerId" uuid,
                "wpProductId" integer,
                "productName" character varying(500) NOT NULL DEFAULT '',
                "quantity" integer NOT NULL DEFAULT '1',
                "lineTotal" numeric(15, 2) NOT NULL DEFAULT '0',
                "categories" text array,
                "orderedAt" TIMESTAMP NOT NULL,
                "orderStatus" character varying(50) NOT NULL,
                "isMemberOrder" boolean NOT NULL DEFAULT false,
                "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
                "updatedAt" TIMESTAMP NOT NULL DEFAULT now(),
                CONSTRAINT "PK_db9b7d91249f905cc953375fb1e" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE INDEX "idx_oli_user_member_ordered" ON "order_line_items" ("userId", "isMemberOrder", "orderedAt")
        `);
    await queryRunner.query(`
            CREATE INDEX "idx_oli_order" ON "order_line_items" ("orderId")
        `);
    await queryRunner.query(`
            CREATE INDEX "idx_oli_user_product" ON "order_line_items" ("userId", "wpProductId")
        `);
    await queryRunner.query(`
            CREATE INDEX "idx_oli_user_status_ordered" ON "order_line_items" ("userId", "orderStatus", "orderedAt")
        `);
    await queryRunner.query(`
            CREATE INDEX "idx_oli_user_ordered" ON "order_line_items" ("userId", "orderedAt")
        `);
    await queryRunner.query(`
            CREATE TABLE "occasions" (
                "id" uuid NOT NULL DEFAULT uuid_generate_v4(),
                "userId" uuid,
                "title" character varying(200) NOT NULL,
                "description" text,
                "month" smallint NOT NULL,
                "day" smallint NOT NULL,
                "isSystem" boolean NOT NULL DEFAULT false,
                "isActive" boolean NOT NULL DEFAULT true,
                "metadata" jsonb,
                "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
                "updatedAt" TIMESTAMP NOT NULL DEFAULT now(),
                CONSTRAINT "PK_93e9392d849f3f63813de4d30fa" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE INDEX "idx_occasions_system_month" ON "occasions" ("isSystem", "month")
        `);
    await queryRunner.query(`
            CREATE INDEX "idx_occasions_user_month" ON "occasions" ("userId", "month")
        `);
    await queryRunner.query(`
            CREATE TABLE "smart_bundles" (
                "id" uuid NOT NULL DEFAULT uuid_generate_v4(),
                "userId" uuid NOT NULL,
                "sourceProductId" integer NOT NULL,
                "sourceProductName" character varying(255) NOT NULL,
                "bundledProducts" jsonb NOT NULL DEFAULT '[]',
                "status" character varying(20) NOT NULL DEFAULT 'active',
                "impressions" integer NOT NULL DEFAULT '0',
                "addAllCount" integer NOT NULL DEFAULT '0',
                "discountPercent" numeric(5, 2) NOT NULL DEFAULT '0',
                "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
                "updatedAt" TIMESTAMP NOT NULL DEFAULT now(),
                CONSTRAINT "PK_1d3308c4d954a16c27ced6d2d58" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE INDEX "IDX_1b4eda2e225176c6d7a0ada7d0" ON "smart_bundles" ("userId", "status")
        `);
    await queryRunner.query(`
            CREATE TABLE "abandoned_carts" (
                "id" uuid NOT NULL DEFAULT uuid_generate_v4(),
                "userId" uuid NOT NULL,
                "wpCartKey" character varying(120),
                "wpOrderId" integer,
                "customerId" uuid,
                "customerEmail" character varying(150),
                "customerPhone" character varying(20),
                "isMember" boolean NOT NULL DEFAULT false,
                "items" jsonb NOT NULL DEFAULT '[]',
                "itemCount" integer NOT NULL DEFAULT '0',
                "cartTotal" numeric(15, 2) NOT NULL DEFAULT '0',
                "source" character varying(30) NOT NULL DEFAULT 'plugin',
                "abandonedAt" TIMESTAMP NOT NULL,
                "recoveredAt" TIMESTAMP,
                "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
                "updatedAt" TIMESTAMP NOT NULL DEFAULT now(),
                CONSTRAINT "PK_cc75c0c4948585c6630578c4739" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE INDEX "idx_abandoned_updated" ON "abandoned_carts" ("updatedAt")
        `);
    await queryRunner.query(`
            CREATE INDEX "idx_abandoned_user_abandoned" ON "abandoned_carts" ("userId", "abandonedAt")
        `);
    await queryRunner.query(`
            CREATE TABLE "campaigns" (
                "id" uuid NOT NULL DEFAULT uuid_generate_v4(),
                "userId" uuid NOT NULL,
                "title" character varying(250) NOT NULL,
                "type" character varying(50) NOT NULL DEFAULT 'festival',
                "status" character varying(30) NOT NULL DEFAULT 'draft',
                "startAt" TIMESTAMP NOT NULL,
                "endAt" TIMESTAMP NOT NULL,
                "occasionId" uuid,
                "description" text,
                "stats" jsonb NOT NULL DEFAULT '{}',
                "metadata" jsonb,
                "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
                "updatedAt" TIMESTAMP NOT NULL DEFAULT now(),
                CONSTRAINT "PK_831e3fcd4fc45b4e4c3f57a9ee4" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE INDEX "idx_campaigns_user_status" ON "campaigns" ("userId", "status")
        `);
    await queryRunner.query(`
            CREATE INDEX "idx_campaigns_user_dates" ON "campaigns" ("userId", "startAt", "endAt")
        `);
    await queryRunner.query(`
            CREATE TABLE "category_repurchase_settings" (
                "id" uuid NOT NULL DEFAULT uuid_generate_v4(),
                "userId" uuid NOT NULL,
                "categoryName" character varying(200) NOT NULL,
                "repurchaseDays" integer NOT NULL DEFAULT '365',
                "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
                "updatedAt" TIMESTAMP NOT NULL DEFAULT now(),
                CONSTRAINT "PK_529b29afb9f43e14fbb284a6d90" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE INDEX "idx_category_repurchase_user" ON "category_repurchase_settings" ("userId")
        `);
    await queryRunner.query(`
            CREATE UNIQUE INDEX "uq_category_repurchase_user_name" ON "category_repurchase_settings" ("userId", "categoryName")
        `);
    await queryRunner.query(`
            CREATE TABLE "ai_daily_suggestions" (
                "id" uuid NOT NULL DEFAULT uuid_generate_v4(),
                "userId" uuid NOT NULL,
                "suggestionDate" date NOT NULL,
                "payload" jsonb NOT NULL,
                "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
                "updatedAt" TIMESTAMP NOT NULL DEFAULT now(),
                CONSTRAINT "UQ_6a0f23561929451392ef7a9c84d" UNIQUE ("userId", "suggestionDate"),
                CONSTRAINT "PK_97ea49408d080bd8a0270c9b5ab" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE TABLE "campaign_grants" (
                "id" uuid NOT NULL DEFAULT uuid_generate_v4(),
                "userId" uuid NOT NULL,
                "campaignId" uuid NOT NULL,
                "grantKey" character varying(191) NOT NULL,
                "campaignKind" character varying(50) NOT NULL DEFAULT '',
                "rewardType" character varying(50) NOT NULL DEFAULT '',
                "rewardValue" character varying(100) NOT NULL DEFAULT '',
                "points" integer NOT NULL DEFAULT '0',
                "amount" numeric(18, 2) NOT NULL DEFAULT '0',
                "couponCode" character varying(64),
                "customerExternalId" character varying(64),
                "grantedAt" TIMESTAMP WITH TIME ZONE NOT NULL,
                "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
                CONSTRAINT "PK_3e8624eae7c38b7fa1ce7298df1" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE INDEX "idx_campaign_grants_user_campaign" ON "campaign_grants" ("userId", "campaignId")
        `);
    await queryRunner.query(`
            CREATE UNIQUE INDEX "uq_campaign_grants_user_key" ON "campaign_grants" ("userId", "grantKey")
        `);
    await queryRunner.query(`
            CREATE TABLE "ai_chats" (
                "id" uuid NOT NULL DEFAULT uuid_generate_v4(),
                "title" character varying(255) NOT NULL DEFAULT 'چت جدید',
                "model" text,
                "totalTokens" double precision NOT NULL DEFAULT '0',
                "totalCost" double precision NOT NULL DEFAULT '0',
                "userId" uuid NOT NULL,
                "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
                "updatedAt" TIMESTAMP NOT NULL DEFAULT now(),
                "deletedAt" TIMESTAMP,
                CONSTRAINT "PK_47fdab302dc6cb5f9f094e1e98c" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE TABLE "ai_messages" (
                "id" uuid NOT NULL DEFAULT uuid_generate_v4(),
                "content" text NOT NULL,
                "role" character varying(20) NOT NULL,
                "promptTokens" integer NOT NULL DEFAULT '0',
                "completionTokens" integer NOT NULL DEFAULT '0',
                "cost" double precision NOT NULL DEFAULT '0',
                "costToman" numeric(15, 2) NOT NULL DEFAULT '0',
                "usdRate" integer NOT NULL DEFAULT '0',
                "chatId" uuid NOT NULL,
                "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
                CONSTRAINT "PK_a390434d4a515ba18a41bc996c2" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE TABLE "admin_users" (
                "id" uuid NOT NULL DEFAULT uuid_generate_v4(),
                "username" character varying(50) NOT NULL,
                "password" character varying NOT NULL,
                "firstName" character varying(100) NOT NULL,
                "familyName" character varying(100) NOT NULL,
                "active" boolean NOT NULL DEFAULT true,
                "permissionMenus" jsonb NOT NULL DEFAULT '[]',
                "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
                "updatedAt" TIMESTAMP NOT NULL DEFAULT now(),
                CONSTRAINT "UQ_2873882c38e8c07d98cb64f962d" UNIQUE ("username"),
                CONSTRAINT "PK_06744d221bb6145dc61e5dc441d" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            ALTER TABLE "orders"
            ADD CONSTRAINT "FK_e5de51ca888d8b1f5ac25799dd1" FOREIGN KEY ("customerId") REFERENCES "customers"("id") ON DELETE
            SET NULL ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "orders"
            ADD CONSTRAINT "FK_151b79a83ba240b0cb31b2302d1" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "customers"
            ADD CONSTRAINT "FK_b8512aa9cef03d90ed5744c94d7" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "users"
            ADD CONSTRAINT "FK_56f2aa669ddbe83eab8a25898b2" FOREIGN KEY ("planId") REFERENCES "plans"("id") ON DELETE NO ACTION ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "wallet_transactions"
            ADD CONSTRAINT "FK_69454773f1e666a14c6a9539353" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE NO ACTION ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "sms_transactions"
            ADD CONSTRAINT "FK_c46378e1682e234b236cd964bf7" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE NO ACTION ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "bank_cards"
            ADD CONSTRAINT "FK_aa293113503ae2172047740f2a8" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE NO ACTION ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "ai_credit_transactions"
            ADD CONSTRAINT "FK_fdd35c31ef8ff88aa99ac0c64f4" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE NO ACTION ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "products"
            ADD CONSTRAINT "FK_99d90c2a483d79f3b627fb1d5e9" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE NO ACTION ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "loyalty_tier_rewards"
            ADD CONSTRAINT "FK_8a9f52cf386b267dde32d1fbad2" FOREIGN KEY ("tierId") REFERENCES "loyalty_tiers"("id") ON DELETE CASCADE ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "loyalty_tiers"
            ADD CONSTRAINT "FK_023565aab4a8131612209fe9908" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "loyalty_settings"
            ADD CONSTRAINT "FK_7fe4ecc72ddf906a73ee4f23599" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "api_tokens"
            ADD CONSTRAINT "FK_2a2ce819bd75cc0193bfb2692bd" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE NO ACTION ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "ai_chats"
            ADD CONSTRAINT "FK_a963e1029da6e5fa1b3a15775f0" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE NO ACTION ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "ai_messages"
            ADD CONSTRAINT "FK_be7c7815c6653dcd2cc85444330" FOREIGN KEY ("chatId") REFERENCES "ai_chats"("id") ON DELETE NO ACTION ON UPDATE NO ACTION
        `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
            ALTER TABLE "ai_messages" DROP CONSTRAINT "FK_be7c7815c6653dcd2cc85444330"
        `);
    await queryRunner.query(`
            ALTER TABLE "ai_chats" DROP CONSTRAINT "FK_a963e1029da6e5fa1b3a15775f0"
        `);
    await queryRunner.query(`
            ALTER TABLE "api_tokens" DROP CONSTRAINT "FK_2a2ce819bd75cc0193bfb2692bd"
        `);
    await queryRunner.query(`
            ALTER TABLE "loyalty_settings" DROP CONSTRAINT "FK_7fe4ecc72ddf906a73ee4f23599"
        `);
    await queryRunner.query(`
            ALTER TABLE "loyalty_tiers" DROP CONSTRAINT "FK_023565aab4a8131612209fe9908"
        `);
    await queryRunner.query(`
            ALTER TABLE "loyalty_tier_rewards" DROP CONSTRAINT "FK_8a9f52cf386b267dde32d1fbad2"
        `);
    await queryRunner.query(`
            ALTER TABLE "products" DROP CONSTRAINT "FK_99d90c2a483d79f3b627fb1d5e9"
        `);
    await queryRunner.query(`
            ALTER TABLE "ai_credit_transactions" DROP CONSTRAINT "FK_fdd35c31ef8ff88aa99ac0c64f4"
        `);
    await queryRunner.query(`
            ALTER TABLE "bank_cards" DROP CONSTRAINT "FK_aa293113503ae2172047740f2a8"
        `);
    await queryRunner.query(`
            ALTER TABLE "sms_transactions" DROP CONSTRAINT "FK_c46378e1682e234b236cd964bf7"
        `);
    await queryRunner.query(`
            ALTER TABLE "wallet_transactions" DROP CONSTRAINT "FK_69454773f1e666a14c6a9539353"
        `);
    await queryRunner.query(`
            ALTER TABLE "users" DROP CONSTRAINT "FK_56f2aa669ddbe83eab8a25898b2"
        `);
    await queryRunner.query(`
            ALTER TABLE "customers" DROP CONSTRAINT "FK_b8512aa9cef03d90ed5744c94d7"
        `);
    await queryRunner.query(`
            ALTER TABLE "orders" DROP CONSTRAINT "FK_151b79a83ba240b0cb31b2302d1"
        `);
    await queryRunner.query(`
            ALTER TABLE "orders" DROP CONSTRAINT "FK_e5de51ca888d8b1f5ac25799dd1"
        `);
    await queryRunner.query(`
            DROP TABLE "admin_users"
        `);
    await queryRunner.query(`
            DROP TABLE "ai_messages"
        `);
    await queryRunner.query(`
            DROP TABLE "ai_chats"
        `);
    await queryRunner.query(`
            DROP INDEX "public"."uq_campaign_grants_user_key"
        `);
    await queryRunner.query(`
            DROP INDEX "public"."idx_campaign_grants_user_campaign"
        `);
    await queryRunner.query(`
            DROP TABLE "campaign_grants"
        `);
    await queryRunner.query(`
            DROP TABLE "ai_daily_suggestions"
        `);
    await queryRunner.query(`
            DROP INDEX "public"."uq_category_repurchase_user_name"
        `);
    await queryRunner.query(`
            DROP INDEX "public"."idx_category_repurchase_user"
        `);
    await queryRunner.query(`
            DROP TABLE "category_repurchase_settings"
        `);
    await queryRunner.query(`
            DROP INDEX "public"."idx_campaigns_user_dates"
        `);
    await queryRunner.query(`
            DROP INDEX "public"."idx_campaigns_user_status"
        `);
    await queryRunner.query(`
            DROP TABLE "campaigns"
        `);
    await queryRunner.query(`
            DROP INDEX "public"."idx_abandoned_user_abandoned"
        `);
    await queryRunner.query(`
            DROP INDEX "public"."idx_abandoned_updated"
        `);
    await queryRunner.query(`
            DROP TABLE "abandoned_carts"
        `);
    await queryRunner.query(`
            DROP INDEX "public"."IDX_1b4eda2e225176c6d7a0ada7d0"
        `);
    await queryRunner.query(`
            DROP TABLE "smart_bundles"
        `);
    await queryRunner.query(`
            DROP INDEX "public"."idx_occasions_user_month"
        `);
    await queryRunner.query(`
            DROP INDEX "public"."idx_occasions_system_month"
        `);
    await queryRunner.query(`
            DROP TABLE "occasions"
        `);
    await queryRunner.query(`
            DROP INDEX "public"."idx_oli_user_ordered"
        `);
    await queryRunner.query(`
            DROP INDEX "public"."idx_oli_user_status_ordered"
        `);
    await queryRunner.query(`
            DROP INDEX "public"."idx_oli_user_product"
        `);
    await queryRunner.query(`
            DROP INDEX "public"."idx_oli_order"
        `);
    await queryRunner.query(`
            DROP INDEX "public"."idx_oli_user_member_ordered"
        `);
    await queryRunner.query(`
            DROP TABLE "order_line_items"
        `);
    await queryRunner.query(`
            DROP INDEX "public"."idx_site_sessions_user_last"
        `);
    await queryRunner.query(`
            DROP INDEX "public"."idx_site_sessions_user_visitor"
        `);
    await queryRunner.query(`
            DROP INDEX "public"."idx_site_sessions_ttl"
        `);
    await queryRunner.query(`
            DROP TABLE "site_sessions"
        `);
    await queryRunner.query(`
            DROP INDEX "public"."IDX_d80d5194038c803599fde7dddf"
        `);
    await queryRunner.query(`
            DROP TABLE "intent_executions"
        `);
    await queryRunner.query(`
            DROP INDEX "public"."IDX_e06a2eda55d0b977320ef43dd0"
        `);
    await queryRunner.query(`
            DROP TABLE "intent_offers"
        `);
    await queryRunner.query(`
            DROP INDEX "public"."IDX_ffe0a4203105cb3ee3c4fa8aec"
        `);
    await queryRunner.query(`
            DROP TABLE "intent_rules"
        `);
    await queryRunner.query(`
            DROP INDEX "public"."IDX_2a2ce819bd75cc0193bfb2692b"
        `);
    await queryRunner.query(`
            DROP INDEX "public"."IDX_8c130b6948c88f9fbb569fdc35"
        `);
    await queryRunner.query(`
            DROP INDEX "public"."IDX_01f4eacf4f2e7a4b4ce4000ce3"
        `);
    await queryRunner.query(`
            DROP INDEX "public"."IDX_f465396d0ead150acf26625a93"
        `);
    await queryRunner.query(`
            DROP INDEX "public"."idx_api_tokens_userId"
        `);
    await queryRunner.query(`
            DROP INDEX "public"."idx_api_tokens_siteUrl"
        `);
    await queryRunner.query(`
            DROP INDEX "public"."idx_api_tokens_active"
        `);
    await queryRunner.query(`
            DROP TABLE "api_tokens"
        `);
    await queryRunner.query(`
            DROP INDEX "public"."IDX_7fe4ecc72ddf906a73ee4f2359"
        `);
    await queryRunner.query(`
            DROP TABLE "loyalty_settings"
        `);
    await queryRunner.query(`
            DROP INDEX "public"."IDX_28a5ea72d1978d445788dd3226"
        `);
    await queryRunner.query(`
            DROP TABLE "lottery_draws"
        `);
    await queryRunner.query(`
            DROP INDEX "public"."IDX_023565aab4a8131612209fe990"
        `);
    await queryRunner.query(`
            DROP INDEX "public"."IDX_8c77a79142dda72e2bafa19964"
        `);
    await queryRunner.query(`
            DROP TABLE "loyalty_tiers"
        `);
    await queryRunner.query(`
            DROP INDEX "public"."IDX_8a9f52cf386b267dde32d1fbad"
        `);
    await queryRunner.query(`
            DROP TABLE "loyalty_tier_rewards"
        `);
    await queryRunner.query(`
            DROP TYPE "public"."loyalty_tier_rewards_type_enum"
        `);
    await queryRunner.query(`
            DROP INDEX "public"."IDX_2bd2a5fe2c7f3106478ec5ee15"
        `);
    await queryRunner.query(`
            DROP INDEX "public"."IDX_ff1d49d89b22a64701e5c19476"
        `);
    await queryRunner.query(`
            DROP TABLE "message_campaigns"
        `);
    await queryRunner.query(`
            DROP INDEX "public"."IDX_9ed71ecded0372e6b24f0495fd"
        `);
    await queryRunner.query(`
            DROP TABLE "message_delivery_attempts"
        `);
    await queryRunner.query(`
            DROP INDEX "public"."IDX_f0b115429a04bd967a4733fff8"
        `);
    await queryRunner.query(`
            DROP TABLE "marketing_settings"
        `);
    await queryRunner.query(`
            DROP INDEX "public"."IDX_49c035f688e9c74e11f7cb8b84"
        `);
    await queryRunner.query(`
            DROP INDEX "public"."IDX_f12d2ff82dd746ae19d53a1fce"
        `);
    await queryRunner.query(`
            DROP TABLE "message_recipients"
        `);
    await queryRunner.query(`
            DROP INDEX "public"."IDX_f41fa1e1c9b256dd2a7b359412"
        `);
    await queryRunner.query(`
            DROP TABLE "sms_opt_outs"
        `);
    await queryRunner.query(`
            DROP TABLE "site_keys"
        `);
    await queryRunner.query(`
            DROP INDEX "public"."uq_products_user_wp_product"
        `);
    await queryRunner.query(`
            DROP INDEX "public"."idx_products_user_updated"
        `);
    await queryRunner.query(`
            DROP INDEX "public"."idx_products_user_seen"
        `);
    await queryRunner.query(`
            DROP INDEX "public"."idx_products_createdAt"
        `);
    await queryRunner.query(`
            DROP TABLE "products"
        `);
    await queryRunner.query(`
            DROP INDEX "public"."IDX_c4ffff39c9d825556e33f4caf9"
        `);
    await queryRunner.query(`
            DROP INDEX "public"."IDX_5e2c05947f24510da6fa395ba7"
        `);
    await queryRunner.query(`
            DROP TABLE "security_nonces"
        `);
    await queryRunner.query(`
            DROP INDEX "public"."IDX_fdd35c31ef8ff88aa99ac0c64f"
        `);
    await queryRunner.query(`
            DROP INDEX "public"."IDX_189d42c80d4b1803a3cc23a547"
        `);
    await queryRunner.query(`
            DROP INDEX "public"."IDX_beef7a96234dba336720284bf5"
        `);
    await queryRunner.query(`
            DROP TABLE "ai_credit_transactions"
        `);
    await queryRunner.query(`
            DROP TYPE "public"."ai_credit_transactions_type_enum"
        `);
    await queryRunner.query(`
            DROP INDEX "public"."IDX_aa293113503ae2172047740f2a"
        `);
    await queryRunner.query(`
            DROP TABLE "bank_cards"
        `);
    await queryRunner.query(`
            DROP TYPE "public"."bank_cards_status_enum"
        `);
    await queryRunner.query(`
            DROP INDEX "public"."IDX_16b7f6828ad7384479545ad9ad"
        `);
    await queryRunner.query(`
            DROP INDEX "public"."IDX_041d2913194431049c96fbd236"
        `);
    await queryRunner.query(`
            DROP TABLE "otp_codes"
        `);
    await queryRunner.query(`
            DROP INDEX "public"."idx_sync_runs_site_created"
        `);
    await queryRunner.query(`
            DROP INDEX "public"."idx_sync_runs_status_created"
        `);
    await queryRunner.query(`
            DROP TABLE "sync_runs"
        `);
    await queryRunner.query(`
            DROP INDEX "public"."IDX_c46378e1682e234b236cd964bf"
        `);
    await queryRunner.query(`
            DROP INDEX "public"."IDX_5512a5d16b83d1a7ffb11503c2"
        `);
    await queryRunner.query(`
            DROP TABLE "sms_transactions"
        `);
    await queryRunner.query(`
            DROP TYPE "public"."sms_transactions_type_enum"
        `);
    await queryRunner.query(`
            DROP INDEX "public"."uq_sync_states_site_entity"
        `);
    await queryRunner.query(`
            DROP INDEX "public"."IDX_cb597f231a2e5d0c3fff1337df"
        `);
    await queryRunner.query(`
            DROP INDEX "public"."IDX_28888a80cd2ce92297a02df84d"
        `);
    await queryRunner.query(`
            DROP TABLE "sync_states"
        `);
    await queryRunner.query(`
            DROP INDEX "public"."IDX_69454773f1e666a14c6a953935"
        `);
    await queryRunner.query(`
            DROP INDEX "public"."IDX_024b4f997d0265a77d3b2f807b"
        `);
    await queryRunner.query(`
            DROP TABLE "wallet_transactions"
        `);
    await queryRunner.query(`
            DROP TYPE "public"."wallet_transactions_type_enum"
        `);
    await queryRunner.query(`
            DROP INDEX "public"."IDX_fe0bb3f6520ee0469504521e71"
        `);
    await queryRunner.query(`
            DROP INDEX "public"."IDX_d376a9f93bba651f32a2c03a7d"
        `);
    await queryRunner.query(`
            DROP INDEX "public"."IDX_97672ac88f789774dd47f7c8be"
        `);
    await queryRunner.query(`
            DROP INDEX "public"."IDX_3676155292d72c67cd4e090514"
        `);
    await queryRunner.query(`
            DROP TABLE "users"
        `);
    await queryRunner.query(`
            DROP TYPE "public"."users_status_enum"
        `);
    await queryRunner.query(`
            DROP TYPE "public"."users_paymentstatus_enum"
        `);
    await queryRunner.query(`
            DROP TYPE "public"."users_billingcycle_enum"
        `);
    await queryRunner.query(`
            DROP TYPE "public"."users_persontype_enum"
        `);
    await queryRunner.query(`
            DROP INDEX "public"."idx_customers_email"
        `);
    await queryRunner.query(`
            DROP INDEX "public"."idx_customers_phone"
        `);
    await queryRunner.query(`
            DROP INDEX "public"."idx_customers_userId"
        `);
    await queryRunner.query(`
            DROP INDEX "public"."idx_customers_wpCustomerId"
        `);
    await queryRunner.query(`
            DROP INDEX "public"."idx_customers_wpUserId"
        `);
    await queryRunner.query(`
            DROP INDEX "public"."idx_customers_createdAt"
        `);
    await queryRunner.query(`
            DROP INDEX "public"."idx_customers_memberCode"
        `);
    await queryRunner.query(`
            DROP INDEX "public"."idx_customers_isMember"
        `);
    await queryRunner.query(`
            DROP INDEX "public"."uq_customers_user_wp_customer"
        `);
    await queryRunner.query(`
            DROP INDEX "public"."idx_customers_user_updated"
        `);
    await queryRunner.query(`
            DROP INDEX "public"."idx_customers_user_seen"
        `);
    await queryRunner.query(`
            DROP TABLE "customers"
        `);
    await queryRunner.query(`
            DROP INDEX "public"."idx_orders_wpOrderId"
        `);
    await queryRunner.query(`
            DROP INDEX "public"."idx_orders_customerId"
        `);
    await queryRunner.query(`
            DROP INDEX "public"."idx_orders_userId"
        `);
    await queryRunner.query(`
            DROP INDEX "public"."idx_orders_status"
        `);
    await queryRunner.query(`
            DROP INDEX "public"."idx_orders_createdAt"
        `);
    await queryRunner.query(`
            DROP INDEX "public"."idx_orders_dateCreated"
        `);
    await queryRunner.query(`
            DROP INDEX "public"."idx_orders_loyaltyMemberCode"
        `);
    await queryRunner.query(`
            DROP INDEX "public"."uq_orders_user_wp_order"
        `);
    await queryRunner.query(`
            DROP INDEX "public"."idx_orders_user_updated"
        `);
    await queryRunner.query(`
            DROP INDEX "public"."idx_orders_user_seen"
        `);
    await queryRunner.query(`
            DROP TABLE "orders"
        `);
    await queryRunner.query(`
            DROP TYPE "public"."orders_status_enum"
        `);
    await queryRunner.query(`
            DROP TABLE "plans"
        `);
    await queryRunner.query(`
            DROP TYPE "public"."plans_status_enum"
        `);
  }
}
