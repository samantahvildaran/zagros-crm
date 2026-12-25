import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { JwtModule } from '@nestjs/jwt';
import { ClubAnalyticsController } from './club-analytics.controller';
import { ClubAnalyticsService } from './club-analytics.service';
import { CategoryRepurchaseSetting } from './entities/category-repurchase-setting.entity';
import { Occasion } from './entities/occasion.entity';
import { Campaign } from './entities/campaign.entity';
import { LoyaltySettings } from '../loyalty/entities/loyalty-settings.entity';
import { LoyaltyTier } from '../loyalty/entities/loyalty-tier.entity';
import { Customer } from '../customers/entities/customer.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      CategoryRepurchaseSetting,
      Occasion,
      Campaign,
      LoyaltySettings,
      LoyaltyTier,
      Customer,
    ]),
    JwtModule.register({}),
  ],
  controllers: [ClubAnalyticsController],
  providers: [ClubAnalyticsService],
  exports: [ClubAnalyticsService],
})
export class ClubAnalyticsModule {}
