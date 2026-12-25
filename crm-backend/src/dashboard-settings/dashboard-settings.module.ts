import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DashboardSettingsController } from './dashboard-settings.controller';
import { DashboardSettingsService } from './dashboard-settings.service';
import { DashboardSetting } from './entities/dashboard-setting.entity';

@Module({
  imports: [TypeOrmModule.forFeature([DashboardSetting])],
  controllers: [DashboardSettingsController],
  providers: [DashboardSettingsService],
})
export class DashboardSettingsModule {}
