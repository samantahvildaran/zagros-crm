import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { JwtModule } from '@nestjs/jwt';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { WalletService } from './wallet.service';
import { BankCardsService } from './bank-cards.service';
import { WalletController } from './wallet.controller';
import { PlanExpiryService } from './plan-expiry.service';
import { WalletTransaction } from './entities/wallet-transaction.entity';
import { SmsTransaction } from './entities/sms-transaction.entity';
import { AiCreditTransaction } from './entities/ai-credit-transaction.entity';
import { BankCard } from './entities/bank-card.entity';
import { UsersModule } from '../users/users.module';
import { Plan } from '../plans/entities/plan.entity';
import { AdminKeyGuard } from '../admin/admin-key.guard';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      WalletTransaction,
      SmsTransaction,
      AiCreditTransaction,
      BankCard,
      Plan,
    ]),
    UsersModule,
    JwtModule.registerAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService) => {
        const secret = configService.get<string>('JWT_SECRET')?.trim();
        if (!secret) {
          throw new Error('JWT_SECRET is required');
        }
        return {
          secret,
          signOptions: { expiresIn: '15m' },
        };
      },
      inject: [ConfigService],
    }),
  ],
  controllers: [WalletController],
  providers: [
    WalletService,
    BankCardsService,
    PlanExpiryService,
    AdminKeyGuard,
  ],
  exports: [WalletService, BankCardsService],
})
export class WalletModule {}
