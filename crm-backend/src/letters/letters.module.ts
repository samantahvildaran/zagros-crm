import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from '../users/entities/user.entity';
import { NotificationsModule } from '../notifications/notifications.module';
import { Letter } from './entities/letter.entity';
import { LetterRecipientRecord } from './entities/letter-recipient.entity';
import { LetterAttachmentRecord } from './entities/letter-attachment.entity';
import { LetterReferralRecord } from './entities/letter-referral.entity';
import { LettersController } from './letters.controller';
import { LettersService } from './letters.service';
@Module({
  imports: [
    TypeOrmModule.forFeature([
      Letter,
      LetterRecipientRecord,
      LetterAttachmentRecord,
      LetterReferralRecord,
      User,
    ]),
    JwtModule.register({ secret: process.env.JWT_SECRET }),
    NotificationsModule,
  ],
  controllers: [LettersController],
  providers: [LettersService],
})
export class LettersModule {}
