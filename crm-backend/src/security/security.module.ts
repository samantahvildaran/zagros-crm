import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SecurityNonce } from './entities/nonce.entity';
import { SecurityService } from './security.service';

@Module({
  imports: [TypeOrmModule.forFeature([SecurityNonce])],
  providers: [SecurityService],
  exports: [SecurityService],
})
export class SecurityModule {}
