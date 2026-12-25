import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Post,
  Put,
  UseGuards,
} from '@nestjs/common';
import { AdminKeyGuard } from '../admin/admin-key.guard';
import { TestSmsEventDto, UpdateSmsSettingsDto } from './dto/sms-settings.dto';
import { SmsService } from './sms.service';

@Controller('sms/admin')
@UseGuards(AdminKeyGuard)
export class SmsAdminController {
  constructor(private readonly smsService: SmsService) {}

  @Get('settings')
  getSettings() {
    return this.smsService.getAdminSettings();
  }

  @Put('settings')
  saveSettings(@Body() dto: UpdateSmsSettingsDto) {
    return this.smsService.upsertAdminSettings(dto);
  }

  @Post('settings/test')
  @HttpCode(HttpStatus.OK)
  testStoredSettings() {
    return this.smsService.testAdminConnection();
  }

  @Post('settings/test-message')
  @HttpCode(HttpStatus.OK)
  testEventMessage(@Body() dto: TestSmsEventDto) {
    return this.smsService.testAdminEvent(dto.event, dto.mobile);
  }
}
