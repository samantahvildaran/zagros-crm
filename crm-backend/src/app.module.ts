import { Module, ValidationPipe } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { ScheduleModule } from '@nestjs/schedule';
import { APP_GUARD, APP_PIPE } from '@nestjs/core';
import { ThrottlerGuard, ThrottlerModule } from '@nestjs/throttler';
import { ServeStaticModule } from '@nestjs/serve-static';
import { join } from 'path';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { PlansModule } from './plans/plans.module';
import { SmsModule } from './sms/sms.module';
import { CustomersModule } from './customers/customers.module';
import { SecurityModule } from './security/security.module';
import { WalletModule } from './wallet/wallet.module';
import { AiModule } from './ai/ai.module';
import { LoyaltyModule } from './loyalty/loyalty.module';
import { AdminModule } from './admin/admin.module';
import { ClubAnalyticsModule } from './club-analytics/club-analytics.module';
import { MessagingModule } from './messaging/messaging.module';
import { IntentModule } from './intent/intent.module';
import { MarketingSettingsModule } from './marketing-settings/marketing-settings.module';
import { BundlesModule } from './bundles/bundles.module';
import { LotteryModule } from './lottery/lottery.module';
import { MessengerSettingsModule } from './messenger-settings/messenger-settings.module';
import { DefinitionsModule } from './definitions/definitions.module';
import { LeadsModule } from './leads/leads.module';
import { TasksModule } from './tasks/tasks.module';
import { CampaignsModule } from './campaigns/campaigns.module';
import { SupportModule } from './support/support.module';
import { NotesModule } from './notes/notes.module';
import { LettersModule } from './letters/letters.module';
import { NotificationsModule } from './notifications/notifications.module';
import { AnnouncementsModule } from './announcements/announcements.module';
import { AuditModule } from './audit/audit.module';
import { VoipModule } from './voip/voip.module';
import { DashboardSettingsModule } from './dashboard-settings/dashboard-settings.module';
import { SalesFollowUpsModule } from './sales-followups/sales-followups.module';
import { MobileModule } from './mobile/mobile.module';
import { ProductRequestsModule } from './product-requests/product-requests.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    ScheduleModule.forRoot(),
    ThrottlerModule.forRoot([
      {
        name: 'default',
        ttl: 60_000,
        limit: 100,
      },
    ]),

    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService) => ({
        type: 'postgres',
        autoLoadEntities: true,
        host: configService.get('DB_HOST'),
        port: +configService.get('DB_PORT'),
        username: configService.get('DB_USERNAME'),
        password: configService.get('DB_PASSWORD'),
        database: configService.get('DB_DATABASE'),
        entities: [__dirname + '/**/*.entity{.ts,.js}'],
        synchronize: process.env.DB_SYNCHRONIZE === 'true',
        migrationsRun: false,
        extra: {
          max: 20,
          idleTimeoutMillis: 30000,
          connectionTimeoutMillis: 2000,
        },
      }),
      inject: [ConfigService],
    }),

    ServeStaticModule.forRoot({
      rootPath: join(__dirname, '..', 'uploads'),
      serveRoot: '/uploads',
    }),

    LoyaltyModule,
    ClubAnalyticsModule,
    MessagingModule,
    IntentModule,
    MarketingSettingsModule,
    BundlesModule,
    LotteryModule,
    AiModule,
    AuthModule,
    UsersModule,
    PlansModule,
    SmsModule,
    CustomersModule,
    SecurityModule,
    WalletModule,
    AdminModule,
    MessengerSettingsModule,
    DefinitionsModule,
    LeadsModule,
    TasksModule,
    SalesFollowUpsModule,
    CampaignsModule,
    SupportModule,
    NotesModule,
    LettersModule,
    NotificationsModule,
    AnnouncementsModule,
    AuditModule,
    VoipModule,
    DashboardSettingsModule,
    MobileModule,
    ProductRequestsModule,
  ],
  controllers: [AppController],
  providers: [
    AppService,
    { provide: APP_PIPE, useClass: ValidationPipe },
    { provide: APP_GUARD, useClass: ThrottlerGuard },
  ],
})
export class AppModule {}
