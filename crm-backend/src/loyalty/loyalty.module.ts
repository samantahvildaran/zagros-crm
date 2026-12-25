import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { JwtModule } from '@nestjs/jwt';

import { LoyaltyController } from './loyalty.controller';
import { LoyaltyService } from './loyalty.service';
import { LoyaltyTier } from './entities/loyalty-tier.entity';
import { LoyaltyTierReward } from './entities/loyalty-tier-reward.entity';
import { LoyaltySettings } from './entities/loyalty-settings.entity';
import { Customer } from '../customers/entities/customer.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      LoyaltyTier,
      LoyaltyTierReward,
      LoyaltySettings,
      Customer,
    ]),
    JwtModule.register({}),
  ],
  controllers: [LoyaltyController],
  providers: [LoyaltyService],
  exports: [LoyaltyService],
})
export class LoyaltyModule {}
