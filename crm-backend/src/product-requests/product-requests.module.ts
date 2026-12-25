import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { JwtModule } from '@nestjs/jwt';
import { ProductRequest } from './product-request.entity';
import {
  ProductRequestsController,
  AdminProductRequestsController,
} from './product-requests.controller';
import { ProductRequestsService } from './product-requests.service';
import { AdminKeyGuard } from '../admin/admin-key.guard';
@Module({
  imports: [TypeOrmModule.forFeature([ProductRequest]), JwtModule.register({})],
  controllers: [ProductRequestsController, AdminProductRequestsController],
  providers: [ProductRequestsService, AdminKeyGuard],
})
export class ProductRequestsModule {}
