import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CatalogProduct } from '../admin/catalog.entities';
import { Customer } from '../customers/entities/customer.entity';
import { Definition } from '../definitions/entities/definition.entity';
import { Lead } from '../leads/entities/lead.entity';
import { User } from '../users/entities/user.entity';
import { SalesFollowUp } from './entities/sales-follow-up.entity';
import { NotificationsModule } from '../notifications/notifications.module';
import { SalesFollowUpsController } from './sales-followups.controller';
import { SalesFollowUpsService } from './sales-followups.service';

@Module({
  imports: [
    NotificationsModule,
    TypeOrmModule.forFeature([
      SalesFollowUp,
      Customer,
      Lead,
      CatalogProduct,
      Definition,
      User,
    ]),
    JwtModule.register({ secret: process.env.JWT_SECRET }),
  ],
  controllers: [SalesFollowUpsController],
  providers: [SalesFollowUpsService],
  exports: [SalesFollowUpsService],
})
export class SalesFollowUpsModule {}
