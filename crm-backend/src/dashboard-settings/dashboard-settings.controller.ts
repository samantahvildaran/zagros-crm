import { Body, Controller, Get, Put, UseGuards } from '@nestjs/common';
import { AdminKeyGuard } from '../admin/admin-key.guard';
import { DashboardSettingsService } from './dashboard-settings.service';

@Controller('dashboard-settings')
export class DashboardSettingsController {
  constructor(private readonly service: DashboardSettingsService) {}

  @Get()
  get() {
    return this.service.get();
  }

  @Put()
  @UseGuards(AdminKeyGuard)
  update(@Body() body: unknown) {
    return this.service.update(body);
  }
}
