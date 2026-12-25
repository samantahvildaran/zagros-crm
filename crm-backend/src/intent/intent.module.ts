import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { TypeOrmModule } from '@nestjs/typeorm';
import { IntentController } from './intent.controller';
import { IntentExecution } from './entities/intent-execution.entity';
import { IntentOffer } from './entities/intent-offer.entity';
import { IntentRule } from './entities/intent-rule.entity';
import { IntentService } from './intent.service';

@Module({
  imports: [
    JwtModule.register({ secret: process.env.JWT_SECRET }),
    TypeOrmModule.forFeature([IntentRule, IntentExecution, IntentOffer]),
  ],
  controllers: [IntentController],
  providers: [IntentService],
})
export class IntentModule {}
