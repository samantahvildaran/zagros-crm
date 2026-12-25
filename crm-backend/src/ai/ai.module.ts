import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { JwtModule } from '@nestjs/jwt';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { AiService } from './ai.service';
import { AiController } from './ai.controller';
import { Chat } from './entities/chat.entity';
import { Message } from './entities/message.entity';
import { Customer } from '../customers/entities/customer.entity';
import { CatalogProduct, SalesQuote } from '../admin/catalog.entities';
import { DailySuggestion } from './entities/daily-suggestion.entity';
import { UsersModule } from '../users/users.module';
import { CommonModule } from '../common/common.module';
import { WalletModule } from '../wallet/wallet.module';
import { Lead } from '../leads/entities/lead.entity';
import { AiLeadDecision } from './entities/ai-lead-decision.entity';
import { AiSuggestionDecision } from './entities/ai-suggestion-decision.entity';
import { AiLeadEvent } from './entities/ai-lead-event.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Chat,
      Message,
      Customer,
      CatalogProduct,
      SalesQuote,
      DailySuggestion,
      Lead,
      AiLeadDecision,
      AiSuggestionDecision,
      AiLeadEvent,
    ]),
    JwtModule.registerAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService) => ({
        secret: configService.get('JWT_SECRET'),
        signOptions: { expiresIn: '7d' },
      }),
      inject: [ConfigService],
    }),
    UsersModule,
    CommonModule,
    WalletModule,
  ],
  controllers: [AiController],
  providers: [AiService],
  exports: [AiService],
})
export class AiModule {}
