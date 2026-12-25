import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AdminKeyGuard } from '../admin/admin-key.guard';
import { Definition } from '../definitions/entities/definition.entity';
import { User } from '../users/entities/user.entity';
import {
  CampaignsController,
  AdminCampaignsController,
} from './campaigns.controller';
import { CampaignsService } from './campaigns.service';
import { CrmCampaign } from './entities/crm-campaign.entity';
@Module({
  imports: [
    TypeOrmModule.forFeature([CrmCampaign, Definition, User]),
    JwtModule.register({ secret: process.env.JWT_SECRET }),
  ],
  controllers: [CampaignsController, AdminCampaignsController],
  providers: [CampaignsService, AdminKeyGuard],
})
export class CampaignsModule {}
