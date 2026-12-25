import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { TypeOrmModule } from '@nestjs/typeorm';
import { LotteryDraw } from './entities/lottery-draw.entity';
import { LotteryController } from './lottery.controller';
import { LotteryService } from './lottery.service';
@Module({
  imports: [
    JwtModule.register({ secret: process.env.JWT_SECRET }),
    TypeOrmModule.forFeature([LotteryDraw]),
  ],
  controllers: [LotteryController],
  providers: [LotteryService],
})
export class LotteryModule {}
