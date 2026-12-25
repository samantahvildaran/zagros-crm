import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Body,
  Query,
  Param,
  Headers,
  UnauthorizedException,
  UseGuards,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { WalletService } from './wallet.service';
import { BankCardsService } from './bank-cards.service';
import { CreateBankCardDto } from './dto/create-bank-card.dto';
import { UpdateBankCardDto } from './dto/update-bank-card.dto';
import { AdminWalletOperationDto } from './dto/admin-wallet-operation.dto';
import { ChargeWalletDto } from './dto/charge-wallet.dto';
import { ChargeSmsDto } from './dto/charge-sms.dto';
import { PurchaseAiCreditDto } from './dto/purchase-ai-credit.dto';
import { AdminKeyGuard } from '../admin/admin-key.guard';

@Controller('wallet')
export class WalletController {
  constructor(
    private readonly walletService: WalletService,
    private readonly bankCardsService: BankCardsService,
    private readonly jwtService: JwtService,
  ) {}

  private extractUserId(authHeader: string): string {
    const token = authHeader?.replace('Bearer ', '');
    if (!token) throw new UnauthorizedException('توکن ارسال نشده');

    try {
      const decoded = this.jwtService.verify(token, {
        secret: process.env.JWT_SECRET,
      });
      return decoded.sub;
    } catch {
      throw new UnauthorizedException('توکن نامعتبر یا منقضی شده است');
    }
  }

  @Get('balance')
  getBalance(@Headers('authorization') auth: string) {
    const userId = this.extractUserId(auth);
    return this.walletService.getWalletBalance(userId);
  }

  /** درخواست برداشت توسط خود کاربر */
  @Post('withdraw')
  withdrawOwnWallet(
    @Headers('authorization') auth: string,
    @Body() dto: ChargeWalletDto,
  ) {
    const userId = this.extractUserId(auth);
    return this.walletService.withdrawWallet(
      userId,
      dto.amount,
      dto.description || 'برداشت از کیف پول',
      dto.bank,
    );
  }

  @Post('admin/charge')
  @UseGuards(AdminKeyGuard)
  chargeWallet(@Body() dto: AdminWalletOperationDto) {
    return this.walletService.chargeWallet(
      dto.userId,
      dto.amount,
      dto.description,
      dto.bank,
    );
  }

  @Post('admin/withdraw')
  @UseGuards(AdminKeyGuard)
  withdrawWallet(@Body() dto: AdminWalletOperationDto) {
    return this.walletService.withdrawWallet(
      dto.userId,
      dto.amount,
      dto.description,
      dto.bank,
    );
  }

  @Post('purchase-plan')
  purchasePlan(
    @Headers('authorization') auth: string,
    @Body() body: { planId: number | string; billingCycle?: string },
  ) {
    const userId = this.extractUserId(auth);
    return this.walletService.purchasePlan(
      userId,
      Number(body.planId),
      body.billingCycle || 'monthly',
    );
  }

  @Get('transactions')
  getTransactions(
    @Headers('authorization') auth: string,
    @Query('page') page = 1,
    @Query('limit') limit = 20,
  ) {
    const userId = this.extractUserId(auth);
    return this.walletService.getWalletTransactions(userId, +page, +limit);
  }

  // ----- کارت‌های بانکی -----
  @Get('cards')
  listCards(@Headers('authorization') auth: string) {
    const userId = this.extractUserId(auth);
    return this.bankCardsService.list(userId);
  }

  @Post('cards')
  createCard(
    @Headers('authorization') auth: string,
    @Body() dto: CreateBankCardDto,
  ) {
    const userId = this.extractUserId(auth);
    return this.bankCardsService.create(userId, dto);
  }

  @Patch('cards/:id')
  updateCard(
    @Headers('authorization') auth: string,
    @Param('id') id: string,
    @Body() dto: UpdateBankCardDto,
  ) {
    const userId = this.extractUserId(auth);
    return this.bankCardsService.update(userId, id, dto);
  }

  @Delete('cards/:id')
  deleteCard(@Headers('authorization') auth: string, @Param('id') id: string) {
    const userId = this.extractUserId(auth);
    return this.bankCardsService.remove(userId, id);
  }

  // ----- اعتبار هوش مصنوعی -----
  @Get('ai-credit/balance')
  getAiCreditBalance(@Headers('authorization') auth: string) {
    const userId = this.extractUserId(auth);
    return this.walletService.getAiCreditBalance(userId);
  }

  /** شارژ اعتبار AI توسط خود کاربر از کیف پول اصلی */
  @Post('ai-credit/purchase')
  purchaseAiCredit(
    @Headers('authorization') auth: string,
    @Body() dto: PurchaseAiCreditDto,
  ) {
    const userId = this.extractUserId(auth);
    return this.walletService.chargeAiCredit(
      userId,
      dto.amount,
      dto.description || 'شارژ اعتبار هوش مصنوعی',
    );
  }

  /** شارژ اعتبار AI توسط ادمین برای یک کاربر مشخص */
  @Post('ai-credit/charge')
  @UseGuards(AdminKeyGuard)
  chargeAiCredit(@Body() dto: AdminWalletOperationDto) {
    return this.walletService.chargeAiCredit(
      dto.userId,
      dto.amount,
      dto.description,
    );
  }

  // ----- SMS -----
  @Get('sms/balance')
  getSmsBalance(@Headers('authorization') auth: string) {
    const userId = this.extractUserId(auth);
    return this.walletService.getSmsBalance(userId);
  }

  /** خرید پیامک توسط خود کاربر از کیف پول */
  @Post('sms/purchase')
  purchaseSms(
    @Headers('authorization') auth: string,
    @Body() dto: ChargeSmsDto,
  ) {
    const userId = this.extractUserId(auth);
    return this.walletService.chargeSms(
      userId,
      dto.amount,
      dto.description || 'خرید پیامک',
    );
  }

  @Post('sms/admin/charge')
  @UseGuards(AdminKeyGuard)
  chargeSms(@Body() dto: AdminWalletOperationDto) {
    return this.walletService.chargeSms(
      dto.userId,
      dto.amount,
      dto.description,
    );
  }

  @Get('sms/transactions')
  getSmsTransactions(
    @Headers('authorization') auth: string,
    @Query('page') page = 1,
    @Query('limit') limit = 20,
  ) {
    const userId = this.extractUserId(auth);
    return this.walletService.getSmsTransactions(userId, +page, +limit);
  }
}
