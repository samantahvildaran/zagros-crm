import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from '../users/entities/user.entity';
import { NotificationsModule } from '../notifications/notifications.module';
import { Announcement } from './entities/announcement.entity';
import { AnnouncementsController } from './announcements.controller';
import { AnnouncementsService } from './announcements.service';
import { AnnouncementAudience } from './entities/announcement-audience.entity';
import { AnnouncementReadReceipt } from './entities/announcement-read-receipt.entity';
import { AnnouncementAttachment } from './entities/announcement-attachment.entity';
@Module({
  imports: [
    TypeOrmModule.forFeature([
      Announcement,
      AnnouncementAudience,
      AnnouncementReadReceipt,
      AnnouncementAttachment,
      User,
    ]),
    JwtModule.register({ secret: process.env.JWT_SECRET }),
    NotificationsModule,
  ],
  controllers: [AnnouncementsController],
  providers: [AnnouncementsService],
})
export class AnnouncementsModule {}
