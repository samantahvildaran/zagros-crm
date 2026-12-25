import {
  Body,
  Controller,
  Get,
  Post,
  Query,
  Req,
  UseGuards,
} from '@nestjs/common';
import type { Request } from 'express';
import {
  AdminJwtGuard,
  type AuthenticatedAdmin,
} from '../auth/guards/admin-jwt.guard';
import { SendAdminBroadcastDto } from './dto/admin-broadcast.dto';
import { AdminBroadcastService } from './admin-broadcast.service';
import { AdminPermissionGuard } from './admin-permission.guard';
import { RequireAdminPermissions } from './require-admin-permissions.decorator';

type AdminRequest = Request & {
  admin?: AuthenticatedAdmin;
};

@Controller('admin/broadcast')
@UseGuards(AdminJwtGuard, AdminPermissionGuard)
@RequireAdminPermissions('broadcast.send')
export class AdminBroadcastController {
  constructor(private readonly broadcast: AdminBroadcastService) {}

  @Get('summary')
  summary() {
    return this.broadcast.summary();
  }

  @Get('recipients')
  recipients(
    @Query('type') type = 'user',
    @Query('q') q = '',
    @Query('page') page = '1',
    @Query('limit') limit = '20',
  ) {
    return this.broadcast.recipients(
      type === 'employee' ? 'employee' : 'user',
      q,
      Number(page),
      Number(limit),
    );
  }

  @Post()
  send(@Req() request: AdminRequest, @Body() body: SendAdminBroadcastDto) {
    return this.broadcast.send(String(request.admin?.id || ''), body);
  }
}
