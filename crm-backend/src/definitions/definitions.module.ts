import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AdminKeyGuard } from '../admin/admin-key.guard';
import { DefinitionsController } from './definitions.controller';
import { DefinitionsService } from './definitions.service';
import { Definition } from './entities/definition.entity';
import { ShippingCompany } from './entities/shipping-company.entity';
import { CustomerCreditParameter } from './entities/customer-credit-parameter.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Definition,
      ShippingCompany,
      CustomerCreditParameter,
    ]),
  ],
  controllers: [DefinitionsController],
  providers: [DefinitionsService, AdminKeyGuard],
  exports: [DefinitionsService],
})
export class DefinitionsModule {}
