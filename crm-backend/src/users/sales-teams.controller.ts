import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common';
import { AdminKeyGuard } from '../admin/admin-key.guard';
import { SalesTeamsService } from './sales-teams.service';

@Controller('sales-teams')
@UseGuards(AdminKeyGuard)
export class SalesTeamsController {
  constructor(private readonly service: SalesTeamsService) {}

  @Get()
  list() {
    return this.service.list();
  }

  @Post()
  create(@Body() body: any) {
    return this.service.create(body);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() body: any) {
    return this.service.update(Number(id), body);
  }

  @Patch(':id/manager-status')
  setManagerStatus(@Param('id') id: string, @Body('active') active: boolean) {
    return this.service.setManagerActive(Number(id), Boolean(active));
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.service.remove(Number(id));
  }
}
