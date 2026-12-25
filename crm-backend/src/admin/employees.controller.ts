import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
  Req,
  UseGuards,
} from '@nestjs/common';
import type { Request } from 'express';
import {
  AdminJwtGuard,
  type AuthenticatedAdmin,
} from '../auth/guards/admin-jwt.guard';
import {
  CreateEmployeeDto,
  UpdateEmployeeDto,
} from './dto/admin-employee-permission.dto';
import { EmployeesService } from './employees.service';
import { AdminPermissionGuard } from './admin-permission.guard';
import { RequireAdminPermissions } from './require-admin-permissions.decorator';

type AdminRequest = Request & {
  admin?: AuthenticatedAdmin;
};

@Controller('employees')
@UseGuards(AdminJwtGuard, AdminPermissionGuard)
export class EmployeesController {
  constructor(private readonly employees: EmployeesService) {}

  @Get()
  @RequireAdminPermissions('employees.manage')
  list() {
    return this.employees.list();
  }

  @Get(':id')
  @RequireAdminPermissions('employees.manage')
  get(@Param('id') id: string) {
    return this.employees.get(id);
  }

  @Post()
  @RequireAdminPermissions('employees.create')
  create(@Body() body: CreateEmployeeDto) {
    return this.employees.create(body);
  }

  @Put(':id')
  @RequireAdminPermissions('employees.manage')
  update(@Param('id') id: string, @Body() body: UpdateEmployeeDto) {
    return this.employees.update(id, body);
  }

  @Delete(':id')
  @RequireAdminPermissions('employees.manage')
  remove(@Param('id') id: string, @Req() request: AdminRequest) {
    return this.employees.remove(id, String(request.admin?.id || ''));
  }
}
