import {
  Body,
  Controller,
  Get,
  Headers,
  Param,
  Patch,
  Post,
  Query,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { CustomersService } from './customers.service';

@Controller()
export class CustomersController {
  constructor(
    private readonly customersService: CustomersService,
    private readonly jwtService: JwtService,
  ) {}

  private extractPanelUserId(authHeader: string): string {
    const token = authHeader?.match(/^Bearer ([^\s]+)$/)?.[1];

    if (!token) {
      throw new UnauthorizedException('توکن نامعتبر است');
    }

    try {
      const decoded = this.jwtService.verify(token);

      if (!decoded?.sub) {
        throw new UnauthorizedException('توکن نامعتبر است');
      }

      return String(decoded.sub);
    } catch {
      throw new UnauthorizedException('توکن نامعتبر است');
    }
  }

  /**
   * User Panel = پنل کارشناس فروش
   *
   * تمام routeهای این Controller در scope کاربر لاگین‌شده هستند.
   * routeهای مدیریتی Customer در AdminController قرار دارند.
   */

  @Get('customers/stats')
  getCustomerStats(@Headers('authorization') authHeader: string) {
    const userId = this.extractPanelUserId(authHeader);
    return this.customersService.getCustomerStats(userId);
  }

  @Get('customers')
  getCustomers(
    @Headers('authorization') authHeader: string,
    @Query('page') page = '1',
    @Query('limit') limit = '25',
    @Query('q') q?: string,
    @Query('mobile') mobile?: string,
    @Query('email') email?: string,
    @Query('level') level?: string,
    @Query('status') status?: string,
    @Query('clubOnly') clubOnly?: string,
    @Query('sortKey') sortKey?: string,
    @Query('sortDir') sortDir?: 'asc' | 'desc',
  ) {
    const userId = this.extractPanelUserId(authHeader);

    return this.customersService.getCustomers(userId, {
      page: Number(page) || 1,
      limit: Number(limit) || 25,
      q,
      mobile,
      email,
      level,
      status,
      clubOnly: clubOnly === 'true',
      sortKey,
      sortDir,
    });
  }

  @Get('customers/definitions')
  getCustomerDefinitions(@Headers('authorization') authHeader: string) {
    const userId = this.extractPanelUserId(authHeader);
    return this.customersService.getCustomerDefinitions(userId);
  }

  @Get('customers/:id')
  getCustomer(
    @Headers('authorization') authHeader: string,
    @Param('id') id: string,
  ) {
    const userId = this.extractPanelUserId(authHeader);
    return this.customersService.getCustomer(userId, id);
  }

  @Post('customers')
  createCustomer(
    @Headers('authorization') authHeader: string,
    @Body() body: any,
  ) {
    const userId = this.extractPanelUserId(authHeader);

    /**
     * نکته اصلی:
     * کارشناس فروش هیچ userIdای برای مالک مشتری تعیین نمی‌کند.
     * userId از JWT گرفته می‌شود و Customer خودکار به همان کارشناس تخصیص می‌گیرد.
     */
    return this.customersService.createCustomer(userId, body);
  }

  @Patch('customers/:id')
  updateCustomer(
    @Headers('authorization') authHeader: string,
    @Param('id') id: string,
    @Body() body: any,
  ) {
    const userId = this.extractPanelUserId(authHeader);
    return this.customersService.updateCustomer(userId, id, body);
  }
}
