import {
  Body,
  Controller,
  Delete,
  Get,
  Headers,
  HttpCode,
  Param,
  Post,
  Query,
} from '@nestjs/common';
import { AuthService } from '../auth/auth.service';
import { CustomersService } from '../customers/customers.service';
import {
  CreateCallLogDto,
  MobileLoginDto,
  QuickCustomerDto,
} from './dto/mobile.dto';
import { MobileAuthService } from './mobile-auth.service';
import { MobileService } from './mobile.service';
import { NotificationsService } from '../notifications/notifications.service';
import { SalesFollowUpsService } from '../sales-followups/sales-followups.service';
import { RegisterSalesFollowUpResultDto } from '../sales-followups/dto/sales-follow-up.dto';

@Controller('mobile/v1')
export class MobileController {
  constructor(
    private readonly auth: AuthService,
    private readonly mobileAuth: MobileAuthService,
    private readonly mobile: MobileService,
    private readonly customers: CustomersService,
    private readonly notifications: NotificationsService,
    private readonly salesFollowUps: SalesFollowUpsService,
  ) {}

  @Post('auth/login')
  @HttpCode(200)
  async login(@Body() dto: MobileLoginDto) {
    const result = await this.auth.login({
      username: dto.username,
      mobile: dto.mobile,
      password: dto.password,
      rememberMe: true,
    });
    this.mobileAuth.assertActive(result.user);
    return { success: true, ...result };
  }

  @Get('customers')
  customersList(
    @Headers('authorization') authorization: string,
    @Query() query: Record<string, string>,
  ) {
    return this.customers.getCustomers(this.mobileAuth.userId(authorization), {
      page: Number(query.page) || 1,
      limit: Number(query.limit) || 25,
      q: query.q,
      mobile: query.phoneNumber,
      status: query.status,
      sortKey: query.sortKey,
      sortDir: query.sortDir as 'asc' | 'desc' | undefined,
    });
  }

  @Post('customers/quick')
  quickCustomer(
    @Headers('authorization') authorization: string,
    @Body() dto: QuickCustomerDto,
  ) {
    return this.mobile.quickCustomer(
      this.mobileAuth.userId(authorization),
      dto,
    );
  }

  @Get('call-logs')
  callLogs(
    @Headers('authorization') authorization: string,
    @Query() query: Record<string, string>,
  ) {
    return this.mobile.listCallLogs(
      this.mobileAuth.userId(authorization),
      query,
    );
  }

  @Get('call-logs/stats')
  callLogStats(@Headers('authorization') authorization: string) {
    return this.mobile.callLogStats(this.mobileAuth.userId(authorization));
  }

  @Post('call-logs')
  createCallLog(
    @Headers('authorization') authorization: string,
    @Body() dto: CreateCallLogDto,
  ) {
    return this.mobile.createCallLog(
      this.mobileAuth.userId(authorization),
      dto,
    );
  }

  @Get('notifications') notificationsList(
    @Headers('authorization') authorization: string,
  ) {
    return this.notifications.list(this.mobileAuth.userId(authorization));
  }
  @Post('notifications/read-all') notificationsReadAll(
    @Headers('authorization') authorization: string,
  ) {
    return this.notifications.readAll(this.mobileAuth.userId(authorization));
  }
  @Post('notifications/:id/read') notificationsRead(
    @Headers('authorization') authorization: string,
    @Param('id') id: string,
  ) {
    return this.notifications.read(this.mobileAuth.userId(authorization), id);
  }
  @Delete('notifications/:id') notificationsRemove(
    @Headers('authorization') authorization: string,
    @Param('id') id: string,
  ) {
    return this.notifications.remove(this.mobileAuth.userId(authorization), id);
  }

  // Mobile contract for the sales-follow-up result form. These endpoints use
  // the same user-scoped data as the panel, but authenticate through the
  // versioned mobile API.
  @Get('sales-followups/options')
  salesFollowUpOptions(@Headers('authorization') authorization: string) {
    return this.salesFollowUps.options(this.mobileAuth.userId(authorization));
  }

  @Get('sales-followups')
  salesFollowUpsList(
    @Headers('authorization') authorization: string,
    @Query() query: Record<string, string>,
  ) {
    return this.salesFollowUps.list(
      this.mobileAuth.userId(authorization),
      query,
    );
  }

  @Get('sales-followups/:id')
  salesFollowUp(
    @Headers('authorization') authorization: string,
    @Param('id') id: string,
  ) {
    return this.salesFollowUps.get(id, this.mobileAuth.userId(authorization));
  }

  @Post('sales-followups/:id/result')
  registerFollowUpResult(
    @Headers('authorization') authorization: string,
    @Param('id') id: string,
    @Body() dto: RegisterSalesFollowUpResultDto,
  ) {
    return this.salesFollowUps.registerResult(
      id,
      this.mobileAuth.userId(authorization),
      dto,
    );
  }
}
