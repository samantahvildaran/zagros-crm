import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CatalogProduct } from '../admin/catalog.entities';
import { SmartBundle } from './entities/smart-bundle.entity';
import { BundlesController } from './bundles.controller';
import { BundlesService } from './bundles.service';

@Module({
  imports: [
    JwtModule.register({ secret: process.env.JWT_SECRET }),
    TypeOrmModule.forFeature([SmartBundle, CatalogProduct]),
  ],
  controllers: [BundlesController],
  providers: [BundlesService],
})
export class BundlesModule {}
