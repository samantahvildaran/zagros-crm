import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AdminKeyGuard } from '../admin/admin-key.guard';
import { CrmCampaign } from '../campaigns/entities/crm-campaign.entity';
import { Customer } from '../customers/entities/customer.entity';
import { Definition } from '../definitions/entities/definition.entity';
import { Lead } from '../leads/entities/lead.entity';
import { User } from '../users/entities/user.entity';
import { CrmTask } from './entities/task.entity';
import { AdminTasksController, TasksController } from './tasks.controller';
import { TasksService } from './tasks.service';
import { NotificationsModule } from '../notifications/notifications.module';
@Module({
  imports: [
    TypeOrmModule.forFeature([
      CrmTask,
      Definition,
      User,
      Customer,
      Lead,
      CrmCampaign,
    ]),
    JwtModule.register({ secret: process.env.JWT_SECRET }),
    NotificationsModule,
  ],
  controllers: [TasksController, AdminTasksController],
  providers: [TasksService, AdminKeyGuard],
  exports: [TasksService, TypeOrmModule],
})
export class TasksModule {}
