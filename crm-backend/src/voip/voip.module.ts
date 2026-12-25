import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { JwtModule } from '@nestjs/jwt';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AdminKeyGuard } from '../admin/admin-key.guard';
import { VoipConnection } from './entities/voip-connection.entity';
import { AsteriskAmiService } from './services/asterisk-ami.service';
import { PishgamanSipService } from './services/pishgaman-sip.service';
import { VoipCryptoService } from './services/voip-crypto.service';
import { AdminVoipController } from './admin-voip.controller';
import { VoipController } from './voip.controller';
import { VoipService } from './voip.service';

@Module({
  imports: [
    ConfigModule,
    JwtModule.register({}),
    TypeOrmModule.forFeature([VoipConnection]),
  ],
  controllers: [VoipController, AdminVoipController],
  providers: [
    VoipService,
    VoipCryptoService,
    AsteriskAmiService,
    PishgamanSipService,
    AdminKeyGuard,
  ],
  exports: [VoipService],
})
export class VoipModule {}
