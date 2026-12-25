import {
  Body,
  Controller,
  Get,
  Param,
  Patch,
  Query,
  UseGuards,
} from '@nestjs/common';
import { AdminJwtGuard } from '../auth/guards/admin-jwt.guard';
import { AdminCustomerCreditService } from './admin-customer-credit.service';
import { AdminPermissionGuard } from './admin-permission.guard';
import { UpdateCustomerCreditLimitDto } from './dto/update-customer-credit-limit.dto';
import { RequireAdminPermissions } from './require-admin-permissions.decorator';

@Controller('admin/crm-customers')
@UseGuards(AdminJwtGuard, AdminPermissionGuard)
@RequireAdminPermissions('customers.credits')
export class AdminCustomerCreditController {
  constructor(private readonly customerCredit: AdminCustomerCreditService) {}

  @Get()
  list(
    @Query('q') q?: string,
    @Query('ownerId') ownerId?: string,
    @Query('page') page = '1',
    @Query('limit') limit = '25',
  ) {
    return this.customerCredit.list({
      q,
      ownerId,
      page: Number(page) || 1,
      limit: Number(limit) || 25,
    });
  }

  @Get(':id')
  get(@Param('id') id: string) {
    return this.customerCredit.get(id);
  }

  @Patch(':id/credit-limit')
  updateCreditLimit(
    @Param('id') id: string,
    @Body() body: UpdateCustomerCreditLimitDto,
  ) {
    return this.customerCredit.updateLimit(id, body.creditLimit);
  }
}
