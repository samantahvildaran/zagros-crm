import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateSmsSettings2310000000000 implements MigrationInterface {
  name = 'CreateSmsSettings2310000000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    const defaultTemplates = JSON.stringify({
      otp: {
        enabled: true,
        patternCode: '',
        messageTemplate: 'کد تایید شما: {{code}}',
        variableOrder: ['code'],
      },
      welcome: {
        enabled: false,
        patternCode: '',
        messageTemplate: 'سلام {{name}}، به مجموعه ما خوش آمدید.',
        variableOrder: ['name'],
      },
      quote_notification: {
        enabled: false,
        patternCode: '',
        messageTemplate:
          '{{name}} عزیز، پیش‌فاکتور شماره {{quoteNumber}} به مبلغ {{amount}} برای شما ثبت شد.',
        variableOrder: ['name', 'quoteNumber', 'amount'],
      },
      daily_sales_report: {
        enabled: false,
        patternCode: '',
        messageTemplate:
          'گزارش فروش {{date}}: تعداد فروش {{orderCount}} و مبلغ کل {{totalSales}}.',
        variableOrder: ['date', 'orderCount', 'totalSales'],
      },
      birthday: {
        enabled: false,
        patternCode: '',
        messageTemplate:
          '{{name}} عزیز، تولدتان مبارک. از همراهی شما سپاسگزاریم.',
        variableOrder: ['name'],
      },
      cooperation_anniversary: {
        enabled: false,
        patternCode: '',
        messageTemplate:
          '{{name}} عزیز، سالگرد آغاز همکاری شما با ما مبارک. از اعتماد شما سپاسگزاریم.',
        variableOrder: ['name', 'years'],
      },
      broadcast: {
        enabled: true,
        patternCode: '',
        messageTemplate: '{{message}}',
        variableOrder: ['message'],
      },
    });

    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "sms_settings" (
        "id" uuid NOT NULL DEFAULT uuid_generate_v4(),
        "singletonKey" varchar(30) NOT NULL DEFAULT 'default',
        "enabled" boolean NOT NULL DEFAULT false,
        "provider" varchar(30) NOT NULL DEFAULT 'iran_payamak',
        "baseUrl" varchar(255),
        "username" varchar(150),
        "senderLine" varchar(50),
        "encryptedApiKey" text,
        "templates" jsonb NOT NULL DEFAULT '${defaultTemplates}'::jsonb,
        "salesManagerMobile" varchar(20),
        "dailyReportTime" varchar(5) NOT NULL DEFAULT '20:00',
        "timezone" varchar(60) NOT NULL DEFAULT 'Asia/Tehran',
        "lastConnectionStatus" varchar(30) NOT NULL DEFAULT 'not_tested',
        "lastConnectedAt" timestamptz,
        "lastError" text,
        "createdAt" timestamptz NOT NULL DEFAULT now(),
        "updatedAt" timestamptz NOT NULL DEFAULT now(),
        CONSTRAINT "PK_sms_settings" PRIMARY KEY ("id")
      )
    `);

    await queryRunner.query(`
      CREATE UNIQUE INDEX IF NOT EXISTS "uq_sms_settings_singleton_key"
      ON "sms_settings" ("singletonKey")
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      'DROP INDEX IF EXISTS "uq_sms_settings_singleton_key"',
    );
    await queryRunner.query('DROP TABLE IF EXISTS "sms_settings"');
  }
}
