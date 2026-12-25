import {
  Injectable,
  BadRequestException,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { DataSource, Repository } from 'typeorm';
import {
  WalletTransaction,
  TransactionType,
} from './entities/wallet-transaction.entity';
import {
  SmsTransaction,
  SmsTransactionType,
} from './entities/sms-transaction.entity';
import {
  AiCreditTransaction,
  AiCreditTransactionType,
} from './entities/ai-credit-transaction.entity';
import { UsersService } from '../users/users.service';
import { Plan } from '../plans/entities/plan.entity';
import {
  User,
  PaymentStatus,
  BillingCycle,
} from '../users/entities/user.entity';
import { getPlanDurationDays } from '../common/utils/plan-duration.util';
import {
  calcRemainingPlanCredit,
  calcUpgradePayable,
  getPlanListPrice,
  getRemainingPlanDays,
  isHigherPlan,
  isLowerPlan,
} from '../common/utils/plan-pricing.util';
import { assertPositiveToman, toTomanInt } from '../common/utils/money.util';

@Injectable()
export class WalletService {
  private readonly SMS_PRICE_PER_UNIT = 100; // هر پیامک ۱۰۰ ریال
  private readonly MIN_AI_CREDIT_PURCHASE = 10_000;
  private readonly AI_MARKUP = 1.1;

  constructor(
    @InjectRepository(WalletTransaction)
    private walletTransactionRepo: Repository<WalletTransaction>,
    @InjectRepository(SmsTransaction)
    private smsTransactionRepo: Repository<SmsTransaction>,
    @InjectRepository(AiCreditTransaction)
    private aiCreditTransactionRepo: Repository<AiCreditTransaction>,
    @InjectRepository(Plan)
    private planRepo: Repository<Plan>,
    private usersService: UsersService,
    private readonly dataSource: DataSource,
  ) {}

  // ========== کیف پول ==========

  async getWalletBalance(userId: string): Promise<number> {
    const user = await this.usersService.findById(userId);
    return user.walletBalance;
  }

  async chargeWallet(
    userId: string,
    amount: number,
    description?: string,
    bank?: string,
  ) {
    let toman: number;

    try {
      toman = assertPositiveToman(amount);
    } catch (error: any) {
      throw new BadRequestException(error.message);
    }

    return this.dataSource.transaction(async (manager) => {
      const user = await manager
        .getRepository(User)
        .createQueryBuilder('u')
        .setLock('pessimistic_write')
        .where('u.id = :userId', { userId })
        .getOne();

      if (!user) {
        throw new NotFoundException('کاربر یافت نشد');
      }

      const currentBalance = toTomanInt(user.walletBalance);
      const nextBalance = currentBalance + toman;

      await manager.getRepository(User).update(userId, {
        walletBalance: nextBalance,
      });

      const transaction = manager.getRepository(WalletTransaction).create({
        userId,
        amount: toman,
        type: TransactionType.CHARGE,
        description: description || 'شارژ کیف پول توسط ادمین',
        balanceAfter: nextBalance,
        bank: bank || 'مدیریت',
      });

      await manager.getRepository(WalletTransaction).save(transaction);

      return { balance: nextBalance, transaction };
    });
  }

  async withdrawWallet(
    userId: string,
    amount: number,
    description?: string,
    bank?: string,
  ) {
    let toman: number;

    try {
      toman = assertPositiveToman(amount);
    } catch (error: any) {
      throw new BadRequestException(error.message);
    }

    return this.dataSource.transaction(async (manager) => {
      const user = await manager
        .getRepository(User)
        .createQueryBuilder('u')
        .setLock('pessimistic_write')
        .where('u.id = :userId', { userId })
        .getOne();

      if (!user) {
        throw new NotFoundException('کاربر یافت نشد');
      }

      const currentBalance = toTomanInt(user.walletBalance);

      if (currentBalance < toman) {
        throw new BadRequestException(
          'مبلغ برداشت نمی‌تواند بیشتر از موجودی کیف پول باشد',
        );
      }

      const nextBalance = currentBalance - toman;

      await manager.getRepository(User).update(userId, {
        walletBalance: nextBalance,
      });

      const transaction = manager.getRepository(WalletTransaction).create({
        userId,
        amount: -toman,
        type: TransactionType.WITHDRAW,
        description: description || 'برداشت از کیف پول',
        balanceAfter: nextBalance,
        ...(bank ? { bank } : {}),
      });

      await manager.getRepository(WalletTransaction).save(transaction);

      return { balance: nextBalance, transaction };
    });
  }

  async purchasePlan(
    userId: string,
    planId: number,
    billingCycle: string = 'monthly',
  ) {
    const targetPlanId = Number(planId);
    if (!Number.isFinite(targetPlanId) || targetPlanId <= 0) {
      throw new BadRequestException('شناسه پلن معتبر نیست');
    }

    const plan = await this.planRepo.findOne({ where: { id: targetPlanId } });
    if (!plan) throw new NotFoundException('پلن یافت نشد');

    const isDemoPlan =
      plan.slug === 'demo-10-days' || Number(plan.monthlyPrice) === 0;

    // پلن رایگان فقط ماهانه/۱۰روزه — سالانه ندارد
    const effectiveCycle = isDemoPlan ? 'monthly' : billingCycle;
    const durationDays = isDemoPlan
      ? plan.durationDays || 10
      : getPlanDurationDays(plan.durationDays, effectiveCycle);

    const listPrice = isDemoPlan ? 0 : getPlanListPrice(plan, effectiveCycle);

    if (!Number.isFinite(listPrice) || listPrice < 0) {
      throw new BadRequestException('قیمت پلن معتبر نیست');
    }
    if (!isDemoPlan && listPrice <= 0) {
      throw new BadRequestException('قیمت پلن معتبر نیست');
    }

    const user = await this.usersService.findById(userId);
    const now = new Date();
    const currentPlanId = Number(user.planId);
    const hasActivePlan =
      !!user.planEndDate &&
      new Date(user.planEndDate) > now &&
      user.paymentStatus === PaymentStatus.PAID;

    const currentPlan =
      hasActivePlan && user.plan
        ? user.plan
        : hasActivePlan
          ? await this.planRepo.findOne({ where: { id: currentPlanId } })
          : null;

    // پلن پایین‌تر وقتی پلن بالاتر فعال است قابل خرید نیست
    if (
      hasActivePlan &&
      currentPlan &&
      isLowerPlan(Number(plan.sortOrder), Number(currentPlan.sortOrder))
    ) {
      throw new BadRequestException(
        `با پلن فعال «${currentPlan.name}» امکان خرید پلن پایین‌تر وجود ندارد`,
      );
    }

    if (isDemoPlan) {
      if (user.hasUsedDemoPlan) {
        throw new BadRequestException(
          'پلن پایه رایگان فقط یک‌بار و به مدت ۱۰ روز قابل فعال‌سازی است',
        );
      }
      if (
        hasActivePlan &&
        currentPlan &&
        currentPlan.slug !== 'demo-10-days' &&
        Number(currentPlan.monthlyPrice) > 0
      ) {
        throw new BadRequestException(
          'با پلن فعال فعلی امکان فعال‌سازی پلن پایه وجود ندارد',
        );
      }
      const planStartDate = now;
      const planEndDate = new Date(now);
      planEndDate.setDate(planEndDate.getDate() + durationDays);

      await this.usersService.update(userId, {
        planId: plan.id,
        paymentStatus: PaymentStatus.PAID,
        planStartDate,
        planEndDate,
        planPrice: 0,
        billingCycle: BillingCycle.MONTHLY,
        hasUsedDemoPlan: true,
        siteChangeCount: 0,
      });

      const transaction = this.walletTransactionRepo.create({
        userId,
        user,
        amount: 0,
        type: TransactionType.PURCHASE,
        description: `فعال‌سازی پلن پایه (${durationDays} روز رایگان)`,
        balanceAfter: Number(user.walletBalance),
      });
      await this.walletTransactionRepo.save(transaction);

      return {
        balance: Number(user.walletBalance),
        transaction,
        pricing: {
          listPrice: 0,
          remainingCredit: 0,
          payable: 0,
          remainingDays: 0,
        },
        plan: {
          id: plan.id,
          name: plan.name,
          slug: plan.slug,
          planStartDate,
          planEndDate,
          durationDays,
        },
      };
    }

    // تمدید = همان پلن → قیمت کامل، بدون کسر اعتبار
    // ارتقا = پلن بالاتر → ارزش باقی‌مانده فعلی کسر می‌شود؛ دوره جدید از صفر (کامل)
    const isRenewal = hasActivePlan && currentPlanId === plan.id;
    const isUpgrade =
      hasActivePlan &&
      !!currentPlan &&
      !isRenewal &&
      isHigherPlan(Number(plan.sortOrder), Number(currentPlan.sortOrder));

    const remainingDays = isUpgrade
      ? getRemainingPlanDays(user.planEndDate, now)
      : 0;

    const remainingCredit =
      isUpgrade && currentPlan
        ? calcRemainingPlanCredit({
            currentPlan,
            billingCycle: user.billingCycle || 'monthly',
            planEndDate: user.planEndDate,
            now,
          })
        : 0;

    // تمدید و خرید اولیه: قیمت لیست کامل — فقط ارتقا اعتبار می‌گیرد
    const payable = isUpgrade
      ? calcUpgradePayable(listPrice, remainingCredit)
      : listPrice;

    if (Number(user.walletBalance) < payable) {
      throw new BadRequestException('موجودی کیف پول کافی نیست');
    }

    const newBalance = Number(user.walletBalance) - payable;
    let planStartDate: Date;
    let planEndDate: Date;
    let description: string;

    if (isRenewal) {
      // تمدید: فقط روزهای دوره جدید به انتهای فعلی اضافه می‌شود؛ قیمت بدون تخفیف زمانی
      planStartDate = new Date(user.planStartDate || now);
      planEndDate = new Date(user.planEndDate!);
      planEndDate.setDate(planEndDate.getDate() + durationDays);
      description = `تمدید پلن ${plan.name} (+${durationDays} روز)`;
    } else {
      // خرید جدید یا ارتقا: جایگزین پلن قبلی با دوره کامل جدید (نه ادامهٔ زمان باقی‌مانده)
      planStartDate = now;
      planEndDate = new Date(now);
      planEndDate.setDate(planEndDate.getDate() + durationDays);
      if (isUpgrade) {
        description =
          remainingCredit > 0
            ? `ارتقای پلن به ${plan.name} (${durationDays} روز کامل) — کسر ${remainingCredit.toLocaleString('fa-IR')} ریال ارزش باقی‌مانده پلن قبلی`
            : `ارتقای پلن به ${plan.name} (${durationDays} روز کامل)`;
      } else {
        description = `خرید پلن ${plan.name} (${durationDays} روز)`;
      }
    }

    await this.usersService.update(userId, {
      walletBalance: newBalance,
      planId: plan.id,
      paymentStatus: PaymentStatus.PAID,
      siteChangeCount: isRenewal ? user.siteChangeCount : 0,
      planStartDate,
      planEndDate,
      // ارزش دوره جدید = قیمت لیست (برای محاسبه اعتبار ارتقای بعدی)
      planPrice: listPrice,
      billingCycle:
        effectiveCycle === 'yearly'
          ? BillingCycle.YEARLY
          : BillingCycle.MONTHLY,
    });

    const transaction = this.walletTransactionRepo.create({
      userId,
      user,
      amount: -payable,
      type: TransactionType.PURCHASE,
      description,
      balanceAfter: newBalance,
    });
    await this.walletTransactionRepo.save(transaction);

    return {
      balance: newBalance,
      transaction,
      pricing: {
        listPrice,
        remainingCredit,
        payable,
        remainingDays,
      },
      plan: {
        id: plan.id,
        name: plan.name,
        slug: plan.slug,
        planStartDate,
        planEndDate,
        durationDays,
      },
    };
  }

  async checkAndExpirePlans(): Promise<number> {
    const now = new Date();
    const result = await this.planRepo.manager.query(
      `
      UPDATE "users"
      SET "paymentStatus" = 'expired'
      WHERE "paymentStatus" = 'paid'
        AND "planEndDate" IS NOT NULL
        AND "planEndDate" < $1
    `,
      [now],
    );
    return result[1] ?? 0;
  }

  async getWalletTransactions(userId: string, page = 1, limit = 20) {
    const [data, total] = await this.walletTransactionRepo.findAndCount({
      where: { userId },
      order: { createdAt: 'DESC' },
      skip: (page - 1) * limit,
      take: limit,
    });
    return {
      data,
      meta: { page, limit, total, totalPages: Math.ceil(total / limit) },
    };
  }

  // ========== اعتبار هوش مصنوعی ==========

  async getAiCreditBalance(userId: string): Promise<{ balance: number }> {
    const user = await this.usersService.findById(userId);
    return { balance: toTomanInt(user.aiCreditBalance) };
  }

  /** Public AI price is the provider cost plus the configured platform markup. */
  applyAiMarkup(providerUsd: number): number {
    if (!Number.isFinite(providerUsd) || providerUsd < 0) {
      throw new BadRequestException('هزینه هوش مصنوعی نامعتبر است');
    }
    return Math.round(providerUsd * this.AI_MARKUP * 100_000_000) / 100_000_000;
  }

  /**
   * انتقال ریال از کیف پول اصلی به اعتبار AI (کاربر یا ادمین).
   * اتمیک با قفل ردیف کاربر — بدون float و بدون موجودی منفی.
   */
  async chargeAiCredit(userId: string, amount: number, description?: string) {
    let toman: number;
    try {
      toman = assertPositiveToman(amount, this.MIN_AI_CREDIT_PURCHASE);
    } catch (error: any) {
      throw new BadRequestException(error.message);
    }

    return this.dataSource.transaction(async (manager) => {
      const user = await manager
        .getRepository(User)
        .createQueryBuilder('u')
        .setLock('pessimistic_write')
        .where('u.id = :userId', { userId })
        .getOne();

      if (!user) throw new NotFoundException('کاربر یافت نشد');

      const wallet = toTomanInt(user.walletBalance);
      const aiCredit = toTomanInt(user.aiCreditBalance);
      if (wallet < toman) {
        throw new BadRequestException('موجودی کیف پول کافی نیست');
      }

      const nextWallet = wallet - toman;
      const nextAi = aiCredit + toman;

      await manager.getRepository(User).update(userId, {
        walletBalance: nextWallet,
        aiCreditBalance: nextAi,
      });

      const walletTx = manager.getRepository(WalletTransaction).create({
        userId,
        amount: -toman,
        type: TransactionType.PURCHASE,
        description: description || 'شارژ کیف پول هوش مصنوعی',
        balanceAfter: nextWallet,
      });
      await manager.getRepository(WalletTransaction).save(walletTx);

      const aiTx = manager.getRepository(AiCreditTransaction).create({
        userId,
        type: AiCreditTransactionType.CHARGE,
        amount: toman,
        balanceAfter: nextAi,
        usdAmount: 0,
        usdRate: 0,
        description: description || 'شارژ اعتبار هوش مصنوعی از کیف پول',
        referenceId: walletTx.id,
      });
      await manager.getRepository(AiCreditTransaction).save(aiTx);

      return {
        walletBalance: nextWallet,
        aiCreditBalance: nextAi,
        walletTransaction: walletTx,
        aiCreditTransaction: aiTx,
      };
    });
  }

  /** بررسی سریع موجودی AI قبل از فراخوانی مدل. */
  async assertAiCreditAtLeast(userId: string, requiredToman: number) {
    const required = toTomanInt(requiredToman);
    const user = await this.usersService.findById(userId);
    const balance = toTomanInt(user.aiCreditBalance);
    if (balance < required) {
      throw new BadRequestException(
        `اعتبار هوش مصنوعی کافی نیست. نیاز: ${required.toLocaleString('fa-IR')} ریال، موجودی: ${balance.toLocaleString('fa-IR')} ریال`,
      );
    }
    return balance;
  }

  /**
   * رزرو سقف هزینه قبل از فراخوانی مدل — از مصرف رایگان و race جلوگیری می‌کند.
   */
  async reserveAiCredit(params: {
    userId: string;
    amountToman: number;
    usdAmount?: number;
    usdRate?: number;
    model?: string;
    description?: string;
  }) {
    const amount = toTomanInt(params.amountToman);
    if (amount <= 0) {
      throw new BadRequestException('مبلغ رزرو نامعتبر است');
    }

    return this.dataSource.transaction(async (manager) => {
      const user = await manager
        .getRepository(User)
        .createQueryBuilder('u')
        .setLock('pessimistic_write')
        .where('u.id = :userId', { userId: params.userId })
        .getOne();

      if (!user) throw new NotFoundException('کاربر یافت نشد');

      const balance = toTomanInt(user.aiCreditBalance);
      if (balance < amount) {
        throw new BadRequestException(
          `اعتبار هوش مصنوعی کافی نیست. نیاز (سقف برآورد): ${amount.toLocaleString('fa-IR')} ریال، موجودی: ${balance.toLocaleString('fa-IR')} ریال`,
        );
      }

      const nextBalance = balance - amount;
      await manager.getRepository(User).update(params.userId, {
        aiCreditBalance: nextBalance,
      });

      const aiTx = manager.getRepository(AiCreditTransaction).create({
        userId: params.userId,
        type: AiCreditTransactionType.USAGE,
        amount: -amount,
        balanceAfter: nextBalance,
        usdAmount: params.usdAmount ?? 0,
        usdRate: params.usdRate ?? 0,
        model: params.model,
        description: params.description || 'رزرو اعتبار هوش مصنوعی',
      });
      await manager.getRepository(AiCreditTransaction).save(aiTx);

      return {
        aiCreditBalance: nextBalance,
        reservedToman: amount,
        reservationTxId: aiTx.id,
        transaction: aiTx,
      };
    });
  }

  /**
   * آزادسازی کامل رزرو وقتی فراخوانی مدل شکست بخورد.
   */
  async releaseAiCreditReservation(params: {
    userId: string;
    reservedToman: number;
    reservationTxId: string;
    description?: string;
  }) {
    const reserved = toTomanInt(params.reservedToman);
    if (reserved <= 0) {
      return { aiCreditBalance: 0, refundedToman: 0, transaction: null };
    }

    return this.dataSource.transaction(async (manager) => {
      const user = await manager
        .getRepository(User)
        .createQueryBuilder('u')
        .setLock('pessimistic_write')
        .where('u.id = :userId', { userId: params.userId })
        .getOne();

      if (!user) throw new NotFoundException('کاربر یافت نشد');

      const balance = toTomanInt(user.aiCreditBalance);
      const nextBalance = balance + reserved;
      await manager.getRepository(User).update(params.userId, {
        aiCreditBalance: nextBalance,
      });

      const aiTx = manager.getRepository(AiCreditTransaction).create({
        userId: params.userId,
        type: AiCreditTransactionType.REFUND,
        amount: reserved,
        balanceAfter: nextBalance,
        usdAmount: 0,
        usdRate: 0,
        referenceId: params.reservationTxId,
        description: params.description || 'بازگشت رزرو اعتبار AI (خطای سرویس)',
      });
      await manager.getRepository(AiCreditTransaction).save(aiTx);

      return {
        aiCreditBalance: nextBalance,
        refundedToman: reserved,
        transaction: aiTx,
      };
    });
  }

  /**
   * تسویه رزرو با هزینه واقعی:
   * - اگر واقعی < رزرو → مابه‌التفاوت برمی‌گردد
   * - اگر واقعی > رزرو → مابه‌التفاوت از موجودی کسر می‌شود (تا سقف موجودی)
   * موجودی هرگز منفی نمی‌شود.
   */
  async settleAiCreditReservation(params: {
    userId: string;
    reservedToman: number;
    actualToman: number;
    reservationTxId: string;
    usdAmount: number;
    usdRate: number;
    promptTokens: number;
    completionTokens: number;
    model?: string;
    referenceId?: string;
    description?: string;
  }) {
    const reserved = toTomanInt(params.reservedToman);
    const actualRequested = toTomanInt(params.actualToman);
    if (reserved <= 0) {
      throw new BadRequestException('رزرو نامعتبر است');
    }
    if (actualRequested <= 0) {
      const r = await this.releaseAiCreditReservation({
        userId: params.userId,
        reservedToman: reserved,
        reservationTxId: params.reservationTxId,
        description: 'بازگشت رزرو — هزینه صفر',
      });
      return {
        aiCreditBalance: r.aiCreditBalance,
        chargedToman: 0,
        refundedToman: r.refundedToman,
        transaction: r.transaction,
        reservationTxId: params.reservationTxId,
        undercharged: false,
      };
    }

    return this.dataSource.transaction(async (manager) => {
      const user = await manager
        .getRepository(User)
        .createQueryBuilder('u')
        .setLock('pessimistic_write')
        .where('u.id = :userId', { userId: params.userId })
        .getOne();

      if (!user) throw new NotFoundException('کاربر یافت نشد');

      const balance = toTomanInt(user.aiCreditBalance);
      // سقف قابل‌کسر برای این پیام = رزرو قبلی + موجودی فعلی
      const maxChargeable = reserved + balance;
      const chargedToman = Math.min(actualRequested, maxChargeable);
      const undercharged = chargedToman < actualRequested;
      const delta = chargedToman - reserved; // مثبت=کسر بیشتر، منفی=بازگشت

      const nextBalance = balance - delta;
      if (nextBalance < 0) {
        throw new BadRequestException('خطای داخلی محاسبه اعتبار AI');
      }

      await manager.getRepository(User).update(params.userId, {
        aiCreditBalance: nextBalance,
      });

      await manager.getRepository(AiCreditTransaction).update(
        { id: params.reservationTxId },
        {
          usdAmount: params.usdAmount,
          usdRate: params.usdRate,
          promptTokens: params.promptTokens,
          completionTokens: params.completionTokens,
          model: params.model,
          referenceId: params.referenceId,
          description:
            params.description ||
            `مصرف اعتبار هوش مصنوعی (رزرو ${reserved} → نهایی ${chargedToman})`,
        },
      );

      let adjustTx: AiCreditTransaction | null = null;
      if (delta > 0) {
        adjustTx = manager.getRepository(AiCreditTransaction).create({
          userId: params.userId,
          type: AiCreditTransactionType.USAGE,
          amount: -delta,
          balanceAfter: nextBalance,
          usdAmount: params.usdAmount,
          usdRate: params.usdRate,
          promptTokens: params.promptTokens,
          completionTokens: params.completionTokens,
          model: params.model,
          referenceId: params.reservationTxId,
          description: `مابه‌التفاوت مصرف AI (+${delta} ریال)`,
        });
        await manager.getRepository(AiCreditTransaction).save(adjustTx);
      } else if (delta < 0) {
        const refund = -delta;
        adjustTx = manager.getRepository(AiCreditTransaction).create({
          userId: params.userId,
          type: AiCreditTransactionType.REFUND,
          amount: refund,
          balanceAfter: nextBalance,
          usdAmount: params.usdAmount,
          usdRate: params.usdRate,
          promptTokens: params.promptTokens,
          completionTokens: params.completionTokens,
          model: params.model,
          referenceId: params.reservationTxId,
          description: `بازگشت مابه‌التفاوت رزرو AI (${refund} ریال)`,
        });
        await manager.getRepository(AiCreditTransaction).save(adjustTx);
      }

      return {
        aiCreditBalance: nextBalance,
        chargedToman,
        refundedToman: delta < 0 ? -delta : 0,
        transaction: adjustTx,
        reservationTxId: params.reservationTxId,
        undercharged,
      };
    });
  }

  async attachAiUsageReference(transactionId: string, referenceId: string) {
    await this.aiCreditTransactionRepo.update(
      { id: transactionId },
      { referenceId },
    );
  }

  // ========== SMS ==========

  async getSmsBalance(userId: string): Promise<number> {
    const user = await this.usersService.findById(userId);
    return user.smsBalance;
  }

  /**
   * خرید پیامک با کسر از کیف پول
   * @param amount مبلغ به ریال
   */
  async chargeSms(userId: string, amount: number, description?: string) {
    if (amount <= 0) throw new BadRequestException('مبلغ باید مثبت باشد');

    const smsCount = Math.floor(amount / this.SMS_PRICE_PER_UNIT);
    if (smsCount <= 0) {
      throw new BadRequestException(
        `حداقل مبلغ برای خرید پیامک ${this.SMS_PRICE_PER_UNIT} ریال است`,
      );
    }

    const user = await this.usersService.findById(userId);
    if (Number(user.walletBalance) < amount) {
      throw new BadRequestException('موجودی کیف پول کافی نیست');
    }

    // برداشت از کیف پول
    user.walletBalance = Number(user.walletBalance) - amount;
    // افزایش اعتبار SMS
    user.smsBalance = Number(user.smsBalance) + smsCount;
    await this.usersService.update(userId, {
      walletBalance: user.walletBalance,
      smsBalance: user.smsBalance,
    });

    // ثبت تراکنش کیف پول
    const walletTx = this.walletTransactionRepo.create({
      userId,
      user,
      amount: -amount,
      type: TransactionType.PURCHASE,
      description: description || `خرید ${smsCount} پیامک`,
      balanceAfter: user.walletBalance,
    });
    await this.walletTransactionRepo.save(walletTx);

    // ثبت تراکنش SMS
    const smsTx = this.smsTransactionRepo.create({
      userId,
      user,
      amount: smsCount,
      type: SmsTransactionType.CHARGE,
      description: description || `خرید ${smsCount} پیامک`,
      balanceAfter: user.smsBalance,
    });
    await this.smsTransactionRepo.save(smsTx);

    return {
      walletBalance: user.walletBalance,
      smsBalance: user.smsBalance,
      smsCount,
      walletTransaction: walletTx,
      smsTransaction: smsTx,
    };
  }

  async useSms(userId: string, amount: number, description?: string) {
    if (amount <= 0)
      throw new BadRequestException('تعداد پیامک باید مثبت باشد');
    const user = await this.usersService.findById(userId);
    if (Number(user.smsBalance) < amount) {
      throw new BadRequestException('اعتبار پیامک کافی نیست');
    }
    user.smsBalance = Number(user.smsBalance) - amount;
    await this.usersService.update(userId, { smsBalance: user.smsBalance });

    const transaction = this.smsTransactionRepo.create({
      userId,
      user,
      amount: -amount,
      type: SmsTransactionType.USAGE,
      description: description || 'مصرف پیامک',
      balanceAfter: user.smsBalance,
    });
    await this.smsTransactionRepo.save(transaction);
    return { balance: user.smsBalance, transaction };
  }

  async getSmsTransactions(userId: string, page = 1, limit = 20) {
    const [data, total] = await this.smsTransactionRepo.findAndCount({
      where: { userId },
      order: { createdAt: 'DESC' },
      skip: (page - 1) * limit,
      take: limit,
    });
    return {
      data,
      meta: { page, limit, total, totalPages: Math.ceil(total / limit) },
    };
  }
}
