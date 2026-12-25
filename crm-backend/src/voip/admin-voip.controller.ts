import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Post,
  Put,
  UseGuards,
} from '@nestjs/common';
import { AdminKeyGuard } from '../admin/admin-key.guard';
import {
  AdminUpsertVoipConnectionDto,
  TestVoipConnectionDto,
} from './dto/voip-connection.dto';
import { VoipService } from './voip.service';

@Controller('voip/admin')
@UseGuards(AdminKeyGuard)
export class AdminVoipController {
  constructor(private readonly voipService: VoipService) {}

  @Get('connection')
  getConnection() {
    return this.voipService.getAdminConnection();
  }

  @Put('connection')
  saveConnection(@Body() dto: AdminUpsertVoipConnectionDto) {
    return this.voipService.upsertAdminConnection(dto);
  }

  @Delete('connection')
  removeConnection() {
    return this.voipService.removeAdminConnection();
  }

  @Post('connection/test')
  @HttpCode(HttpStatus.OK)
  testStoredConnection() {
    return this.voipService.testAdminStored();
  }

  @Post('connection/test-draft')
  @HttpCode(HttpStatus.OK)
  testDraftConnection(@Body() dto: TestVoipConnectionDto) {
    return this.voipService.testAdminDraft(dto);
  }
}
