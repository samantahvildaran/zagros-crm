import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { DashboardSetting } from './entities/dashboard-setting.entity';

export const DEFAULT_QUICK_ACTIONS = [
  { key: 'customer', title: 'مشتری جدید', icon: 'user-plus' },
  { key: 'lead', title: 'سرنخ جدید', icon: 'target' },
  { key: 'call', title: 'ثبت تماس', icon: 'phone-call' },
  { key: 'follow-up', title: 'ثبت پیگیری', icon: 'calendar-plus' },
];
export const DEFAULT_SETTLEMENT_METHODS = [
  { value: 'cash', label: 'نقدی' },
  { value: 'check', label: 'چکی' },
  { value: 'credit', label: 'اعتباری' },
];

const ACTION_KEYS = new Set(DEFAULT_QUICK_ACTIONS.map((item) => item.key));
const ICON_KEYS = new Set([
  'user-plus',
  'users',
  'target',
  'phone-call',
  'calendar-plus',
  'clipboard-check',
  'briefcase',
  'message-square',
  'mail',
  'star',
  'zap',
  'circle-plus',
]);

@Injectable()
export class DashboardSettingsService {
  constructor(
    @InjectRepository(DashboardSetting)
    private readonly repository: Repository<DashboardSetting>,
  ) {}

  private normalizedSettlementMethods(value: unknown) {
    const raw = Array.isArray(value) ? value : [];
    const methods = raw
      .map((item) => {
        if (typeof item === 'string') {
          const value = item.trim();
          const labels: Record<string, string> = { cash: 'نقدی', check: 'چکی', credit: 'اعتباری' };
          return { value, label: labels[value] || value };
        }
        const row = item as Record<string, unknown>;
        return { value: String(row?.value || '').trim(), label: String(row?.label || '').replace(/\s+/g, ' ').trim() };
      })
      .filter((item) => /^[a-z][a-z0-9_-]{1,29}$/.test(item.value) && item.label.length >= 2);
    return methods.length ? methods : DEFAULT_SETTLEMENT_METHODS;
  }

  async get() {
    const row = await this.repository.findOne({
      where: { singletonKey: 'default' },
    });
    return {
      quickActions: row?.quickActions?.length
        ? row.quickActions
        : DEFAULT_QUICK_ACTIONS,
      quoteApprovalMode: row?.quoteApprovalMode || 'pending_accounting',
      settlementMethods: this.normalizedSettlementMethods(row?.settlementMethods),
      customerPortalOtpTestMode: Boolean(row?.customerPortalOtpTestMode),
    };
  }

  async update(body: unknown) {
    const existing = await this.repository.findOne({ where: { singletonKey: 'default' } });
    const actions = (body as { quickActions?: unknown })?.quickActions;
    const quoteApprovalMode = (body as { quoteApprovalMode?: unknown })?.quoteApprovalMode;
    const rawMethods = (body as { settlementMethods?: unknown })?.settlementMethods;
    const customerPortalOtpTestMode = (body as { customerPortalOtpTestMode?: unknown })?.customerPortalOtpTestMode;
    const settlementMethods = this.normalizedSettlementMethods(rawMethods === undefined ? existing?.settlementMethods : rawMethods);
    if (!settlementMethods.length || settlementMethods.some((m: any) => !/^[a-z][a-z0-9_-]{1,29}$/.test(String(m?.value || '')) || String(m?.label || '').trim().length < 2)) throw new BadRequestException('روش‌های تسویه معتبر نیستند');
    if (quoteApprovalMode !== undefined && !['pending_accounting', 'financial_approved'].includes(String(quoteApprovalMode))) {
      throw new BadRequestException('حالت تأیید فاکتور معتبر نیست');
    }
    const effectiveActions = actions === undefined ? (existing?.quickActions || DEFAULT_QUICK_ACTIONS) : actions;
    if (!Array.isArray(effectiveActions) || effectiveActions.length !== DEFAULT_QUICK_ACTIONS.length) throw new BadRequestException('فهرست میانبرها معتبر نیست');
    const normalized = effectiveActions.map((raw) => {
      const item = raw as Record<string, unknown>;
      const key = String(item?.key || '');
      const title = String(item?.title || '')
        .replace(/\s+/g, ' ')
        .trim();
      const icon = String(item?.icon || '');
      if (
        !ACTION_KEYS.has(key) ||
        !ICON_KEYS.has(icon) ||
        title.length < 2 ||
        title.length > 40
      ) {
        throw new BadRequestException('نام یا آیکن یکی از میانبرها معتبر نیست');
      }
      return { key, title, icon };
    });
    if (new Set(normalized.map((item) => item.key)).size !== ACTION_KEYS.size) {
      throw new BadRequestException('هر میانبر باید دقیقاً یک‌بار ارسال شود');
    }
    let row = existing;
    if (!row)
      row = this.repository.create({
        singletonKey: 'default',
        quickActions: normalized,
        quoteApprovalMode: (quoteApprovalMode as any) || 'pending_accounting',
        settlementMethods,
        customerPortalOtpTestMode: Boolean(customerPortalOtpTestMode),
      });
    else { row.quickActions = normalized; if (quoteApprovalMode !== undefined) row.quoteApprovalMode = quoteApprovalMode as any; row.settlementMethods = settlementMethods as any; if (customerPortalOtpTestMode !== undefined) row.customerPortalOtpTestMode = Boolean(customerPortalOtpTestMode); }
    await this.repository.save(row);
    return { quickActions: normalized, quoteApprovalMode: row.quoteApprovalMode || 'pending_accounting', settlementMethods: this.normalizedSettlementMethods(row.settlementMethods), customerPortalOtpTestMode: Boolean(row.customerPortalOtpTestMode) };
  }
}
