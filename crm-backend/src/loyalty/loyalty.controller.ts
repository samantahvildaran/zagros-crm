import {
  Controller,
  Get,
  Post,
  Put,
  Patch,
  Delete,
  Param,
  Body,
  Headers,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { LoyaltyService } from './loyalty.service';
import { CreateLoyaltyTierDto } from './dto/create-loyalty-tier.dto';
import { UpdateLoyaltyTierDto } from './dto/update-loyalty-tier.dto';
import {
  PreviewPointRateDto,
  TogglePointRateDto,
  UpdatePointRateDto,
} from './dto/point-rate.dto';

@Controller()
export class LoyaltyController {
  constructor(
    private readonly loyaltyService: LoyaltyService,
    private readonly jwtService: JwtService,
  ) {}

  private extractPanelUserId(authHeader: string): string {
    const token = authHeader?.replace('Bearer ', '');

    if (!token) {
      throw new UnauthorizedException('توکن ارسال نشده');
    }

    try {
      const decoded = this.jwtService.verify(token, {
        secret: process.env.JWT_SECRET,
      });

      if (!decoded?.sub) {
        throw new UnauthorizedException('توکن نامعتبر است');
      }

      return String(decoded.sub);
    } catch {
      throw new UnauthorizedException('توکن نامعتبر است');
    }
  }

  @Get('loyalty/tiers')
  async getTiers(@Headers('authorization') authHeader: string) {
    return this.loyaltyService.getTiers(this.extractPanelUserId(authHeader));
  }

  @Get('loyalty/tiers/:id')
  async getTierById(
    @Headers('authorization') authHeader: string,
    @Param('id') id: string,
  ) {
    return this.loyaltyService.getTierById(
      this.extractPanelUserId(authHeader),
      id,
    );
  }

  @Post('loyalty/tiers')
  async createTier(
    @Headers('authorization') authHeader: string,
    @Body() body: CreateLoyaltyTierDto,
  ) {
    return this.loyaltyService.createTier(
      this.extractPanelUserId(authHeader),
      body,
    );
  }

  @Patch('loyalty/tiers/:id')
  async updateTier(
    @Headers('authorization') authHeader: string,
    @Param('id') id: string,
    @Body() body: UpdateLoyaltyTierDto,
  ) {
    return this.loyaltyService.updateTier(
      this.extractPanelUserId(authHeader),
      id,
      body,
    );
  }

  @Delete('loyalty/tiers/:id')
  async deleteTier(
    @Headers('authorization') authHeader: string,
    @Param('id') id: string,
  ) {
    return this.loyaltyService.deleteTier(
      this.extractPanelUserId(authHeader),
      id,
    );
  }

  @Get('loyalty/point-rate')
  async getPointRate(@Headers('authorization') authHeader: string) {
    return this.loyaltyService.getPointRate(
      this.extractPanelUserId(authHeader),
    );
  }

  @Put('loyalty/point-rate')
  async updatePointRate(
    @Headers('authorization') authHeader: string,
    @Body() body: UpdatePointRateDto,
  ) {
    return this.loyaltyService.updatePointRate(
      this.extractPanelUserId(authHeader),
      body,
    );
  }

  @Post('loyalty/point-rate/preview')
  async previewPointRate(
    @Headers('authorization') authHeader: string,
    @Body() body: PreviewPointRateDto,
  ) {
    return this.loyaltyService.previewPointRate(
      this.extractPanelUserId(authHeader),
      body,
    );
  }

  @Patch('loyalty/point-rate/toggle')
  async togglePointRate(
    @Headers('authorization') authHeader: string,
    @Body() body: TogglePointRateDto,
  ) {
    return this.loyaltyService.togglePointRate(
      this.extractPanelUserId(authHeader),
      body,
    );
  }

  @Delete('loyalty/point-rate')
  async deletePointRate(@Headers('authorization') authHeader: string) {
    return this.loyaltyService.deletePointRate(
      this.extractPanelUserId(authHeader),
    );
  }
}
