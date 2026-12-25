import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AdminKeyGuard } from '../admin/admin-key.guard';
import { OtpCode } from './entities/otp.entity';
import { SmsSetting } from './entities/sms-setting.entity';
import { IranPayamakProvider } from './providers/faraz-sms.provider';
import { KavenegarProvider } from './providers/kavenegar.provider';
import { SmsIrProvider } from './providers/sms-ir.provider';
import { SmsCryptoService } from './services/sms-crypto.service';
import { SmsAdminController } from './sms-admin.controller';
import { SmsService } from './sms.service';

@Module({
  imports: [TypeOrmModule.forFeature([OtpCode, SmsSetting])],
  controllers: [SmsAdminController],
  providers: [
    SmsService,
    SmsCryptoService,
    IranPayamakProvider,
    KavenegarProvider,
    SmsIrProvider,
    AdminKeyGuard,
  ],
  exports: [SmsService],
})
export class SmsModule {}
