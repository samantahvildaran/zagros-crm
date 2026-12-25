import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { JwtModule } from '@nestjs/jwt';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { UsersService } from './users.service';
import { UsersController } from './users.controller';
import { User } from './entities/user.entity';
import { AdminKeyGuard } from '../admin/admin-key.guard';
import { SalesTeam } from './entities/sales-team.entity';
import { SalesTeamsController } from './sales-teams.controller';
import { SalesTeamsService } from './sales-teams.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([User, SalesTeam]),
    JwtModule.registerAsync({
      imports: [ConfigModule],
      useFactory: async (configService: ConfigService) => {
        const secret = configService.get<string>('JWT_SECRET')?.trim();
        if (!secret) {
          throw new Error('JWT_SECRET is required');
        }
        return {
          secret,
          signOptions: { expiresIn: '15m' },
        };
      },
      inject: [ConfigService],
    }),
  ],
  controllers: [UsersController, SalesTeamsController],
  providers: [UsersService, SalesTeamsService, AdminKeyGuard],
  exports: [UsersService],
})
export class UsersModule {}
