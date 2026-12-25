import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Put,
  UseGuards,
} from '@nestjs/common';
import { AdminJwtGuard } from '../auth/guards/admin-jwt.guard';
import {
  CreateAdminPermissionDto,
  UpdateAdminPermissionDto,
} from './dto/admin-employee-permission.dto';
import { AdminPermissionsService } from './admin-permissions.service';
import { AdminPermissionGuard } from './admin-permission.guard';
import { RequireAdminPermissions } from './require-admin-permissions.decorator';

@Controller('permissions')
@UseGuards(AdminJwtGuard, AdminPermissionGuard)
@RequireAdminPermissions('employees.permissions')
export class AdminPermissionsController {
  constructor(private readonly permissions: AdminPermissionsService) {}

  @Get()
  list() {
    return this.permissions.list();
  }

  @Post()
  create(@Body() body: CreateAdminPermissionDto) {
    return this.permissions.create(body);
  }

  @Put(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: UpdateAdminPermissionDto,
  ) {
    return this.permissions.update(id, body);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.permissions.remove(id);
  }
}
