import {
  Injectable,
  Logger,
  NotFoundException,
  BadRequestException,
  ServiceUnavailableException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { In, Repository } from 'typeorm';
import OpenAI from 'openai';
import { Chat } from './entities/chat.entity';
import { Message } from './entities/message.entity';
import { Customer } from '../customers/entities/customer.entity';
import { CatalogProduct, SalesQuote } from '../admin/catalog.entities';
import { UsersService } from '../users/users.service';
import { CurrencyService } from '../common/services/currency.service';
import { WalletService } from '../wallet/wallet.service';
import { DailySuggestion } from './entities/daily-suggestion.entity';
import { Lead } from '../leads/entities/lead.entity';
import { AiLeadDecision } from './entities/ai-lead-decision.entity';
import { AiSuggestionDecision } from './entities/ai-suggestion-decision.entity';
import {
  duplicateMatchReason,
  normalizeIranPhone,
} from './utils/lead-dedup.util';
import { createHash } from 'crypto';
import { AiLeadEvent } from './entities/ai-lead-event.entity';

type SuggestionDecisionInput = {
  suggestionKey?: string;
  status?: string;
  feedback?: string;
};
type GeneratedSuggestion = {
  targetCustomerIds?: string[];
  smsCostPerMessage?: number;
  title?: string;
  description?: string;
  adsBudgetSuggestion?: number;
  estimatedConversionRate?: number;
  actionPlan?: string;
};

type CustomerAnalysisSignalType =
  'opportunity' | 'risk' | 'behavior' | 'payment';

type CustomerAnalysisSignal = {
  type: CustomerAnalysisSignalType;
  title: string;
  description: string;
};

export type CustomerAnalysisResponse = {
  summary: string;
  signals: CustomerAnalysisSignal[];
  recommendedAction: string;
  recommendedOffer: string;
  smsSuggestion: string;
  confidence: number;
  generatedAt: string;
  cached: boolean;
  usage?: {
    promptTokens: number;
    completionTokens: number;
    costToman: number;
  };
};
const asRecord = (value: unknown): Record<string, unknown> =>
  value && typeof value === 'object' ? (value as Record<string, unknown>) : {};
const safeString = (value: unknown) =>
  typeof value === 'string' || typeof value === 'number' ? String(value) : '';

@Injectable()
export class AiService {
  private readonly logger = new Logger(AiService.name);
  private readonly openai: OpenAI;
  private readonly MAX_COMPLETION_TOKENS = 2000;
  private readonly MAX_CONTEXT_ITEMS = 20;
  private readonly MAX_CONTEXT_FIELD_LENGTH = 500;
  private readonly MAX_CHAT_HISTORY_MESSAGES = 20;
  private readonly MAX_DAILY_SUGGESTION_CUSTOMERS = 30;
  private readonly MAX_DAILY_SUGGESTION_ORDERS = 50;
  private readonly MAX_DAILY_SUGGESTION_PRODUCTS = 10;
  private readonly MAX_DAILY_SUGGESTION_COMPLETION_TOKENS = 800;
  private readonly MAX_CUSTOMER_ANALYSIS_COMPLETION_TOKENS = 700;
  private readonly CUSTOMER_ANALYSIS_CACHE_MS = 24 * 60 * 60 * 1000;
  private readonly messageIdempotency = new Map<
    string,
    Promise<Awaited<ReturnType<AiService['sendMessageInternal']>>>
  >();
  private readonly dailySuggestionIdempotency = new Map<
    string,
    Promise<Awaited<ReturnType<AiService['getDailySuggestion']>>>
  >();
  private providerFailures = 0;
  private providerCircuitOpenUntil = 0;

  constructor(
    @InjectRepository(Chat)
    private chatRepository: Repository<Chat>,
    @InjectRepository(Message)
    private messageRepository: Repository<Message>,
    @InjectRepository(Customer)
    private customerRepository: Repository<Customer>,
    @InjectRepository(SalesQuote)
    private quoteRepository: Repository<SalesQuote>,
    @InjectRepository(CatalogProduct)
    private productRepository: Repository<CatalogProduct>,
    @InjectRepository(DailySuggestion)
    private dailySuggestionRepository: Repository<DailySuggestion>,
    @InjectRepository(Lead) private leadRepository: Repository<Lead>,
    @InjectRepository(AiLeadDecision)
    private aiLeadDecisions: Repository<AiLeadDecision>,
    @InjectRepository(AiSuggestionDecision)
    private aiSuggestionDecisions: Repository<AiSuggestionDecision>,
    @InjectRepository(AiLeadEvent)
    private aiLeadEvents: Repository<AiLeadEvent>,
    private readonly usersService: UsersService,
    private readonly currencyService: CurrencyService,
    private readonly walletService: WalletService,
  ) {
    this.openai = new OpenAI({
      apiKey: process.env.AI_API_KEY || '',
      baseURL: process.env.AI_API_URL || 'https://api.gapgpt.app/v1',
      timeout: Number(process.env.AI_TIMEOUT_MS || 30_000),
      maxRetries: 2,
    });
  }

  private async completion(
    params: OpenAI.Chat.Completions.ChatCompletionCreateParamsNonStreaming,
  ) {
    if (Date.now() < this.providerCircuitOpenUntil)
      throw new ServiceUnavailableException(
        'سرویس هوش مصنوعی موقتاً در حال بازیابی است',
      );
    try {
      const result = await this.openai.chat.completions.create(params);
      this.providerFailures = 0;
      return result;
    } catch (error) {
      this.providerFailures += 1;
      if (this.providerFailures >= 5) {
        this.providerCircuitOpenUntil = Date.now() + 60_000;
        this.providerFailures = 0;
      }
      throw error;
    }
  }

  async createChat(userId: string, dto: { title?: string; model?: string }) {
    const chat = this.chatRepository.create({
      title: dto.title || 'چت جدید',
      model: dto.model || process.env.AI_DEFAULT_MODEL || 'gpt-4.1-mini',
      userId,
    });
    return this.chatRepository.save(chat);
  }

  async getUserChats(userId: string) {
    return this.chatRepository.find({
      where: { userId },
      order: { updatedAt: 'DESC' },
    });
  }

  async getChat(chatId: string, userId: string) {
    const chat = await this.chatRepository.findOne({
      where: { id: chatId, userId },
    });
    if (!chat) throw new NotFoundException('چت یافت نشد');

    const messages = await this.messageRepository.find({
      where: { chatId: chat.id },
      order: { createdAt: 'ASC' },
    });

    return { ...chat, messages };
  }

  async deleteChat(chatId: string, userId: string) {
    const chat = await this.chatRepository.findOne({
      where: { id: chatId, userId },
    });
    if (!chat) throw new NotFoundException('چت یافت نشد');
    await this.chatRepository.softRemove(chat);
    return { message: 'چت با موفقیت حذف شد' };
  }

  async getStatus(userId: string) {
    const { balance } = await this.walletService.getAiCreditBalance(userId);
    const model = process.env.AI_DEFAULT_MODEL || 'gpt-4.1-mini';
    return {
      enabled: Boolean(process.env.AI_API_KEY),
      balance,
      currency: 'IRT',
      markupPercent: 10,
      model,
      maxMessageCharacters: 4000,
    };
  }

  async getCustomerAnalysis(
    userId: string,
    customerId: string,
    forceRefresh = false,
  ): Promise<CustomerAnalysisResponse> {
    const customer = await this.customerRepository.findOne({
      where: { id: customerId, userId },
      relations: [
        'customerTypeDefinition',
        'activityTypeDefinition',
        'purchasePowerDefinition',
        'referralSourceDefinition',
      ],
    });

    if (!customer) {
      throw new NotFoundException('مشتری یافت نشد');
    }

    const quotes = await this.quoteRepository.find({
      where: {
        ownerId: userId,
        customerId,
      },
      order: {
        createdAt: 'DESC',
      },
      take: 50,
    });

    const context = this.buildCustomerAnalysisContext(customer, quotes);
    const inputHash = createHash('sha256')
      .update(JSON.stringify(context))
      .digest('hex');

    const metadata = asRecord(customer.metadata);
    const cachedEntry = asRecord(metadata.aiCustomerAnalysis);
    const cachedPayload = asRecord(cachedEntry.payload);
    const cachedGeneratedAt = safeString(cachedEntry.generatedAt);
    const cachedTime = cachedGeneratedAt
      ? new Date(cachedGeneratedAt).getTime()
      : 0;

    const cacheIsFresh =
      cachedEntry.inputHash === inputHash &&
      Number.isFinite(cachedTime) &&
      Date.now() - cachedTime < this.CUSTOMER_ANALYSIS_CACHE_MS &&
      Boolean(safeString(cachedPayload.summary));

    if (!forceRefresh && cacheIsFresh) {
      return {
        summary: safeString(cachedPayload.summary),
        signals: this.normalizeCustomerAnalysisSignals(cachedPayload.signals),
        recommendedAction: safeString(cachedPayload.recommendedAction),
        recommendedOffer: safeString(cachedPayload.recommendedOffer),
        smsSuggestion: safeString(cachedPayload.smsSuggestion),
        confidence: this.customerAnalysisConfidence(cachedPayload.confidence),
        generatedAt: cachedGeneratedAt,
        cached: true,
      };
    }

    if (!process.env.AI_API_KEY) {
      if (safeString(cachedPayload.summary) && cachedGeneratedAt) {
        return {
          summary: safeString(cachedPayload.summary),
          signals: this.normalizeCustomerAnalysisSignals(cachedPayload.signals),
          recommendedAction: safeString(cachedPayload.recommendedAction),
          recommendedOffer: safeString(cachedPayload.recommendedOffer),
          smsSuggestion: safeString(cachedPayload.smsSuggestion),
          confidence: this.customerAnalysisConfidence(cachedPayload.confidence),
          generatedAt: cachedGeneratedAt,
          cached: true,
        };
      }

      throw new ServiceUnavailableException('سرویس هوش مصنوعی فعال نیست');
    }

    const prompt = `شما تحلیل‌گر فروش CRM هستید. فقط بر اساس داده واقعی زیر درباره همین مشتری تحلیل کنید.
هیچ عدد، سابقه، محصول یا رفتاری را که در داده وجود ندارد اختراع نکنید.
هدف، ارائه پیشنهاد عملیاتی کوتاه برای کارشناس فروش است.

داده مشتری:
${JSON.stringify(context)}

قواعد:
- اگر خرید اعتباری یا استفاده از اعتبار وجود دارد، اثر آن را روی پیشنهاد فروش بررسی کن.
- اگر محصول یا گروه محصول پرتکرار وجود دارد، برای upsell/cross-sell از همان داده استفاده کن.
- اگر سابقه کافی وجود ندارد، صریح بگو داده کافی نیست و پیشنهاد کم‌ریسک بده.
- پیامک پیشنهادی حداکثر ۳۲۰ کاراکتر، محترمانه و بدون ادعای تخفیف/طرحی باشد که در داده وجود ندارد.
- خروجی فقط JSON و فارسی باشد.

فرمت دقیق:
{
  "summary": "جمع‌بندی ۱ تا ۳ جمله",
  "signals": [
    {
      "type": "opportunity|risk|behavior|payment",
      "title": "عنوان کوتاه",
      "description": "توضیح مستند به داده"
    }
  ],
  "recommendedAction": "اقدام بعدی پیشنهادی",
  "recommendedOffer": "پیشنهاد فروش یا پیگیری؛ اگر داده کافی نیست همان را بگو",
  "smsSuggestion": "متن پیامک پیشنهادی",
  "confidence": 0
}`;

    const messages: OpenAI.Chat.Completions.ChatCompletionMessageParam[] = [
      {
        role: 'system',
        content:
          'تحلیل‌گر فروش دقیق و محافظه‌کار هستی. فقط از داده ورودی نتیجه بگیر و خروجی JSON معتبر بده.',
      },
      {
        role: 'user',
        content: prompt,
      },
    ];

    const model = process.env.AI_DEFAULT_MODEL || 'gpt-4.1-mini';
    const estimatedPromptTokens = this.estimatePromptTokens(messages);
    const estimatedProviderUsd = this.calculateCost(
      model,
      estimatedPromptTokens,
      this.MAX_CUSTOMER_ANALYSIS_COMPLETION_TOKENS,
    );
    const estimatedUsd = this.walletService.applyAiMarkup(estimatedProviderUsd);
    const { rate: preRate, toman: estimatedToman } =
      await this.currencyService.convertUsd(estimatedUsd);

    const reservation = await this.walletService.reserveAiCredit({
      userId,
      amountToman: estimatedToman,
      usdAmount: estimatedUsd,
      usdRate: preRate,
      model,
      description: `رزرو سقف تحلیل هوشمند مشتری ${customerId}`,
    });

    let completion: OpenAI.Chat.Completions.ChatCompletion;

    try {
      completion = await this.completion({
        model,
        messages,
        max_tokens: this.MAX_CUSTOMER_ANALYSIS_COMPLETION_TOKENS,
        temperature: 0.2,
        response_format: { type: 'json_object' },
      });
    } catch (error) {
      await this.walletService.releaseAiCreditReservation({
        userId,
        reservedToman: reservation.reservedToman,
        reservationTxId: reservation.reservationTxId,
        description: 'بازگشت رزرو تحلیل مشتری به‌خاطر خطای سرویس مدل',
      });

      throw this.toPublicAiException(error, userId, 'customer analysis');
    }

    const rawContent = completion.choices[0]?.message?.content?.trim();

    if (!rawContent) {
      await this.walletService.releaseAiCreditReservation({
        userId,
        reservedToman: reservation.reservedToman,
        reservationTxId: reservation.reservationTxId,
        description: 'بازگشت رزرو تحلیل مشتری به‌خاطر پاسخ خالی',
      });

      throw new ServiceUnavailableException(
        'سرویس هوش مصنوعی تحلیلی تولید نکرد',
      );
    }

    let parsed: Record<string, unknown>;

    try {
      parsed = asRecord(JSON.parse(rawContent));
    } catch {
      await this.walletService.releaseAiCreditReservation({
        userId,
        reservedToman: reservation.reservedToman,
        reservationTxId: reservation.reservationTxId,
        description: 'بازگشت رزرو تحلیل مشتری به‌خاطر پاسخ نامعتبر',
      });

      throw new ServiceUnavailableException('پاسخ تحلیل هوش مصنوعی معتبر نیست');
    }

    const summary = safeString(parsed.summary).trim();

    if (!summary) {
      await this.walletService.releaseAiCreditReservation({
        userId,
        reservedToman: reservation.reservedToman,
        reservationTxId: reservation.reservationTxId,
        description: 'بازگشت رزرو تحلیل مشتری به‌خاطر پاسخ ناقص',
      });

      throw new ServiceUnavailableException('پاسخ تحلیل هوش مصنوعی کامل نیست');
    }

    const promptTokens =
      completion.usage?.prompt_tokens || estimatedPromptTokens;
    const completionTokens = completion.usage?.completion_tokens || 0;
    const providerCostUsd = this.calculateCost(
      model,
      promptTokens,
      completionTokens,
    );
    const costUsd = this.walletService.applyAiMarkup(providerCostUsd);
    const { rate: settledUsdRate, toman: costToman } =
      await this.currencyService.convertUsd(costUsd);

    let settlement: {
      aiCreditBalance: number;
      chargedToman: number;
      reservationTxId?: string;
      undercharged?: boolean;
    };

    try {
      settlement = await this.walletService.settleAiCreditReservation({
        userId,
        reservedToman: reservation.reservedToman,
        actualToman: costToman,
        reservationTxId: reservation.reservationTxId,
        usdAmount: costUsd,
        usdRate: settledUsdRate || preRate,
        promptTokens,
        completionTokens,
        model,
        description: `مصرف تحلیل هوشمند مشتری ${customerId}`,
      });
    } catch (error) {
      await this.walletService.releaseAiCreditReservation({
        userId,
        reservedToman: reservation.reservedToman,
        reservationTxId: reservation.reservationTxId,
        description: 'بازگشت رزرو تحلیل مشتری به‌خاطر خطای تسویه',
      });
      throw error;
    }

    const payload = {
      summary,
      signals: this.normalizeCustomerAnalysisSignals(parsed.signals),
      recommendedAction: safeString(parsed.recommendedAction).trim(),
      recommendedOffer: safeString(parsed.recommendedOffer).trim(),
      smsSuggestion: safeString(parsed.smsSuggestion).trim().slice(0, 320),
      confidence: this.customerAnalysisConfidence(parsed.confidence),
    };

    const generatedAt = new Date().toISOString();

    customer.metadata = {
      ...metadata,
      aiCustomerAnalysis: {
        inputHash,
        generatedAt,
        payload,
      },
    };

    await this.customerRepository.save(customer);

    return {
      ...payload,
      generatedAt,
      cached: false,
      usage: {
        promptTokens,
        completionTokens,
        costToman: settlement.chargedToman,
      },
    };
  }

  private buildCustomerAnalysisContext(
    customer: Customer,
    quotes: SalesQuote[],
  ) {
    const submitted = quotes.filter((quote) => quote.status === 'submitted');
    const drafts = quotes.filter((quote) => quote.status === 'draft');

    const byPayment = {
      cash: submitted.filter((quote) => quote.settlementMethod === 'cash')
        .length,
      check: submitted.filter((quote) => quote.settlementMethod === 'check')
        .length,
      credit: submitted.filter((quote) => quote.settlementMethod === 'credit')
        .length,
    };

    const productMap = new Map<
      string,
      {
        name: string;
        quantity: number;
        amount: number;
      }
    >();

    for (const quote of submitted) {
      for (const item of Array.isArray(quote.items) ? quote.items : []) {
        const name = safeString(item?.name).trim() || 'محصول بدون نام';
        const quantity = Number(item?.quantity || 0);
        const amount = quantity * Number(item?.price || 0);
        const current = productMap.get(name) || {
          name,
          quantity: 0,
          amount: 0,
        };

        current.quantity += Number.isFinite(quantity) ? quantity : 0;
        current.amount += Number.isFinite(amount) ? amount : 0;
        productMap.set(name, current);
      }
    }

    const topProducts = Array.from(productMap.values())
      .sort((a, b) => b.amount - a.amount)
      .slice(0, 5)
      .map((item) => ({
        name: item.name,
        quantity: Number(item.quantity.toFixed(2)),
        amount: Math.round(item.amount),
      }));

    const submittedTotal = submitted.reduce(
      (sum, quote) => sum + Number(quote.total || 0),
      0,
    );
    const creditAmount = submitted.reduce(
      (sum, quote) => sum + Number(quote.creditAmount || 0),
      0,
    );

    const creditLimit = Number(customer.creditLimit || 0);
    const creditReserved = Number(customer.creditReserved || 0);
    const creditUsed = Number(customer.creditUsed || 0);

    return {
      customer: {
        id: customer.id,
        name:
          `${customer.firstName || ''} ${customer.lastName || ''}`.trim() ||
          'بدون نام',
        loyaltyTier: customer.loyaltyTier || customer.loyaltyLevel || null,
        customerType: customer.customerTypeDefinition?.name || null,
        activityType: customer.activityTypeDefinition?.name || null,
        purchasePower: customer.purchasePowerDefinition?.name || null,
        province: customer.province || null,
        city: customer.city || null,
        orderCount: Number(customer.orderCount || 0),
        totalSpent: Number(customer.totalSpent || 0),
        lastOrderAt: customer.lastOrderAt,
        isMember: customer.isMember,
        credit: {
          limit: creditLimit,
          reserved: creditReserved,
          used: creditUsed,
          available: Math.max(0, creditLimit - creditReserved - creditUsed),
        },
      },
      quotes: {
        totalCount: quotes.length,
        submittedCount: submitted.length,
        draftCount: drafts.length,
        submittedTotal: Math.round(submittedTotal),
        averageSubmittedValue: submitted.length
          ? Math.round(submittedTotal / submitted.length)
          : 0,
        lastQuoteAt: quotes[0]?.createdAt || null,
        paymentMix: byPayment,
        creditAmount: Math.round(creditAmount),
        topProducts,
        recent: quotes.slice(0, 8).map((quote) => ({
          date: quote.quoteDate,
          status: quote.status,
          settlementMethod: quote.settlementMethod,
          total: Math.round(Number(quote.total || 0)),
          creditAmount: Math.round(Number(quote.creditAmount || 0)),
          items: (Array.isArray(quote.items) ? quote.items : [])
            .slice(0, 6)
            .map((item) => ({
              name: safeString(item?.name),
              quantity: Number(item?.quantity || 0),
            })),
        })),
      },
    };
  }

  private normalizeCustomerAnalysisSignals(
    value: unknown,
  ): CustomerAnalysisSignal[] {
    if (!Array.isArray(value)) {
      return [];
    }

    const validTypes = new Set<CustomerAnalysisSignalType>([
      'opportunity',
      'risk',
      'behavior',
      'payment',
    ]);

    return value
      .filter((item) => item && typeof item === 'object')
      .map((item) => {
        const row = asRecord(item);
        const rawType = safeString(row.type) as CustomerAnalysisSignalType;

        return {
          type: validTypes.has(rawType) ? rawType : 'behavior',
          title: safeString(row.title).trim().slice(0, 120),
          description: safeString(row.description).trim().slice(0, 500),
        };
      })
      .filter((item) => item.title || item.description)
      .slice(0, 4);
  }

  private customerAnalysisConfidence(value: unknown): number {
    const parsed = Number(value);

    if (!Number.isFinite(parsed)) {
      return 50;
    }

    return Math.max(0, Math.min(100, Math.round(parsed)));
  }

  async getLeadSuggestions(userId: string) {
    const [customers, decisions, leads] = await Promise.all([
      this.customerRepository.find({
        where: { userId, isActive: true },
        order: { totalSpent: 'DESC' },
        take: 100,
      }),
      this.aiLeadDecisions.find({ where: { userId } }),
      this.leadRepository.find({
        where: { createdByUserId: userId },
        select: ['phone'],
      }),
    ]);
    const decided = new Set(decisions.map((item) => item.customerId));
    const phones = new Set(
      leads
        .map((item) => String(item.phone || '').replace(/\D/g, ''))
        .filter(Boolean),
    );
    const suggestions = customers
      .filter(
        (customer) =>
          customer.phone &&
          !decided.has(customer.id) &&
          !phones.has(String(customer.phone).replace(/\D/g, '')),
      )
      .slice(0, 30)
      .map((customer) => ({
        id: customer.id,
        name:
          `${customer.firstName} ${customer.lastName}`.trim() ||
          'مشتری بدون نام',
        phone: customer.phone,
        email: customer.email,
        source: 'تحلیل مشتریان CRM',
        score: Math.min(
          99,
          55 +
            Math.min(customer.orderCount * 5, 25) +
            (Number(customer.totalSpent) > 0 ? 15 : 0),
        ),
        reason:
          customer.orderCount > 0
            ? `${customer.orderCount.toLocaleString('fa-IR')} خرید و سابقه تعامل ثبت‌شده`
            : 'اطلاعات تماس معتبر و پروفایل فعال',
      }));
    if (suggestions.length) {
      const createdEvents = await this.aiLeadEvents.find({
        where: {
          userId,
          customerId: In(suggestions.map((item) => item.id)),
          event: 'created',
        },
        select: ['customerId'],
      });
      const alreadyCreated = new Set(
        createdEvents.map((event) => event.customerId),
      );
      await this.aiLeadEvents.save(
        suggestions.flatMap((item) => [
          ...(!alreadyCreated.has(item.id)
            ? [
                this.aiLeadEvents.create({
                  userId,
                  customerId: item.id,
                  event: 'created',
                  leadId: null,
                  metadata: { score: item.score },
                }),
              ]
            : []),
          this.aiLeadEvents.create({
            userId,
            customerId: item.id,
            event: 'viewed',
            leadId: null,
            metadata: { score: item.score },
          }),
        ]),
      );
    }
    return suggestions;
  }
  getSuggestionDecisions(userId: string) {
    return this.aiSuggestionDecisions.find({
      where: { userId },
      order: { updatedAt: 'DESC' },
      take: 200,
    });
  }
  async decideSuggestion(userId: string, b: SuggestionDecisionInput) {
    const suggestionKey = safeString(b.suggestionKey).trim(),
      status = b.status === 'accepted' ? 'accepted' : 'dismissed';
    if (!suggestionKey)
      throw new BadRequestException('شناسه پیشنهاد الزامی است');
    await this.aiSuggestionDecisions.upsert(
      {
        userId,
        suggestionKey,
        status,
        feedback: safeString(b.feedback).trim() || null,
      },
      ['userId', 'suggestionKey'],
    );
    return { success: true };
  }
  async dismissLeadSuggestion(userId: string, customerId: string) {
    await this.customerRepository.findOneByOrFail({ id: customerId, userId });
    await this.aiLeadDecisions.upsert(
      { userId, customerId, status: 'dismissed', leadId: null },
      ['userId', 'customerId'],
    );
    await this.aiLeadEvents.save(
      this.aiLeadEvents.create({
        userId,
        customerId,
        event: 'dismissed',
        leadId: null,
        metadata: {},
      }),
    );
    return { success: true };
  }
  async convertLeadSuggestion(userId: string, customerId: string) {
    const customer = await this.customerRepository.findOne({
      where: { id: customerId, userId },
    });
    if (!customer || !customer.phone) {
      await this.aiLeadEvents.save(
        this.aiLeadEvents.create({
          userId,
          customerId,
          event: 'failed',
          leadId: null,
          metadata: { reason: 'invalid_customer' },
        }),
      );
      throw new BadRequestException('مشتری پیشنهادی معتبر نیست');
    }
    const phone = normalizeIranPhone(customer.phone);
    if (!/^989\d{9}$/.test(phone)) {
      await this.aiLeadEvents.save(
        this.aiLeadEvents.create({
          userId,
          customerId,
          event: 'failed',
          leadId: null,
          metadata: { reason: 'invalid_phone' },
        }),
      );
      throw new BadRequestException('شماره تماس مشتری معتبر نیست');
    }
    const email = String(customer.email || '')
      .trim()
      .toLowerCase();
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      await this.aiLeadEvents.save(
        this.aiLeadEvents.create({
          userId,
          customerId,
          event: 'failed',
          leadId: null,
          metadata: { reason: 'invalid_email' },
        }),
      );
      throw new BadRequestException('ایمیل مشتری معتبر نیست');
    }
    const firstName = String(customer.firstName || '')
      .trim()
      .toLowerCase();
    const lastName = String(customer.lastName || '')
      .trim()
      .toLowerCase();
    const duplicate = await this.leadRepository
      .createQueryBuilder('lead')
      .where(
        "(regexp_replace(lead.phone, '\\D', '', 'g') IN (:...phones) OR (LOWER(lead.email)=:email AND :email <> '') OR (LOWER(TRIM(lead.\"firstName\"))=:firstName AND LOWER(TRIM(lead.\"lastName\"))=:lastName AND :firstName <> '' AND :lastName <> ''))",
        {
          phones: [phone, phone.replace(/^98/, '0')],
          email,
          firstName,
          lastName,
        },
      )
      .andWhere(
        '(lead."createdByUserId"=:userId OR lead."assignedUserId"=:userId)',
        { userId },
      )
      .getOne();
    if (duplicate) {
      await this.aiLeadEvents.save(
        this.aiLeadEvents.create({
          userId,
          customerId,
          event: 'duplicate',
          leadId: duplicate.id,
          metadata: {
            matchedBy: duplicateMatchReason(customer, duplicate),
          },
        }),
      );
      return {
        lead: duplicate,
        duplicate: true,
        matchReason: duplicateMatchReason(customer, duplicate),
      };
    }
    const lead = await this.leadRepository.save(
      this.leadRepository.create({
        title: `پیگیری ${`${customer.firstName} ${customer.lastName}`.trim() || customer.phone}`,
        firstName: customer.firstName,
        lastName: customer.lastName,
        phone: `+${phone}`,
        email: email || null,
        customerId: customer.id,
        sourceDefinitionId: null,
        statusDefinitionId: null,
        salesStageDefinitionId: null,
        industryDefinitionId: null,
        assignedUserId: userId,
        estimatedValue: null,
        nextFollowUpAt: null,
        notes: 'ایجادشده از سرنخ پیشنهادی AI',
        isActive: true,
        createdByUserId: userId,
      }),
    );
    await this.aiLeadDecisions.upsert(
      { userId, customerId, status: 'converted', leadId: lead.id },
      ['userId', 'customerId'],
    );
    await this.aiLeadEvents.save(
      this.aiLeadEvents.create({
        userId,
        customerId,
        event: 'converted',
        leadId: lead.id,
        metadata: {},
      }),
    );
    return { lead, duplicate: false };
  }
  async sendMessage(
    chatId: string,
    userId: string,
    rawContent: string,
    idempotencyKey?: string,
  ) {
    const key = idempotencyKey ? `${userId}:${chatId}:${idempotencyKey}` : null;
    if (key) {
      const running = this.messageIdempotency.get(key);
      if (running) return running;
      const operation = this.sendMessageInternal(chatId, userId, rawContent);
      this.messageIdempotency.set(key, operation);
      try {
        return await operation;
      } finally {
        this.messageIdempotency.delete(key);
      }
    }
    return this.sendMessageInternal(chatId, userId, rawContent);
  }

  private async sendMessageInternal(
    chatId: string,
    userId: string,
    rawContent: string,
  ) {
    const content = rawContent.trim();
    if (!content) throw new BadRequestException('متن پیام الزامی است');
    if (!process.env.AI_API_KEY) {
      throw new ServiceUnavailableException('سرویس هوش مصنوعی فعال نیست');
    }
    const chat = await this.chatRepository.findOne({
      where: { id: chatId, userId },
    });
    if (!chat) throw new NotFoundException('چت یافت نشد');

    const contextData = await this.buildContextData(userId);
    const previousMessages = await this.messageRepository.find({
      where: { chatId: chat.id },
      order: { createdAt: 'DESC' },
      take: this.MAX_CHAT_HISTORY_MESSAGES,
    });
    previousMessages.reverse();

    const systemContent = `شما یک دستیار هوشمند مدیریت کسب‌وکار هستید. به کاربر کمک می‌کنید داده‌های فروشگاهش را تحلیل کند، کمپین بسازد، و پاداش پیشنهاد دهد.

داده‌های فعلی کاربر:
- مشتریان: ${JSON.stringify(contextData.customers)}
- سفارشات: ${JSON.stringify(contextData.orders)}
- محصولات: ${JSON.stringify(contextData.products)}

پاسخ‌های خود را به صورت مفید، دقیق و به زبان فارسی ارائه دهید.`;

    const messages: OpenAI.Chat.Completions.ChatCompletionMessageParam[] = [
      { role: 'system', content: systemContent },
      ...previousMessages.map((msg) => ({
        role: msg.role,
        content: msg.content,
      })),
      { role: 'user', content },
    ];

    const model = chat.model || process.env.AI_DEFAULT_MODEL || 'gpt-4.1-mini';

    // سقف هزینه با max_tokens رزرو می‌شود تا قبل از API موجودی قفل شود
    const estimatedPromptTokens = this.estimatePromptTokens(messages);
    const estimatedProviderUsd = this.calculateCost(
      model,
      estimatedPromptTokens,
      this.MAX_COMPLETION_TOKENS,
    );
    const estimatedUsd = this.walletService.applyAiMarkup(estimatedProviderUsd);
    const { rate: preRate, toman: estimatedToman } =
      await this.currencyService.convertUsd(estimatedUsd);

    const reservation = await this.walletService.reserveAiCredit({
      userId,
      amountToman: estimatedToman,
      usdAmount: estimatedUsd,
      usdRate: preRate,
      model,
      description: `رزرو سقف مصرف AI مدل ${model}`,
    });

    const userMessage = this.messageRepository.create({
      chatId: chat.id,
      role: 'user',
      content,
    });
    await this.messageRepository.save(userMessage);

    let completion: OpenAI.Chat.Completions.ChatCompletion;
    try {
      completion = await this.completion({
        model,
        messages,
        max_tokens: this.MAX_COMPLETION_TOKENS,
        temperature: 0.7,
      });
    } catch (error) {
      await this.walletService.releaseAiCreditReservation({
        userId,
        reservedToman: reservation.reservedToman,
        reservationTxId: reservation.reservationTxId,
        description: 'بازگشت رزرو AI به‌خاطر خطای سرویس مدل',
      });
      throw this.toPublicAiException(error, userId, 'chat completion');
    }

    const aiContent = completion.choices[0]?.message?.content || '';
    const promptTokens =
      completion.usage?.prompt_tokens || estimatedPromptTokens;
    const completionTokens = completion.usage?.completion_tokens || 0;
    const providerCostUsd = this.calculateCost(
      model,
      promptTokens,
      completionTokens,
    );
    const costUsd = this.walletService.applyAiMarkup(providerCostUsd);
    const { rate: settledUsdRate, toman: costToman } =
      await this.currencyService.convertUsd(costUsd);

    let settlement: {
      aiCreditBalance: number;
      chargedToman: number;
      reservationTxId?: string;
      undercharged?: boolean;
    };
    try {
      settlement = await this.walletService.settleAiCreditReservation({
        userId,
        reservedToman: reservation.reservedToman,
        actualToman: costToman,
        reservationTxId: reservation.reservationTxId,
        usdAmount: costUsd,
        usdRate: settledUsdRate || preRate,
        promptTokens,
        completionTokens,
        model,
        description: `مصرف AI مدل ${model}`,
      });
    } catch (error) {
      this.logger.error(
        `AI settle failed user=${userId} reserved=${reservation.reservedToman} actual=${costToman}: ${
          (error as Error).message
        }`,
      );
      // رزرو قبلاً کسر شده؛ برای جلوگیری از قفل شدن اعتبار، آزادش می‌کنیم
      await this.walletService.releaseAiCreditReservation({
        userId,
        reservedToman: reservation.reservedToman,
        reservationTxId: reservation.reservationTxId,
        description: 'بازگشت رزرو AI به‌خاطر خطای تسویه',
      });
      throw error;
    }

    if (settlement.undercharged) {
      this.logger.warn(
        `AI undercharge user=${userId} actual=${costToman} charged=${settlement.chargedToman}`,
      );
    }

    const aiMessage = this.messageRepository.create({
      chatId: chat.id,
      role: 'assistant',
      content: aiContent,
      promptTokens,
      completionTokens,
      cost: costUsd,
      costToman: settlement.chargedToman,
      usdRate: settledUsdRate || preRate,
    });
    await this.messageRepository.save(aiMessage);
    await this.walletService.attachAiUsageReference(
      settlement.reservationTxId || reservation.reservationTxId,
      aiMessage.id,
    );

    chat.totalTokens += promptTokens + completionTokens;
    chat.totalCost = Number((Number(chat.totalCost || 0) + costUsd).toFixed(8));
    chat.title =
      chat.title === 'چت جدید' ? content.substring(0, 50) : chat.title;
    await this.chatRepository.save(chat);

    return {
      message: aiMessage,
      usage: {
        promptTokens,
        completionTokens,
        cost: costUsd,
        costToman: settlement.chargedToman,
        usdRate: settledUsdRate || preRate,
        estimatedToman,
      },
      aiCreditBalance: settlement.aiCreditBalance,
    };
  }

  private async buildContextData(userId: string) {
    try {
      const [customers, orders, products] = await Promise.all([
        this.customerRepository.find({
          where: { userId },
          take: this.MAX_CONTEXT_ITEMS,
          order: { createdAt: 'DESC' },
        }),
        this.quoteRepository.find({
          where: { ownerId: userId },
          take: this.MAX_CONTEXT_ITEMS,
          order: { createdAt: 'DESC' },
        }),
        this.productRepository.find({
          take: this.MAX_CONTEXT_ITEMS,
          order: { updatedAt: 'DESC' },
        }),
      ]);

      return {
        customers: customers.map((customer) => ({
          id: customer.id,
          orderCount: customer.orderCount,
          totalSpent: Number(customer.totalSpent),
          lastOrderAt: customer.lastOrderAt,
          loyaltyTier: customer.loyaltyTier,
        })),
        orders: orders.map((order) => ({
          status: order.status,
          total: Number(order.total),
          createdAt: order.createdAt,
        })),
        products: products.map((product) => ({
          name: product.name,
          price: Number(product.cashPrice || 0),
        })),
      };
    } catch {
      return { customers: [], orders: [], products: [] };
    }
  }

  async getDailySuggestion(userId: string): Promise<{
    suggestions: Array<{
      title: string;
      description: string;
      stats: {
        totalCustomers: number;
        smsCost: number;
        adsCost: number;
        conversionRate: number;
      };
      customers: Array<{
        id: string;
        name: string;
        phone: string;
        lastPurchaseDate: string;
        totalPurchases: number;
        lastPurchaseAmount: number;
      }>;
      rawSuggestion: string;
    }>;
    usdRate: number;
    generatedAt: string;
  }> {
    const suggestionDate = this.getTehranDateKey();
    const cached = await this.dailySuggestionRepository.findOne({
      where: { userId, suggestionDate },
    });
    if (cached) {
      return cached.payload as Awaited<
        ReturnType<AiService['getDailySuggestion']>
      >;
    }
    if (!process.env.AI_API_KEY) {
      throw new ServiceUnavailableException('سرویس هوش مصنوعی فعال نیست');
    }

    const inFlightKey = `${userId}:${suggestionDate}`;
    const inFlight = this.dailySuggestionIdempotency.get(inFlightKey);
    if (inFlight) return inFlight;

    const operation = this.getOrCreateDailySuggestion(userId, suggestionDate);
    this.dailySuggestionIdempotency.set(inFlightKey, operation);
    try {
      return await operation;
    } finally {
      this.dailySuggestionIdempotency.delete(inFlightKey);
    }
  }

  private async getOrCreateDailySuggestion(
    userId: string,
    suggestionDate: string,
  ) {
    try {
      return await this.generateAndCacheDailySuggestion(userId, suggestionDate);
    } catch (error: unknown) {
      if (asRecord(error).code !== '23505') throw error;
      const generated = await this.dailySuggestionRepository.findOne({
        where: { userId, suggestionDate },
      });
      if (generated) {
        return generated.payload as Awaited<
          ReturnType<AiService['getDailySuggestion']>
        >;
      }
      throw error;
    }
  }

  private getTehranDateKey(): string {
    return new Intl.DateTimeFormat('en-CA', {
      timeZone: 'Asia/Tehran',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    }).format(new Date());
  }

  private async generateAndCacheDailySuggestion(
    userId: string,
    suggestionDate: string,
  ): Promise<Awaited<ReturnType<AiService['getDailySuggestion']>>> {
    const usdRate = await this.currencyService.getUsdToTomanRate();

    // جمع‌آوری داده‌های خلاصه
    const [customers, orders, products] = await Promise.all([
      this.customerRepository.find({
        where: { userId, isActive: true },
        order: { lastOrderAt: 'DESC' },
        take: this.MAX_DAILY_SUGGESTION_CUSTOMERS,
      }),
      this.quoteRepository.find({
        where: { ownerId: userId, status: 'submitted' },
        order: { createdAt: 'DESC' },
        take: this.MAX_DAILY_SUGGESTION_ORDERS,
      }),
      this.productRepository.find({
        order: { updatedAt: 'DESC' },
        take: this.MAX_DAILY_SUGGESTION_PRODUCTS,
      }),
    ]);

    const totalCustomers = customers.length;
    const totalOrders = orders.length;
    const avgOrderValue = orders.length
      ? orders.reduce((s, o) => s + Number(o.total), 0) / orders.length
      : 0;

    // فقط فیلدهای ضروری برای کاهش توکن
    const customerSummary = customers.map((c) => ({
      id: c.id,
      j: c.joinedAt ? new Date(c.joinedAt).toLocaleDateString('fa-IR') : null,
      lo: c.lastOrderAt
        ? new Date(c.lastOrderAt).toLocaleDateString('fa-IR')
        : null,
      oc: c.orderCount,
      ts: Math.round(Number(c.totalSpent)),
      lt: c.loyaltyTier,
    }));

    const productSummary = products.map((p) => ({
      n: p.name,
      p: Math.round(Number(p.cashPrice || 0)),
    }));

    const recentOrders = orders.slice(0, 15).map((o) => ({
      t: Math.round(Number(o.total)),
      d: new Date(o.createdAt).toLocaleDateString('fa-IR'),
    }));

    // تاریخ امروز
    const today = new Date().toLocaleDateString('fa-IR');
    const yesterday = new Date(Date.now() - 86400000).toLocaleDateString(
      'fa-IR',
    );

    const systemPrompt = `مشاور بازاریابی هستی. بر اساس داده‌های زیر ۳ راهکار فروش پیشنهاد بده.

آمار: مشتریان=${totalCustomers}، سفارشات=${totalOrders}، میانگین=${Math.round(avgOrderValue)}ت، دلار=${usdRate}ت، تاریخ=${today}
مشتریان: ${JSON.stringify(customerSummary)}
محصولات: ${JSON.stringify(productSummary)}
سفارشات اخیر: ${JSON.stringify(recentOrders)}

JSON بده (بدون متن اضافه):
{"suggestions":[{"title":"...","description":"...","estimatedConversionRate":20,"smsCostPerMessage":150,"adsBudgetSuggestion":2000000,"targetCustomerIds":["id1"],"actionPlan":"..."},{"title":"...","description":"...","estimatedConversionRate":15,"smsCostPerMessage":150,"adsBudgetSuggestion":1500000,"targetCustomerIds":["id2"],"actionPlan":"..."},{"title":"...","description":"...","estimatedConversionRate":25,"smsCostPerMessage":150,"adsBudgetSuggestion":3000000,"targetCustomerIds":["id3"],"actionPlan":"..."}]}`;

    const model = process.env.AI_DEFAULT_MODEL || 'gpt-4.1-mini';
    const dailyMessages: OpenAI.Chat.Completions.ChatCompletionMessageParam[] =
      [{ role: 'user', content: systemPrompt }];
    const estimatedPromptTokens = this.estimatePromptTokens(dailyMessages);
    const estimatedProviderUsd = this.calculateCost(
      model,
      estimatedPromptTokens,
      this.MAX_DAILY_SUGGESTION_COMPLETION_TOKENS,
    );
    const estimatedUsd = this.walletService.applyAiMarkup(estimatedProviderUsd);
    const { rate: preRate, toman: estimatedToman } =
      await this.currencyService.convertUsd(estimatedUsd);
    const reservation = await this.walletService.reserveAiCredit({
      userId,
      amountToman: estimatedToman,
      usdAmount: estimatedUsd,
      usdRate: preRate,
      model,
      description: `رزرو سقف مصرف پیشنهاد روزانه AI مدل ${model}`,
    });

    let completion: OpenAI.Chat.Completions.ChatCompletion;
    try {
      completion = await this.completion({
        model,
        messages: dailyMessages,
        max_tokens: this.MAX_DAILY_SUGGESTION_COMPLETION_TOKENS,
        temperature: 0.3,
        response_format: { type: 'json_object' },
      });
    } catch (err: unknown) {
      await this.walletService.releaseAiCreditReservation({
        userId,
        reservedToman: reservation.reservedToman,
        reservationTxId: reservation.reservationTxId,
        description: 'بازگشت رزرو پیشنهاد روزانه به‌خاطر خطای سرویس مدل',
      });
      throw this.toPublicAiException(err, userId, 'daily suggestion');
    }

    try {
      const content = completion.choices[0]?.message?.content;
      if (!content?.trim()) {
        throw new ServiceUnavailableException(
          'سرویس هوش مصنوعی پیشنهادی تولید نکرد',
        );
      }

      const parsed: unknown = JSON.parse(content);
      if (
        !parsed ||
        typeof parsed !== 'object' ||
        !Array.isArray((parsed as { suggestions?: unknown }).suggestions) ||
        (parsed as { suggestions: unknown[] }).suggestions.length === 0
      ) {
        throw new ServiceUnavailableException(
          'پاسخ سرویس هوش مصنوعی معتبر نیست',
        );
      }

      const promptTokens =
        completion.usage?.prompt_tokens || estimatedPromptTokens;
      const completionTokens = completion.usage?.completion_tokens || 0;
      const providerCostUsd = this.calculateCost(
        model,
        promptTokens,
        completionTokens,
      );
      const costUsd = this.walletService.applyAiMarkup(providerCostUsd);
      const { rate: settledUsdRate, toman: costToman } =
        await this.currencyService.convertUsd(costUsd);

      await this.walletService.settleAiCreditReservation({
        userId,
        reservedToman: reservation.reservedToman,
        actualToman: costToman,
        reservationTxId: reservation.reservationTxId,
        usdAmount: costUsd,
        usdRate: settledUsdRate || preRate,
        promptTokens,
        completionTokens,
        model,
        description: `مصرف پیشنهاد روزانه AI مدل ${model}`,
      });

      const rawSuggestions = (
        parsed as { suggestions: unknown[] }
      ).suggestions.filter((item): item is GeneratedSuggestion =>
        Boolean(item && typeof item === 'object'),
      );
      const buildSuggestion = (
        s: GeneratedSuggestion,
        fallbackSlice: [number, number],
      ) => {
        const targetIds = Array.isArray(s.targetCustomerIds)
          ? s.targetCustomerIds
          : [];
        const targetCustomers = customers
          .filter((c) =>
            targetIds.length > 0 ? targetIds.includes(c.id) : c.orderCount > 0,
          )
          .slice(fallbackSlice[0], fallbackSlice[1]);

        const finalCustomers = targetCustomers.map((c) => ({
          id: c.id,
          name: `${c.firstName} ${c.lastName}`.trim() || 'ناشناس',
          phone: c.phone || '',
          lastPurchaseDate: c.lastOrderAt
            ? new Date(c.lastOrderAt).toLocaleDateString('fa-IR')
            : yesterday,
          totalPurchases: c.orderCount,
          lastPurchaseAmount: Number(c.totalSpent),
        }));

        const smsCost = finalCustomers.length * (s.smsCostPerMessage || 150);

        return {
          title: s.title || 'راهکار روزانه',
          description: s.description || '',
          stats: {
            totalCustomers: finalCustomers.length,
            smsCost,
            adsCost: s.adsBudgetSuggestion || 2000000,
            conversionRate: s.estimatedConversionRate || 20,
          },
          customers: finalCustomers,
          rawSuggestion: s.actionPlan || '',
        };
      };

      const suggestions = rawSuggestions
        .slice(0, 3)
        .map((s, i) => buildSuggestion(s, [i * 10, i * 10 + 30]));

      // اگه AI کمتر از ۳ راهکار داد، با داده‌های پایه پر می‌کنیم
      while (suggestions.length < 3) {
        suggestions.push({
          title: `راهکار ${suggestions.length + 1}`,
          description: 'بر اساس تحلیل داده‌های فروش',
          stats: {
            totalCustomers: 0,
            smsCost: 0,
            adsCost: 0,
            conversionRate: 0,
          },
          customers: [],
          rawSuggestion: '',
        });
      }

      return this.saveDailySuggestion(userId, suggestionDate, {
        suggestions,
        usdRate: settledUsdRate || preRate || usdRate,
        generatedAt: new Date().toISOString(),
      });
    } catch (error) {
      this.logger.error(
        `Daily suggestion failed user=${userId}: ${(error as Error).message}`,
      );
      await this.walletService.releaseAiCreditReservation({
        userId,
        reservedToman: reservation.reservedToman,
        reservationTxId: reservation.reservationTxId,
        description: 'بازگشت رزرو پیشنهاد روزانه به‌خاطر پاسخ یا تسویه نامعتبر',
      });
      throw error;
    }
  }

  private async saveDailySuggestion(
    userId: string,
    suggestionDate: string,
    payload: Awaited<ReturnType<AiService['getDailySuggestion']>>,
  ): Promise<Awaited<ReturnType<AiService['getDailySuggestion']>>> {
    await this.dailySuggestionRepository.upsert(
      {
        userId,
        suggestionDate,
        payload,
        promptVersion: 'daily-sales-v1',
        model: process.env.AI_DEFAULT_MODEL || 'gpt-4.1-mini',
        inputHash: createHash('sha256')
          .update(JSON.stringify(payload.suggestions.map((item) => item.stats)))
          .digest('hex'),
        confidence: payload.suggestions.length
          ? Number(
              (
                payload.suggestions.reduce(
                  (sum, item) => sum + Number(item.stats.conversionRate || 0),
                  0,
                ) / payload.suggestions.length
              ).toFixed(2),
            )
          : null,
        sourceSummary: {
          suggestionCount: payload.suggestions.length,
          generatedAt: payload.generatedAt,
        },
      },
      ['userId', 'suggestionDate'],
    );
    return payload;
  }

  private buildFallbackSuggestions(
    customers: Customer[],
    usdRate: number,
    yesterday: string,
  ) {
    const now = new Date();
    const ninetyDaysAgo = new Date(now.getTime() - 90 * 86400000);
    const thirtyDaysAgo = new Date(now.getTime() - 30 * 86400000);

    // سگمنت ۱: مشتریانی که ۹۰+ روزه خرید نکردن (خاموش)
    const dormant = customers
      .filter(
        (c) =>
          c.lastOrderAt &&
          new Date(c.lastOrderAt) < ninetyDaysAgo &&
          c.orderCount > 0,
      )
      .slice(0, 20);

    // سگمنت ۲: مشتریان پرخرید (بالای میانگین)
    const avgSpent = customers.length
      ? customers.reduce((s, c) => s + Number(c.totalSpent), 0) /
        customers.length
      : 0;
    const highValue = customers
      .filter((c) => Number(c.totalSpent) > avgSpent * 1.5)
      .slice(0, 20);

    // سگمنت ۳: مشتریان جدید (کمتر از ۳۰ روز)
    const newCustomers = customers
      .filter((c) => c.joinedAt && new Date(c.joinedAt) > thirtyDaysAgo)
      .slice(0, 20);

    const toCustomer = (c: Customer) => ({
      id: c.id,
      name: `${c.firstName} ${c.lastName}`.trim() || 'ناشناس',
      phone: c.phone || '',
      lastPurchaseDate: c.lastOrderAt
        ? new Date(c.lastOrderAt).toLocaleDateString('fa-IR')
        : yesterday,
      totalPurchases: c.orderCount,
      lastPurchaseAmount: Number(c.totalSpent),
    });

    return {
      suggestions: [
        {
          title: 'بازگردانی مشتریان خاموش',
          description: `${dormant.length} مشتری بیش از ۹۰ روز خریدی نداشتند — ارسال کد تخفیف ویژه بازگشت`,
          stats: {
            totalCustomers: dormant.length,
            smsCost: dormant.length * 150,
            adsCost: 2000000,
            conversionRate: 18,
          },
          customers: dormant.map(toCustomer),
          rawSuggestion:
            'یک کد تخفیف ۱۵٪ برای خرید بعدی ارسال کنید. پیام: "دلمان برایتان تنگ شده! با کد RETURN15 از ۱۵٪ تخفیف بهره‌مند شوید"',
        },
        {
          title: 'تقدیر از مشتریان پرارزش',
          description: `${highValue.length} مشتری VIP — ارسال پیام تشکر و پیشنهاد محصول ویژه`,
          stats: {
            totalCustomers: highValue.length,
            smsCost: highValue.length * 150,
            adsCost: 1500000,
            conversionRate: 32,
          },
          customers: highValue.map(toCustomer),
          rawSuggestion:
            'به مشتریان پرخرید پیام شخصی‌سازی‌شده ارسال کنید و محصولات جدید یا پیشنهاد ویژه VIP بفرستید',
        },
        {
          title: 'خوش‌آمدگویی به مشتریان جدید',
          description: `${newCustomers.length} مشتری جدید در ۳۰ روز گذشته — آشنایی با خدمات و ایجاد وفاداری اولیه`,
          stats: {
            totalCustomers: newCustomers.length,
            smsCost: newCustomers.length * 150,
            adsCost: 1000000,
            conversionRate: 25,
          },
          customers: newCustomers.map(toCustomer),
          rawSuggestion:
            'پیام خوش‌آمدگویی همراه با راهنمای خدمات و یک کد تخفیف اولین خرید بعدی ارسال کنید',
        },
      ],
      usdRate,
      generatedAt: new Date().toISOString(),
    };
  }

  /** تخمین محافظه‌کارانه توکن ورودی قبل از پاسخ provider */
  private estimatePromptTokens(
    messages: OpenAI.Chat.Completions.ChatCompletionMessageParam[],
  ): number {
    const chars = messages.reduce((sum, msg) => {
      const content =
        typeof msg.content === 'string'
          ? msg.content
          : JSON.stringify(msg.content ?? '');
      return sum + content.length;
    }, 0);
    // برای فارسی حدوداً ۲ کاراکتر ≈ ۱ توکن؛ با ضریب محافظه‌کارانه ۱.۲۵
    return Math.max(1, Math.ceil((chars / 2) * 1.25));
  }

  /**
   * قیمت‌گذاری دلاری به ازای ۱M توکن (USD).
   * خروجی معمولاً گران‌تر از ورودی است.
   */
  private calculateCost(
    model: string,
    promptTokens: number,
    completionTokens: number,
  ): number {
    const pricing: Record<string, { input: number; output: number }> = {
      'gpt-4.1-mini': { input: 0.4, output: 1.6 },
      'gpt-4.1': { input: 2.0, output: 8.0 },
      'gpt-4o': { input: 2.5, output: 10.0 },
      'gpt-4o-mini': { input: 0.15, output: 0.6 },
      'mistral-large': { input: 2.0, output: 6.0 },
    };

    const p = pricing[model] || { input: 0.5, output: 1.5 };
    const inputCost = (promptTokens / 1_000_000) * p.input;
    const outputCost = (completionTokens / 1_000_000) * p.output;
    // ۸ رقم اعشار دلاری؛ تبدیل نهایی به ریال با ceil انجام می‌شود
    return Math.round((inputCost + outputCost) * 100_000_000) / 100_000_000;
  }

  private capPayload<T>(rows: T[]): T[] {
    const parsed: unknown = JSON.parse(
      JSON.stringify(rows, (_key: string, value: unknown): unknown =>
        typeof value === 'string'
          ? value.slice(0, this.MAX_CONTEXT_FIELD_LENGTH)
          : value,
      ),
    );
    return Array.isArray(parsed) ? (parsed as T[]) : [];
  }

  private toPublicAiException(
    error: unknown,
    userId: string,
    operation: string,
  ): ServiceUnavailableException | BadRequestException {
    const technical = asRecord(error);
    const response = asRecord(technical.response);
    const providerError = asRecord(technical.error);
    const status = Number(
      technical.status || technical.statusCode || response.status || 0,
    );
    const code = safeString(technical.code || providerError.code);
    const message = safeString(technical.message);
    this.logger.error(
      `AI provider error operation=${operation} user=${userId} status=${status} code=${code}: ${message}`,
      safeString(technical.stack),
    );
    if (status === 429 || /rate.?limit|quota/i.test(`${code} ${message}`)) {
      return new ServiceUnavailableException(
        'تعداد درخواست‌ها بیش از حد مجاز است. لطفاً کمی بعد دوباره تلاش کنید.',
      );
    }
    if (/insufficient|balance|credit/i.test(`${code} ${message}`)) {
      return new BadRequestException('اعتبار هوش مصنوعی کافی نیست.');
    }
    return new ServiceUnavailableException(
      'سرویس هوش مصنوعی موقتاً در دسترس نیست. لطفاً دوباره تلاش کنید.',
    );
  }
}
