import {
  Controller,
  Get,
  Post,
  Delete,
  Body,
  Param,
  Headers,
  UnauthorizedException,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { AiService } from './ai.service';
import { CreateChatDto } from './dto/create-chat.dto';
import { SendMessageDto } from './dto/send-message.dto';
import { CurrencyService } from '../common/services/currency.service';

@Controller('ai')
export class AiController {
  constructor(
    private readonly aiService: AiService,
    private readonly jwtService: JwtService,
    private readonly currencyService: CurrencyService,
  ) {}

  private extractUserId(authHeader: string): string {
    const token = authHeader?.replace('Bearer ', '');
    if (!token) throw new UnauthorizedException('توکن ارسال نشده');
    try {
      const decoded = this.jwtService.verify<{ sub?: string }>(token, {
        secret: process.env.JWT_SECRET,
      });
      if (!decoded.sub) throw new UnauthorizedException('توکن نامعتبر است');
      return decoded.sub;
    } catch {
      throw new UnauthorizedException('توکن نامعتبر است');
    }
  }

  @Post('chat')
  @HttpCode(HttpStatus.CREATED)
  async createChat(
    @Headers('authorization') authHeader: string,
    @Body() dto: CreateChatDto,
  ) {
    const userId = this.extractUserId(authHeader);
    return this.aiService.createChat(userId, dto);
  }

  @Get('chat')
  async getChats(@Headers('authorization') authHeader: string) {
    const userId = this.extractUserId(authHeader);
    return this.aiService.getUserChats(userId);
  }

  @Get('chat/:id')
  async getChat(
    @Headers('authorization') authHeader: string,
    @Param('id') id: string,
  ) {
    const userId = this.extractUserId(authHeader);
    return this.aiService.getChat(id, userId);
  }

  @Delete('chat/:id')
  async deleteChat(
    @Headers('authorization') authHeader: string,
    @Param('id') id: string,
  ) {
    const userId = this.extractUserId(authHeader);
    return this.aiService.deleteChat(id, userId);
  }

  @Get('daily-suggestion')
  async getDailySuggestion(@Headers('authorization') authHeader: string) {
    const userId = this.extractUserId(authHeader);
    return this.aiService.getDailySuggestion(userId);
  }

  @Get('customer-analysis/:customerId')
  async getCustomerAnalysis(
    @Headers('authorization') authHeader: string,
    @Param('customerId') customerId: string,
  ) {
    const userId = this.extractUserId(authHeader);
    return this.aiService.getCustomerAnalysis(userId, customerId, false);
  }

  @Post('customer-analysis/:customerId/refresh')
  async refreshCustomerAnalysis(
    @Headers('authorization') authHeader: string,
    @Param('customerId') customerId: string,
  ) {
    const userId = this.extractUserId(authHeader);
    return this.aiService.getCustomerAnalysis(userId, customerId, true);
  }
  @Get('lead-suggestions') leadSuggestions(
    @Headers('authorization') authHeader: string,
  ) {
    return this.aiService.getLeadSuggestions(this.extractUserId(authHeader));
  }
  @Post('lead-suggestions/:customerId/dismiss') dismissLead(
    @Headers('authorization') authHeader: string,
    @Param('customerId') customerId: string,
  ) {
    return this.aiService.dismissLeadSuggestion(
      this.extractUserId(authHeader),
      customerId,
    );
  }
  @Post('lead-suggestions/:customerId/convert') convertLead(
    @Headers('authorization') authHeader: string,
    @Param('customerId') customerId: string,
  ) {
    return this.aiService.convertLeadSuggestion(
      this.extractUserId(authHeader),
      customerId,
    );
  }
  @Get('suggestion-decisions') suggestionDecisions(
    @Headers('authorization') a: string,
  ) {
    return this.aiService.getSuggestionDecisions(this.extractUserId(a));
  }
  @Post('suggestion-decisions') decideSuggestion(
    @Headers('authorization') a: string,
    @Body() b: any,
  ) {
    return this.aiService.decideSuggestion(this.extractUserId(a), b);
  }

  /** Lightweight balance/capability check for active AI controls. */
  @Get('status')
  async getStatus(@Headers('authorization') authHeader: string) {
    const userId = this.extractUserId(authHeader);
    return this.aiService.getStatus(userId);
  }

  // نرخ لحظه‌ای دلار به ریال (نوبیتکس) - برای نمایش هزینه مصرف هوش مصنوعی
  // به ریال در فرانت، به‌جای دلار خام.
  @Get('usd-rate')
  async getUsdRate(@Headers('authorization') authHeader: string) {
    this.extractUserId(authHeader);
    const rate = await this.currencyService.getUsdToTomanRate();
    return { rate };
  }

  @Post('chat/:id/message')
  async sendMessage(
    @Headers('authorization') authHeader: string,
    @Headers('idempotency-key') idempotencyHeader: string | undefined,
    @Param('id') id: string,
    @Body() dto: SendMessageDto,
  ) {
    const userId = this.extractUserId(authHeader);
    return this.aiService.sendMessage(
      id,
      userId,
      dto.content,
      dto.idempotencyKey || idempotencyHeader,
    );
  }
}
