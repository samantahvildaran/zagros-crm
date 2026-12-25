import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { JwtModule } from '@nestjs/jwt';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from '../auth/auth.module';
import { CustomersModule } from '../customers/customers.module';
import { Customer } from '../customers/entities/customer.entity';
import { MobileCallLog } from './entities/mobile-call-log.entity';
import { MobileAuthService } from './mobile-auth.service';
import { MobileController } from './mobile.controller';
import { MobileService } from './mobile.service';
import { NotificationsModule } from '../notifications/notifications.module';
import { SalesFollowUpsModule } from '../sales-followups/sales-followups.module';

@Module({
  imports: [
    AuthModule,
    CustomersModule,
    NotificationsModule,
    SalesFollowUpsModule,
    TypeOrmModule.forFeature([MobileCallLog, Customer]),
    JwtModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        secret: config.get('JWT_SECRET'),
      }),
    }),
  ],
  controllers: [MobileController],
  providers: [MobileService, MobileAuthService],
})
export class MobileModule {}
