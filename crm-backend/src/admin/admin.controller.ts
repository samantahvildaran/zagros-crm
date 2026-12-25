import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Body,
  Param,
  ParseIntPipe,
  Query,
  UseGuards,
  BadRequestException,
} from '@nestjs/common';
import { AdminKeyGuard } from './admin-key.guard';
import { UsersService } from '../users/users.service';
import { CustomersService } from '../customers/customers.service';
import { BankCardsService } from '../wallet/bank-cards.service';
import { BankCardStatus } from '../wallet/entities/bank-card.entity';
import { PlansService } from '../plans/plans.service';

@Controller('admin')
@UseGuards(AdminKeyGuard)
export class AdminController {
  constructor(
    private readonly usersService: UsersService,
    private readonly customersService: CustomersService,
    private readonly bankCardsService: BankCardsService,
    private readonly plansService: PlansService,
  ) {}

  // =========================================================
  // پلن‌ها و پرمیشن‌بندی
  // =========================================================

  @Get('plans')
  listPlans() {
    return this.plansService.findAllForAdmin();
  }

  @Get('plans/:id')
  getPlan(@Param('id', ParseIntPipe) id: number) {
    return this.plansService.findById(id);
  }

  @Post('plans')
  createPlan(@Body() body: any) {
    return this.plansService.create(body);
  }

  @Patch('plans/:id')
  updatePlan(@Param('id', ParseIntPipe) id: number, @Body() body: any) {
    return this.plansService.updatePlan(id, body);
  }

  @Delete('plans/:id')
  async deletePlan(@Param('id', ParseIntPipe) id: number) {
    await this.plansService.removePlan(id);
    return { success: true };
  }

  // =========================================================
  // مشتریان واقعی کارخانه
  //
  // قبلاً /admin/customers به اشتباه users را برمی‌گرداند.
  // از اینجا به بعد این namespace فقط Customer واقعی است.
  // =========================================================

  @Get('customers/sales-employees')
  getSalesEmployeesForCustomers() {
    return this.customersService.getAssignableSalesEmployees();
  }

  @Get('customers/definitions')
  getCustomerDefinitions(@Query('assignedUserId') assignedUserId?: string) {
    return this.customersService.getAdminCustomerDefinitions(assignedUserId);
  }

  @Get('customers')
  listCustomers(
    @Query('page') page = '1',
    @Query('limit') limit = '25',
    @Query('q') q?: string,
    @Query('mobile') mobile?: string,
    @Query('email') email?: string,
    @Query('level') level?: string,
    @Query('status') status?: string,
    @Query('clubOnly') clubOnly?: string,
    @Query('assignedUserId') assignedUserId?: string,
    @Query('assignment') assignment?: 'assigned' | 'unassigned',
    @Query('sortKey') sortKey?: string,
    @Query('sortDir') sortDir?: 'asc' | 'desc',
  ) {
    return this.customersService.getAdminCustomers({
      page: Number(page) || 1,
      limit: Number(limit) || 25,
      q,
      mobile,
      email,
      level,
      status,
      clubOnly: clubOnly === 'true',
      assignedUserId,
      assignment,
      sortKey,
      sortDir,
    });
  }

  @Post('customers')
  createCustomer(@Body() body: any) {
    return this.customersService.createAdminCustomer(body);
  }

  /**
   * routeهای ثابت باید قبل از customers/:id تعریف شوند.
   */
  @Patch('customers/bulk-assignment')
  bulkAssignCustomers(
    @Body('customerIds') customerIds: unknown,
    @Body('userId') userId: unknown,
  ) {
    return this.customersService.bulkAssignCustomers(customerIds, userId);
  }

  @Patch('customers/:id/assignment')
  assignCustomer(@Param('id') id: string, @Body('userId') userId: unknown) {
    return this.customersService.assignCustomer(id, userId);
  }

  @Get('customers/:id')
  getCustomer(@Param('id') id: string) {
    return this.customersService.getAdminCustomer(id);
  }

  @Patch('customers/:id')
  updateCustomer(@Param('id') id: string, @Body() body: any) {
    return this.customersService.updateAdminCustomer(id, body);
  }

  // =========================================================
  // کاربران پنل فروش
  //
  // User همان کارمند فروش است. این endpoint جدید نیست؛ فقط helper
  // داخلی AdminController در صورت نیاز به استفاده مدیریتی از UsersService.
  // CRUD اصلی User همچنان زیر /users باقی می‌ماند.
  // =========================================================

  @Get('sales-users')
  async listSalesUsers() {
    const users = await this.usersService.findAll();

    return {
      success: true,
      data: users.map((user) => ({
        id: user.id,
        firstName: user.firstName,
        familyName: user.familyName,
        fullName:
          `${user.firstName || ''} ${user.familyName || ''}`
            .replace(/\s+/g, ' ')
            .trim() ||
          user.username ||
          user.mobile,
        username: user.username || null,
        mobile: user.mobile,
        email: user.email || null,
        jobTitle: user.jobTitle || null,
        status: user.status,
        lastLoginAt: user.lastLoginAt || null,
        createdAt: user.createdAt,
      })),
    };
  }

  // =========================================================
  // کارت بانکی
  // =========================================================

  @Patch('bank-cards/:id')
  async setCardStatus(
    @Param('id') id: string,
    @Body() body: { status: 'verified' | 'rejected' },
  ) {
    if (!['verified', 'rejected'].includes(body.status)) {
      throw new BadRequestException('وضعیت نامعتبر است');
    }

    const status =
      body.status === 'verified'
        ? BankCardStatus.VERIFIED
        : BankCardStatus.REJECTED;

    return this.bankCardsService.setStatus(id, status);
  }
}
