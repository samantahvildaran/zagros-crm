import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CustomersModule } from '../customers/customers.module';
import { Customer } from '../customers/entities/customer.entity';
import { SmsModule } from '../sms/sms.module';
import { DeliveryAttempt } from './entities/delivery-attempt.entity';
import { MessageCampaign } from './entities/message-campaign.entity';
import { MessageRecipient } from './entities/message-recipient.entity';
import { SmsOptOut } from './entities/sms-opt-out.entity';
import { MessagingController } from './messaging.controller';
import { MessagingService } from './messaging.service';
import { MessagingQueueService } from './messaging-queue.service';

@Module({
  imports: [
    JwtModule.register({ secret: process.env.JWT_SECRET }),
    CustomersModule,
    SmsModule,
    TypeOrmModule.forFeature([
      Customer,
      MessageCampaign,
      MessageRecipient,
      DeliveryAttempt,
      SmsOptOut,
    ]),
  ],
  controllers: [MessagingController],
  providers: [MessagingService, MessagingQueueService],
})
export class MessagingModule {}
