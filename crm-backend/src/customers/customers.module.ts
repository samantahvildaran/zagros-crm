import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { JwtModule } from '@nestjs/jwt';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { SalesQuote } from '../admin/catalog.entities';
import { Definition } from '../definitions/entities/definition.entity';
import { CustomerCreditParameter } from '../definitions/entities/customer-credit-parameter.entity';
import { LoyaltyModule } from '../loyalty/loyalty.module';
import { CustomersService } from './customers.service';
import { CustomersController } from './customers.controller';
import { Customer } from './entities/customer.entity';
import { CustomerCreditParameterValue } from './entities/customer-credit-parameter-value.entity';

@Module({
  imports: [
    LoyaltyModule,
    TypeOrmModule.forFeature([
      Customer,
      SalesQuote,
      Definition,
      CustomerCreditParameter,
      CustomerCreditParameterValue,
    ]),
    JwtModule.registerAsync({
      imports: [ConfigModule],
      useFactory: async (configService: ConfigService) => ({
        secret: configService.get('JWT_SECRET'),
        signOptions: { expiresIn: '7d' },
      }),
      inject: [ConfigService],
    }),
  ],
  controllers: [CustomersController],
  providers: [CustomersService],
  exports: [CustomersService],
})
export class CustomersModule {}
