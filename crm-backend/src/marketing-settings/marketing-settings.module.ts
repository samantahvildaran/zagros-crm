import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MarketingSetting } from './entities/marketing-setting.entity';
import { MarketingSettingsController } from './marketing-settings.controller';
import { MarketingSettingsService } from './marketing-settings.service';

@Module({
  imports: [
    JwtModule.register({ secret: process.env.JWT_SECRET }),
    TypeOrmModule.forFeature([MarketingSetting]),
  ],
  controllers: [MarketingSettingsController],
  providers: [MarketingSettingsService],
  exports: [MarketingSettingsService],
})
export class MarketingSettingsModule {}
