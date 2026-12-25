import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AdminKeyGuard } from '../admin/admin-key.guard';
import { Customer } from '../customers/entities/customer.entity';
import { Definition } from '../definitions/entities/definition.entity';
import { User } from '../users/entities/user.entity';
import { Lead } from './entities/lead.entity';
import { AdminLeadsController, LeadsController } from './leads.controller';
import { LeadsService } from './leads.service';
@Module({
  imports: [
    TypeOrmModule.forFeature([Lead, Definition, User, Customer]),
    JwtModule.register({ secret: process.env.JWT_SECRET }),
  ],
  controllers: [LeadsController, AdminLeadsController],
  providers: [LeadsService, AdminKeyGuard],
  exports: [LeadsService, TypeOrmModule],
})
export class LeadsModule {}
