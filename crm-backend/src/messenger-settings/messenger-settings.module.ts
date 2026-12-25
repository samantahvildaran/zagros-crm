import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { JwtModule } from '@nestjs/jwt';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SalesQuote } from '../admin/catalog.entities';
import { InvoiceShareToken } from './entities/invoice-share-token.entity';
import { MessengerSetting } from './entities/messenger-setting.entity';
import { InvoiceShareController } from './invoice-share.controller';
import { InvoiceShareService } from './invoice-share.service';
import { MessengerSettingsController } from './messenger-settings.controller';
import { MessengerSettingsService } from './messenger-settings.service';
import { MessengerWebhookController } from './messenger-webhook.controller';
import { BaleProvider } from './providers/bale.provider';
import { MessengerProviderRegistry } from './providers/messenger-provider.registry';
import { RubikaProvider } from './providers/rubika.provider';
import { TelegramProvider } from './providers/telegram.provider';

@Module({
  imports: [
    TypeOrmModule.forFeature([MessengerSetting, InvoiceShareToken, SalesQuote]),
    JwtModule.registerAsync({
      imports: [ConfigModule],
      useFactory: async (configService: ConfigService) => {
        const secret = configService.get<string>('JWT_SECRET')?.trim();

        if (!secret) {
          throw new Error('JWT_SECRET is required');
        }

        return {
          secret,
          signOptions: {
            expiresIn: '15m',
          },
        };
      },
      inject: [ConfigService],
    }),
  ],
  controllers: [
    MessengerSettingsController,
    InvoiceShareController,
    MessengerWebhookController,
  ],
  providers: [
    TelegramProvider,
    BaleProvider,
    RubikaProvider,
    MessengerProviderRegistry,
    MessengerSettingsService,
    InvoiceShareService,
  ],
  exports: [MessengerSettingsService, InvoiceShareService],
})
export class MessengerSettingsModule {}
