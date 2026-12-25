import {
  Body,
  Controller,
  Delete,
  Get,
  Headers,
  Param,
  Patch,
  Post,
  Put,
  Query,
  UnauthorizedException,
} from '@nestjs/common';
import { Throttle } from '@nestjs/throttler';
import { JwtService } from '@nestjs/jwt';
import { ClubAnalyticsService } from './club-analytics.service';

@Throttle({ default: { limit: 40, ttl: 60_000 } })
@Controller()
export class ClubAnalyticsController {
  constructor(
    private readonly analytics: ClubAnalyticsService,
    private readonly jwtService: JwtService,
  ) {}

  private panelUserId(authHeader: string): string {
    const token = authHeader?.replace('Bearer ', '');
    if (!token) throw new UnauthorizedException('توکن ارسال نشده');
    try {
      const decoded = this.jwtService.verify(token, {
        secret: process.env.JWT_SECRET,
      });
      if (!decoded?.sub) throw new UnauthorizedException('توکن نامعتبر است');
      return decoded.sub;
    } catch {
      throw new UnauthorizedException('توکن نامعتبر است');
    }
  }

  // ── Panel: category repurchase ──
  @Get('club/categories/repurchase')
  listCategories(@Headers('authorization') auth: string) {
    return this.analytics.listCategoriesWithRepurchase(this.panelUserId(auth));
  }

  @Put('club/categories/repurchase')
  upsertCategory(
    @Headers('authorization') auth: string,
    @Body() body: { categoryName: string; repurchaseDays: number },
  ) {
    return this.analytics.upsertCategoryRepurchase(
      this.panelUserId(auth),
      body.categoryName,
      body.repurchaseDays,
    );
  }

  @Delete('club/categories/repurchase/:name')
  deleteCategory(
    @Headers('authorization') auth: string,
    @Param('name') name: string,
  ) {
    return this.analytics.deleteCategoryRepurchase(
      this.panelUserId(auth),
      decodeURIComponent(name),
    );
  }

  // ── Panel: analytics settings ──
  @Get('club/settings')
  getSettings(@Headers('authorization') auth: string) {
    return this.analytics.getAnalyticsSettings(this.panelUserId(auth));
  }

  @Patch('club/settings')
  updateSettings(
    @Headers('authorization') auth: string,
    @Body() body: { rankingPeriodDays?: number | null; churnDays?: number },
  ) {
    return this.analytics.updateAnalyticsSettings(this.panelUserId(auth), body);
  }

  // ── Panel: reports ──
  @Get('club/reports/sales/summary')
  salesSummary(
    @Headers('authorization') auth: string,
    @Query('from') from?: string,
    @Query('to') to?: string,
  ) {
    return this.analytics.salesSummary(this.panelUserId(auth), { from, to });
  }

  @Get('club/reports/sales/products')
  salesProducts(
    @Headers('authorization') auth: string,
    @Query('from') from?: string,
    @Query('to') to?: string,
    @Query('sortBy') sortBy?: 'qty' | 'amount',
    @Query('limit') limit?: string,
  ) {
    return this.analytics.salesByProduct(this.panelUserId(auth), {
      from,
      to,
      sortBy,
      limit: limit ? Number(limit) : 50,
    });
  }

  @Get('club/reports/sales/categories')
  salesCategories(
    @Headers('authorization') auth: string,
    @Query('from') from?: string,
    @Query('to') to?: string,
    @Query('sortBy') sortBy?: 'qty' | 'amount',
  ) {
    return this.analytics.salesByCategory(this.panelUserId(auth), {
      from,
      to,
      sortBy,
    });
  }

  @Get('club/reports/sales/heatmap')
  heatmap(
    @Headers('authorization') auth: string,
    @Query('from') from?: string,
    @Query('to') to?: string,
    @Query('membersOnly') membersOnly?: string,
  ) {
    return this.analytics.categoryPurchaseHeatmap(this.panelUserId(auth), {
      from,
      to,
      membersOnly: membersOnly === '1' || membersOnly === 'true',
    });
  }

  @Get('club/reports/retention')
  retention(
    @Headers('authorization') auth: string,
    @Query('rollingDays') rollingDays?: string,
  ) {
    return this.analytics.retention(this.panelUserId(auth), {
      rollingDays: rollingDays ? Number(rollingDays) : 90,
    });
  }

  @Get('club/reports/top-customers')
  topCustomers(
    @Headers('authorization') auth: string,
    @Query('metric') metric?: 'points' | 'spent' | 'orders',
    @Query('limit') limit?: string,
  ) {
    return this.analytics.topCustomers(this.panelUserId(auth), {
      metric,
      limit: limit ? Number(limit) : 10,
    });
  }

  @Get('club/reports/tiers')
  tiers(@Headers('authorization') auth: string) {
    return this.analytics.tierBreakdown(this.panelUserId(auth));
  }

  @Get('club/reports/conversion')
  conversion(
    @Headers('authorization') auth: string,
    @Query('from') from?: string,
    @Query('to') to?: string,
  ) {
    return this.analytics.memberToBuyerConversion(this.panelUserId(auth), {
      from,
      to,
    });
  }

  @Get('club/reports/birthdays')
  birthdays(
    @Headers('authorization') auth: string,
    @Query('days') days?: string,
  ) {
    return this.analytics.birthdayMembers(
      this.panelUserId(auth),
      days ? Number(days) : 7,
    );
  }

  @Get('club/reports/churn')
  churn(
    @Headers('authorization') auth: string,
    @Query('membersOnly') membersOnly?: string,
    @Query('churnDays') churnDays?: string,
    @Query('limit') limit?: string,
  ) {
    return this.analytics.churnRisk(this.panelUserId(auth), {
      membersOnly: membersOnly !== '0' && membersOnly !== 'false',
      churnDays: churnDays ? Number(churnDays) : undefined,
      limit: limit ? Number(limit) : 50,
    });
  }

  @Get('club/reports/vip')
  vip(@Headers('authorization') auth: string) {
    return this.analytics.vipTrend(this.panelUserId(auth));
  }

  @Get('club/reports/clv')
  clv(@Headers('authorization') auth: string, @Query('limit') limit?: string) {
    return this.analytics.clvReport(this.panelUserId(auth), {
      limit: limit ? Number(limit) : 50,
    });
  }

  @Get('club/reports/revenue')
  revenue(
    @Headers('authorization') auth: string,
    @Query('from') from?: string,
    @Query('to') to?: string,
  ) {
    return this.analytics.clubRevenue(this.panelUserId(auth), { from, to });
  }

  @Throttle({ default: { limit: 20, ttl: 60_000 } })
  @Get('club/reports/loyalty-bundle')
  loyaltyBundle(
    @Headers('authorization') auth: string,
    @Query('from') from?: string,
    @Query('to') to?: string,
    @Query('rollingDays') rollingDays?: string,
  ) {
    return this.analytics.loyaltyBundle(this.panelUserId(auth), {
      from,
      to,
      rollingDays: rollingDays ? Number(rollingDays) : 90,
    });
  }

  @Get('club/reports/cross-sell')
  crossSell(
    @Headers('authorization') auth: string,
    @Query('minSupport') minSupport?: string,
    @Query('limit') limit?: string,
    @Query('productId') productId?: string,
  ) {
    return this.analytics.crossSell(this.panelUserId(auth), {
      minSupport: minSupport ? Number(minSupport) : 3,
      limit: limit ? Number(limit) : 50,
      productId: productId ? Number(productId) : undefined,
    });
  }

  @Get('club/reports/visits-purchases')
  visitsPurchases(@Headers('authorization') auth: string) {
    return this.analytics.visitsPurchasesTrends(this.panelUserId(auth));
  }

  @Get('club/reports/online')
  online(
    @Headers('authorization') auth: string,
    @Query('from') from?: string,
    @Query('to') to?: string,
  ) {
    return this.analytics.onlineReport(this.panelUserId(auth), { from, to });
  }

  @Get('club/reports/abandoned-carts')
  abandoned(
    @Headers('authorization') auth: string,
    @Query('from') from?: string,
    @Query('to') to?: string,
    @Query('limit') limit?: string,
  ) {
    return this.analytics.abandonedCartsReport(this.panelUserId(auth), {
      from,
      to,
      limit: limit ? Number(limit) : 50,
    });
  }

  // ── Occasions & campaigns ──
  @Get('club/occasions')
  occasions(
    @Headers('authorization') auth: string,
    @Query('month') month?: string,
  ) {
    return this.analytics.listOccasions(
      this.panelUserId(auth),
      month ? Number(month) : undefined,
    );
  }

  @Post('club/occasions')
  createOccasion(
    @Headers('authorization') auth: string,
    @Body()
    body: {
      title: string;
      month: number;
      day: number;
      description?: string;
      metadata?: Record<string, any>;
    },
  ) {
    return this.analytics.createOccasion(this.panelUserId(auth), body);
  }

  @Get('club/campaigns')
  campaigns(@Headers('authorization') auth: string) {
    return this.analytics.listCampaigns(this.panelUserId(auth));
  }

  @Get('club/campaigns/overview')
  campaignsOverview(@Headers('authorization') auth: string) {
    return this.analytics.campaignsOverview(this.panelUserId(auth));
  }

  @Get('club/campaigns/:id')
  getCampaign(@Headers('authorization') auth: string, @Param('id') id: string) {
    return this.analytics.getCampaign(this.panelUserId(auth), id);
  }

  @Post('club/campaigns')
  createCampaign(
    @Headers('authorization') auth: string,
    @Body()
    body: {
      title: string;
      type?: string;
      startAt: string;
      endAt: string;
      occasionId?: string;
      description?: string;
      status?: string;
      metadata?: Record<string, any>;
    },
  ) {
    return this.analytics.createCampaign(this.panelUserId(auth), body);
  }

  @Patch('club/campaigns/:id')
  updateCampaign(
    @Headers('authorization') auth: string,
    @Param('id') id: string,
    @Body()
    body: {
      title?: string;
      type?: string;
      startAt?: string;
      endAt?: string;
      occasionId?: string | null;
      description?: string | null;
      status?: string;
      metadata?: Record<string, any>;
    },
  ) {
    return this.analytics.updateCampaign(this.panelUserId(auth), id, body);
  }

  @Delete('club/campaigns/:id')
  deleteCampaign(
    @Headers('authorization') auth: string,
    @Param('id') id: string,
  ) {
    return this.analytics.deleteCampaign(this.panelUserId(auth), id);
  }

  @Get('club/campaigns/:id/effectiveness')
  effectiveness(
    @Headers('authorization') auth: string,
    @Param('id') id: string,
  ) {
    return this.analytics.campaignEffectiveness(this.panelUserId(auth), id);
  }

  @Patch('club/occasions/:id')
  updateOccasion(
    @Headers('authorization') auth: string,
    @Param('id') id: string,
    @Body() body: any,
  ) {
    return this.analytics.updateOccasion(this.panelUserId(auth), id, body);
  }

  @Delete('club/occasions/:id')
  deleteOccasion(
    @Headers('authorization') auth: string,
    @Param('id') id: string,
  ) {
    return this.analytics.deleteOccasion(this.panelUserId(auth), id);
  }
}
