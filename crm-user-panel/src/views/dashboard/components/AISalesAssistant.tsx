import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import ImageWithBasePath from "../../../components/image-with-base-path";
import Modal from "../../../components/modal/Modal";
import { apiPost, apiRequest } from "../../../core/api/apiClient";
import { prepareAiAction } from "../../../core/api/aiActionPreparation";
import { all_routes } from "../../../routes/all_routes";
import { documentPagePath } from "../../../utils/salesDocumentDetails";
import { useAiStatus } from "../../../hooks/useAiStatus";

type AiSuggestedAction = {
  type: 'CREATE_TASK' | 'CREATE_LEAD' | 'CREATE_FOLLOW_UP' | 'VIEW_FOLLOW_UP' | 'NONE';
  label?: string;
  payload?: { title?: string; description?: string; notes?: string; customerId?: string; productId?: number; leadId?: string; note?: string; followUpId?: string };
  requiresApproval?: boolean;
};
type Suggestion = {
  id?: string;
  domain?: 'sales' | 'finance' | 'production';
  evidence?: string[]; // legacy responses only; never display database internals
  evidenceText?: string;
  contextDetails?: string[];
  quoteLinks?: Array<{ id: number; customerId: string | null; customerName: string; totalRial: number; date: string; status: string }>;
  action?: AiSuggestedAction;
  title: string;
  description: string;
  rawSuggestion?: string;
  customers?: Array<{ id: string; name: string; phone: string; lastPurchaseDate: string | null; totalPurchases: number | null; lastPurchaseAmount: number | null }>;
  stats?: {
    totalCustomers?: number;
    conversionRate?: number;
    smsCost?: number;
    adsCost?: number;
  };
};

type ProvinceReportSnapshot = {
  province: string;
  period: string;
  revenueBasis: string;
  finalizedRevenueRial: number;
  monthlyTargetRial: number | null;
  targetGapRial: number | null;
  targetAchievementPercent: number | null;
  salesSharePercent: number;
  activeCustomerCount: number;
  inactiveCustomerCount: number;
  lastFinalizedShipmentAt: string | null;
  lastRecordedFollowUpAt: string | null;
  quoteCount: number;
  convertedQuoteCount: number;
  unresolvedQuoteCount: number;
  rejectedQuoteCount: number;
  verifiedOpenQuoteSampleCount: number;
  verifiedOpenQuoteSampleValueRial: number;
  openQuoteSampleLimit: number;
  listedOpportunityCount: number;
  opportunityListLimit: number;
  estimatedOpportunityValueRial: number | null;
  estimatedOpportunitySampleCount: number;
  topProducts: Array<{ design: string; size: string; quantity: number; unit: string; revenueRial: number }>;
};

type DailySuggestionResponse = {
  suggestions: Suggestion[];
  usdRate?: number;
  generatedAt?: string;
  basis?: string;
  limitations?: string[];
  reportSnapshot?: ProvinceReportSnapshot;
  executiveSummary?: string;
};

const numberFa = (value: number | null | undefined) => Number(value || 0).toLocaleString("fa-IR", { maximumFractionDigits: 1 });
const rialFa = (value: number | null | undefined) => value == null ? 'ثبت نشده' : `${Math.round(value).toLocaleString('fa-IR')} ریال`;
const dateFa = (value: string | null | undefined) => {
  if (!value) return '—';
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? '—' : new Intl.DateTimeFormat('fa-IR', { dateStyle: 'medium' }).format(date);
};
/** Provider/data-store identifiers must never reach the sales-facing text layer. */
const localizeBusinessText = (value: string) => value
  .replace(/\b(?:square[_\s-]?meters?|square[_\s-]?metres?|sqm|m2)\b/gi, 'مترمربع')
  .replace(/\b(?:meters?|metres?)\b/gi, 'متر')
  .replace(/\b(?:cartons?)\b/gi, 'کارتن')
  .replace(/\b(?:pallets?)\b/gi, 'پالت')
  .replace(/\b(?:kilograms?|kgs?)\b/gi, 'کیلوگرم')
  .replace(/\b(?:tons?|tonnes?)\b/gi, 'تن')
  .replace(/\b(?:liters?|litres?)\b/gi, 'لیتر')
  .replace(/\b(?:pieces?|pcs)\b/gi, 'عدد')
  .replace(/\b\d{4,}(?=\s*(?:مترمربع|متر|کارتن|پالت|کیلوگرم|تن|لیتر|عدد)(?=[\s،.:؛]|$))/g,
    (number) => Number(number).toLocaleString('fa-IR'));

const safeBusinessText = (value: string | undefined) => {
  const text = localizeBusinessText((value || '').trim());
  return /(?:sales_[a-z_]+|catalog_[a-z_]+|customers|leads)\.[A-Za-z_]+|\b[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f-]{23,}\b/i.test(text) ? '' : text;
};
const quoteReadyForLoading = (status: string) => ['financial_approved', 'manager_approved', 'customer_approved'].includes(status);

/** Keep the original assistant composition: title, side robot, 3 suggestions, 3 actions. */
const AISalesAssistant = ({ detailed = false, provinceName }: { detailed?: boolean; provinceName?: string }) => {
  const { hash } = useLocation();
  const navigate = useNavigate();
  const { enabled, loading: statusLoading } = useAiStatus();
  const [retryCount, setRetryCount] = useState(0);
  const [refreshing, setRefreshing] = useState(false);
  const [confirmRefreshOpen, setConfirmRefreshOpen] = useState(false);
  const [noticeMessage, setNoticeMessage] = useState('');
  const [preparingId, setPreparingId] = useState<string | null>(null);
  const [refreshError, setRefreshError] = useState("");
    const [generatedAt, setGeneratedAt] = useState("");
  const [limitations, setLimitations] = useState<string[]>([]);
  const [result, setResult] = useState<{ scope?: string; retry: number; suggestions: Suggestion[]; reportSnapshot?: ProvinceReportSnapshot; executiveSummary?: string; error: string } | null>(null);
  const isLive = Boolean(provinceName) || enabled;
  const currentResult = result?.scope === provinceName ? result : null;
  const suggestions: Suggestion[] = isLive ? currentResult?.suggestions || [] : [];
  const provinceReport = provinceName ? currentResult?.reportSnapshot : undefined;
  const executiveSummary = provinceName ? currentResult?.executiveSummary : undefined;
  const error = isLive ? currentResult?.error || "" : "";
  const detailsPath = provinceName ? all_routes.aiRecommendations + "?" + new URLSearchParams({ province: provinceName }) : all_routes.aiRecommendations;
  const backPath = provinceName ? all_routes.analyticsEcommerce + "?" + new URLSearchParams({ province: provinceName }) : all_routes.dashboard;
  const title = provinceName ? "راهکار فروش هوش مصنوعی برای استان " + provinceName : "دستیار هوش مصنوعی فروش";

  useEffect(() => {
    if ((!provinceName && statusLoading) || !isLive) return;
    let cancelled = false;
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), provinceName ? 45_000 : 30_000);
    const path = provinceName ? "/ai/province-suggestions" : "/ai/daily-suggestion";
    const query = provinceName ? { province: provinceName } : undefined;
    apiRequest<DailySuggestionResponse>(path, { query, signal: controller.signal })
      .then((response) => {
        if (!cancelled) {
          setResult({ scope: provinceName, retry: retryCount, suggestions: Array.isArray(response?.suggestions) ? response.suggestions.slice(0, 3) : [], reportSnapshot: response.reportSnapshot, executiveSummary: response.executiveSummary, error: "" });
          setGeneratedAt(response.generatedAt || "");
          setLimitations(Array.isArray(response.limitations) ? response.limitations.filter((v): v is string => typeof v === "string" && Boolean(v.trim())) : []);
        }
      })
      .catch((reason: unknown) => {
        if (!cancelled) setResult({ scope: provinceName, retry: retryCount, suggestions: [], error: reason instanceof DOMException && reason.name === "AbortError" ? "زمان دریافت راهکارهای استان به پایان رسید؛ دوباره تلاش کنید." : reason instanceof Error ? reason.message : "دریافت راهکارها ناموفق بود." });
      });
    return () => { cancelled = true; window.clearTimeout(timeout); controller.abort(); };
  }, [isLive, statusLoading, retryCount, provinceName]);


  // Prepare the full form from live, user-authorized CRM data at click time.
  // Never trust old model-generated IDs/fields carried in the browser response.
  const executeSuggestion = async (suggestion: Suggestion) => {
    const selectedAction = suggestion.action;
    if (!isLive || !suggestion.id || !selectedAction || selectedAction.type === 'NONE' || preparingId) return;
    setPreparingId(suggestion.id);
    setRefreshError('');
    try {
      const prepared = await prepareAiAction(suggestion.id, provinceName);
      if (prepared.action.type === 'VIEW_FOLLOW_UP') {
        const followUpId = prepared.action.payload.followUpId;
        if (typeof followUpId !== 'string') throw new Error('پیگیری ثبت‌شده در دسترس نیست.');
        // Do not open the legacy result-registration dialog for an existing follow-up.
        navigate(all_routes.salesFollowUpAdd, { state: { aiEditFollowUpId: followUpId, aiSuggestionId: prepared.suggestionKey, aiReviewFields: prepared.reviewFields } });
        return;
      }
      const state = {
        aiSuggestedAction: prepared.action,
        aiSuggestionId: prepared.suggestionKey,
        aiReviewFields: prepared.reviewFields,
      };
      if (prepared.action.type === 'CREATE_TASK') navigate(`${all_routes.kanbanBoard}?create=1`, { state });
      if (prepared.action.type === 'CREATE_LEAD') navigate(`${all_routes.leads}?create=1`, { state });
      if (prepared.action.type === 'CREATE_FOLLOW_UP') navigate(all_routes.salesFollowUpAdd, { state });
    } catch (reason) {
      setNoticeMessage(reason instanceof Error ? reason.message : 'آماده‌سازی پیشنهاد ناموفق بود؛ دوباره تلاش کنید.');
    } finally {
      setPreparingId(null);
    }
  };
  const refreshAnalysis = async () => {
    if (!isLive || refreshing) return;
    setRefreshing(true);
    setRefreshError("");
    try {
      const path = provinceName
        ? `/ai/province-suggestions/refresh?${new URLSearchParams({ province: provinceName })}`
        : '/ai/daily-suggestion/refresh';
      const response = await apiPost<DailySuggestionResponse>(path);
      setResult({ scope: provinceName, retry: retryCount, suggestions: Array.isArray(response.suggestions) ? response.suggestions.slice(0, 3) : [], reportSnapshot: response.reportSnapshot, executiveSummary: response.executiveSummary, error: "" });
      setGeneratedAt(response.generatedAt || "");
      setLimitations(Array.isArray(response.limitations) ? response.limitations.filter((v): v is string => typeof v === "string" && Boolean(v.trim())) : []);
    } catch (reason) {
      setRefreshError(reason instanceof Error ? reason.message : 'تحلیل مجدد انجام نشد.');
    } finally { setRefreshing(false); }
  };

  const displayLoading = (!provinceName && statusLoading) || (isLive && currentResult?.retry !== retryCount);
  // Province-wide internal review tasks need no fabricated customer/quote.
  // Customer-facing actions still require a verified customer or document.
  const canPrepareAction = (suggestion: Suggestion) =>
    Boolean(suggestion.action && suggestion.action.type !== 'NONE') &&
    (!provinceName || suggestion.action?.type === 'CREATE_TASK' ||
      Boolean(suggestion.quoteLinks?.length || suggestion.customers?.length));
  const showSuggestions = !displayLoading && !error && suggestions.length > 0;
  const statusBadge = !statusLoading && !isLive ? (
    <span className="rounded-md bg-[color-mix(in_oklab,var(--color-warning-500)_11%,var(--surface-raised))] px-2 py-1 text-[10px] font-medium text-[var(--color-warning-700)]">
      {provinceName ? "داده نمایشی · تحلیل استانی متصل نیست" : "غیرفعال · داده نمایشی"}
    </span>
  ) : null;

  useEffect(() => {
    if (detailed && showSuggestions && /^#sales-suggestion-[1-3]$/.test(hash)) {
      document.getElementById(hash.slice(1))?.scrollIntoView({ block: "center" });
    }
  }, [detailed, showSuggestions, hash]);

  return (
    <article
      dir="rtl"
      aria-label={title}
      className={`@container flex ${detailed ? "" : "h-full"} min-w-0 flex-col overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-raised)] p-3.5 text-start shadow-[var(--shadow-sm)] @min-[430px]:p-4 @min-[560px]:p-5`}
      style={{ textAlign: "right" }}
    >
      {/* Original header arrangement, with tighter spacing and a stable responsive layout. */}
      <div className={`mb-3 flex shrink-0 flex-wrap items-center gap-x-3 gap-y-2 border-b border-[var(--border-subtle)] pb-3 ${detailed ? "justify-start" : "justify-between"}`}>
        {detailed ? <Link
            to={detailed ? backPath : detailsPath}
            className="header-icon-btn shrink-0"
            aria-label={detailed ? (provinceName ? "بازگشت به استان" : "بازگشت به داشبورد") : "مشاهده بیشتر"}
          >
            <i className="icon-arrow-right text-[15px]" style={{ transform: "none" }} aria-hidden="true" />
          </Link> : null}
        <div className="flex min-w-0 items-center gap-2">
          <h2 className="min-w-0 font-display text-[14px] font-bold leading-6 text-[var(--text-primary)] @min-[490px]:text-[16px]">{title}</h2>
          {statusBadge}
          {isLive && <button
            type="button"
            disabled={refreshing || displayLoading}
            onClick={() => setConfirmRefreshOpen(true)}
            aria-label="تحلیل مجدد؛ کسر هزینه از اعتبار هوش مصنوعی کاربر"
            className="inline-grid size-6 shrink-0 place-items-center rounded-md text-[var(--text-tertiary)] transition-colors hover:bg-[var(--surface-sunken)] hover:text-[var(--color-primary-700)] disabled:opacity-40"
          ><i aria-hidden="true" className={`icon-refresh-cw text-[12px] ${refreshing ? 'animate-spin' : ''}`} /></button>}
        </div>
        {!detailed ? <Link
          to={detailsPath}
          className="inline-flex items-center gap-1 whitespace-nowrap text-[11px] font-semibold text-[var(--color-primary-700)] hover:underline"
          aria-label="مشاهده بیشتر"
        >مشاهده بیشتر <i className="icon-chevron-left text-[11px]" aria-hidden="true" /></Link> : null}
      </div>

      <div className="flex min-w-0 flex-1 flex-col gap-2.5 @min-[430px]:gap-3 @min-[560px]:gap-4">
        {/* The robot stays beside the suggestions, as in the original design. */}
        <div className="order-last flex w-full shrink-0 flex-col items-center justify-center">
          <div className="relative flex w-full items-center justify-center">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-1 top-1/4 aspect-square rounded-full bg-[color-mix(in_oklab,var(--color-primary-500)_7%,transparent)] blur-xl"
            />
            <ImageWithBasePath
              src="vector/ai-vector.webp"
              alt="ربات دستیار فروش"
              className="relative z-10 h-auto max-h-[110px] w-[110px] object-contain drop-shadow-sm @min-[470px]:max-h-[140px]"
            />
          </div>
        </div>

        <div className="flex min-w-0 flex-1 flex-col">
          <div className="mb-2.5 flex min-w-0 items-center gap-2">
            <span className="size-2 shrink-0 rounded-full bg-[var(--color-success-500)]" aria-hidden="true" />
            <h3 className="min-w-0 text-[12px] font-bold leading-5 text-[var(--text-primary)] @min-[450px]:text-[13px]">
              راهکارهای امروز دستیار فروش
            </h3>
          </div>

          {generatedAt && isLive && <span className="mb-1 text-[9px] text-[var(--text-tertiary)]">آخرین تحلیل: {new Date(generatedAt).toLocaleString('fa-IR')}</span>}
          {refreshError && <p role="alert" className="mb-2 text-[10px] text-[var(--color-danger-600)]">{refreshError}</p>}
          {detailed && provinceName && provinceReport && !displayLoading && !error && (
            <section aria-label="شاخص‌های اصلی فروش استان" className="mb-3 space-y-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-sunken)] p-3">
              <div>
                <h4 className="text-[13px] font-bold text-[var(--text-primary)]">تصویر عددی فروش استان {safeBusinessText(provinceName)}</h4>
                <p className="mt-1 text-[10.5px] leading-5 text-[var(--text-secondary)]">{safeBusinessText(provinceReport.period)} · {safeBusinessText(provinceReport.revenueBasis)}</p>
              </div>
              <dl className="grid grid-cols-2 gap-2 @min-[580px]:grid-cols-3">
                {[
                  { label: 'بارگیری نهایی ماه', value: rialFa(provinceReport.finalizedRevenueRial) },
                  { label: 'هدف ماه', value: rialFa(provinceReport.monthlyTargetRial) },
                  { label: 'فاصله تا هدف', value: rialFa(provinceReport.targetGapRial) },
                  { label: 'تحقق هدف', value: provinceReport.targetAchievementPercent == null ? 'بدون هدف معتبر' : `${numberFa(provinceReport.targetAchievementPercent)}٪` },
                  { label: 'سهم از فروش ثبت‌شده', value: `${numberFa(provinceReport.salesSharePercent)}٪` },
                  { label: 'مشتریان با وضعیت فعال / غیرفعال', value: `${numberFa(provinceReport.activeCustomerCount)} / ${numberFa(provinceReport.inactiveCustomerCount)}` },
                  { label: 'آخرین بارگیری ثبت‌شده', value: dateFa(provinceReport.lastFinalizedShipmentAt) },
                  { label: 'آخرین پیگیری ثبت‌شده', value: dateFa(provinceReport.lastRecordedFollowUpAt) },
                  { label: 'پیش‌فاکتورهای ماه', value: numberFa(provinceReport.quoteCount) },
                  { label: 'پیش‌فاکتورهای باز مستند (نمونه)', value: `${numberFa(provinceReport.verifiedOpenQuoteSampleCount)} سند / ${rialFa(provinceReport.verifiedOpenQuoteSampleValueRial)}` },
                  { label: 'تبدیل‌شده / تعیین‌تکلیف‌نشده', value: `${numberFa(provinceReport.convertedQuoteCount)} / ${numberFa(provinceReport.unresolvedQuoteCount)}` },
                  { label: 'فرصت‌های فهرست منتخب', value: numberFa(provinceReport.listedOpportunityCount) },
                ].map(metric => <div key={metric.label} className="rounded-lg bg-[var(--surface-raised)] px-2.5 py-3">
                  <dt className="text-[10px] leading-5 text-[var(--text-secondary)]">{metric.label}</dt>
                  <dd className="mt-1 break-words text-[11.5px] font-bold leading-6 text-[var(--text-primary)]">{metric.value}</dd>
                </div>)}
              </dl>
              <p className="text-[10px] leading-5 text-[var(--text-secondary)]">تبدیل پیش‌فاکتور فقط برای اسناد ثبت‌شده در ماه محاسبه شده است؛ موارد تعیین‌تکلیف‌نشده لزوماً همگی منتظر پاسخ مشتری نیستند. فهرست فرصت‌ها حداکثر {numberFa(provinceReport.opportunityListLimit)} مورد و اسناد باز نمونه حداکثر {numberFa(provinceReport.openQuoteSampleLimit)} پیش‌فاکتور مجاز از CRM است؛ این تعدادها کل استان نیستند.</p>
              {provinceReport.topProducts.length > 0 && <div className="rounded-lg bg-[var(--surface-raised)] p-3">
                <h5 className="mb-2 text-[11.5px] font-bold">محصولات پرفروش ثبت‌شده در استان</h5>
                <ul className="space-y-2 text-[11px] leading-6 text-[var(--text-secondary)]">
                  {provinceReport.topProducts.map((product, index) => <li key={`${product.design}-${product.size}-${index}`} className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
                    <span>{numberFa(index + 1)}. {safeBusinessText(product.design)}، {safeBusinessText(product.size)} — {numberFa(product.quantity)} {safeBusinessText(product.unit)}</span>
                    <span className="font-semibold text-[var(--text-primary)]">{rialFa(product.revenueRial)}</span>
                  </li>)}
                </ul>
              </div>}
              {provinceReport.estimatedOpportunityValueRial != null && <p className="text-[10.5px] leading-5 text-[var(--text-secondary)]">ارزش تخمینی {numberFa(provinceReport.estimatedOpportunitySampleCount)} فرصت دارای مبلغ در فهرست منتخب: {rialFa(provinceReport.estimatedOpportunityValueRial)}؛ این رقم فروش قطعی نیست.</p>}
              {executiveSummary && <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--surface-raised)] p-3">
                <h5 className="mb-1 text-[11.5px] font-bold">جمع‌بندی تحلیلی AI</h5>
                <p className="whitespace-pre-line break-words text-[11.5px] leading-7 text-[var(--text-secondary)]">{safeBusinessText(executiveSummary)}</p>
              </div>}
            </section>
          )}
          <div className="flex min-h-0 flex-1 flex-col gap-2">
            {displayLoading ? (
              <div className="space-y-2" role="status" aria-label="در حال دریافت راهکارها">
                {[0, 1, 2].map((item) => (
                  <div key={item} className="flex animate-pulse items-center gap-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-sunken)] p-3">
                    <span className="size-7 shrink-0 rounded-full bg-[var(--border-subtle)]" />
                    <div className="min-w-0 flex-1 space-y-2"><div className="h-3 w-2/3 rounded bg-[var(--border-subtle)]" /><div className="h-2.5 w-full rounded bg-[var(--border-subtle)]" /></div>
                  </div>
                ))}
              </div>
            ) : null}

            {!displayLoading && error ? (
              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-sunken)] p-3 text-start" role="alert">
                <p className="text-[11.5px] font-semibold text-[var(--text-primary)]">دریافت راهکارها ناموفق بود</p>
                <p className="mt-1 break-words text-[11px] leading-[1.8] text-[var(--text-secondary)]">{error}</p>
                <button type="button" className="mt-2 text-[11px] font-semibold text-[var(--color-primary-700)] hover:underline" onClick={() => setRetryCount((value) => value + 1)}>
                  تلاش دوباره
                </button>
              </div>
            ) : null}

            {!displayLoading && !error && suggestions.length === 0 ? (
              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-sunken)] p-4 text-[11.5px] text-[var(--text-secondary)]">
                {isLive ? 'هنوز راهکار قابل‌استنادی تولید نشده است.' : 'هوش مصنوعی غیرفعال است؛ برای دریافت تحلیل واقعی باید فعال شود.'}
              </div>
            ) : null}

            {showSuggestions && suggestions.map((suggestion, index) => (
              <div
                key={`${safeBusinessText(suggestion.title)}-${index}`}
                id={`sales-suggestion-${index + 1}`}
                className={`group flex min-w-0 gap-2.5 rounded-xl border bg-[var(--surface-sunken)] p-2.5 text-start transition-[border-color,box-shadow] hover:shadow-sm @min-[470px]:gap-3 @min-[470px]:p-3 border-[var(--border-subtle)] hover:border-[color-mix(in_oklab,var(--color-primary-500)_35%,var(--border-subtle))]`}
              >
                <span className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-full border border-[color-mix(in_oklab,var(--color-success-500)_28%,transparent)] bg-[color-mix(in_oklab,var(--color-success-500)_10%,var(--surface-raised))] text-[11px] font-bold text-[var(--color-success-700)]">
                  {(index + 1).toLocaleString("fa-IR")}
                </span>
                <div className="min-w-0 flex-1">
                  <h4 className="break-words text-[11.5px] font-bold leading-[1.75] text-[var(--text-primary)] @min-[470px]:text-[12.5px]">
                    {safeBusinessText(suggestion.title)}
                  </h4>
                  <p className={`mt-0.5 break-words leading-[1.85] text-[var(--text-secondary)] ${detailed ? "whitespace-pre-line text-[12px]" : "line-clamp-2 text-[10.5px] @min-[470px]:text-[11px]"}`}>
                    {safeBusinessText(suggestion.description)}
                  </p>
                  {isLive && !!suggestion.quoteLinks?.length && !detailed && (
                    <div className="mt-2 flex flex-wrap items-center gap-1.5">
                      {suggestion.quoteLinks.slice(0, 2).map(quote => (
                        <span key={quote.id} className="inline-flex flex-wrap gap-1.5">
                          <Link to={documentPagePath('quote', quote.id)} className="btn btn-outline btn-sm !px-2 !py-1 !text-[10px]">
                            <i className="icon-eye" aria-hidden="true" /> مشاهده پیش‌فاکتور {Number(quote.id).toLocaleString('fa-IR', {useGrouping:false})}
                          </Link>
                          {quoteReadyForLoading(quote.status) ? <Link to={`${all_routes.liveMap}?quoteId=${encodeURIComponent(String(quote.id))}`} className="btn btn-primary btn-sm !px-2 !py-1 !text-[10px]">
                            <i className="icon-truck" aria-hidden="true" /> ثبت بارگیری
                          </Link> : null}
                        </span>
                      ))}
                    </div>
                  )}
                  <div className="mt-1.5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[10px] text-[var(--text-tertiary)]">
                    {isLive && canPrepareAction(suggestion) && <button
                      type="button"
                      onClick={() => void executeSuggestion(suggestion)}
                      disabled={!canPrepareAction(suggestion) || refreshing || displayLoading || Boolean(preparingId)}
                      aria-label={`اجرای پیشنهاد ${safeBusinessText(suggestion.title)}${suggestion.action?.label ? `؛ ${suggestion.action.label}` : ''}`}
                      className="btn btn-outline btn-sm !px-2 !py-1 !text-[10px] disabled:cursor-not-allowed disabled:opacity-45"
                    ><i className="icon-play text-[10px]" aria-hidden="true" />{preparingId === suggestion.id ? 'در حال آماده‌سازی...' : 'اجرا'}</button>}
                    {isLive ? (
                      <>
                        {suggestion.stats?.totalCustomers !== undefined ? <span>{numberFa(suggestion.stats.totalCustomers)} {provinceName ? 'مشتری فعال استان' : 'مشتری مرتبط'}</span> : null}
                        
                      </>
                    ) : <span>نمونه پیشنهاد</span>}
                    {!detailed && <Link
                      to={`${detailsPath}#sales-suggestion-${index + 1}`}
                      className="btn btn-outline btn-sm !px-2 !py-1 !text-[10px]"
                      aria-label={`جزئیات ${safeBusinessText(suggestion.title)}`}
                    >
                      <i className="icon-eye text-[11px]" aria-hidden="true" />
                      جزئیات
                    </Link>}
                  </div>
                  {detailed && (
                    <div className="mt-3 space-y-3 border-t border-[var(--border-subtle)] pt-3">
                      {suggestion.rawSuggestion && <div><h5 className="text-[12px] font-bold">{isLive ? "برنامه اقدام" : "برنامه اقدام نمونه"}</h5><p className="mt-1 whitespace-pre-line break-words text-[12px] leading-7 text-[var(--text-secondary)]">{safeBusinessText(suggestion.rawSuggestion)}</p></div>}
                      {isLive ? (
                        <>
                          <dl className="grid grid-cols-1 gap-2 @min-[560px]:grid-cols-2">
                            {(suggestion.stats?.totalCustomers != null || !!suggestion.customers?.length || !!suggestion.quoteLinks?.length) && <div className="flex flex-wrap justify-between gap-2 rounded-lg bg-[var(--surface-raised)] p-3 text-[11px]"><dt>پرونده‌های مرتبط</dt><dd className="font-bold">{numberFa(suggestion.stats?.totalCustomers ?? suggestion.customers?.length ?? suggestion.quoteLinks?.length ?? 0)}</dd></div>}
                            <div className="flex flex-wrap justify-between gap-2 rounded-lg bg-[var(--surface-raised)] p-3 text-[11px]"><dt>حوزه تحلیل</dt><dd className="font-bold">{suggestion.domain === 'finance' ? 'مالی' : suggestion.domain === 'production' ? 'موجودی و تأمین' : 'فروش'}</dd></div>
                          </dl>
                          {Boolean(suggestion.contextDetails?.some(detail => Boolean(safeBusinessText(detail)))) && (
                            <div className="rounded-lg bg-[var(--surface-raised)] p-3 text-[11px] text-[var(--text-secondary)]">
                              <h5 className="mb-2 text-[12px] font-bold text-[var(--text-primary)]">اطلاعات مؤثر در این پیشنهاد</h5>
                              <ul className="list-inside list-disc space-y-1.5 leading-6">
                                {suggestion.contextDetails?.map((detail, i) => safeBusinessText(detail) ? <li key={i}>{safeBusinessText(detail)}</li> : null)}
                              </ul>
                            </div>
                          )}
                          {safeBusinessText(suggestion.evidenceText) && <p className="text-[11px] leading-6 text-[var(--text-tertiary)]">بر اساس: {safeBusinessText(suggestion.evidenceText)}</p>}
                          {!!suggestion.quoteLinks?.length && (
                            <div className="rounded-lg border border-[var(--border-subtle)] p-3">
                              <h5 className="mb-2 text-[12px] font-bold">پیش‌فاکتورهای مرتبط و قابل مشاهده</h5>
                              <div className="flex flex-col gap-2">
                                {suggestion.quoteLinks.map(quote => (
                                  <div key={quote.id} className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-[var(--surface-raised)] p-2 text-[11px]">
                                    <div className="min-w-0">
                                      <span className="font-semibold">پیش‌فاکتور {Number(quote.id).toLocaleString('fa-IR', { useGrouping: false })}</span>
                                      <span className="mx-2 text-[var(--text-secondary)]">{quote.customerName}</span>
                                      <span className="text-[var(--text-secondary)]">{Number(quote.totalRial).toLocaleString('fa-IR')} ریال · {dateFa(quote.date)}</span>
                                      <span className="ms-2 text-[var(--text-secondary)]">{quote.status === 'awaiting_customer' ? 'در انتظار مشتری' : quote.status === 'submitted' ? 'ارسال‌شده' : 'وضعیت نیازمند بررسی'}</span>
                                    </div>
                                    <Link className="btn btn-outline btn-sm !px-2 !py-1 !text-[11px]" to={documentPagePath('quote', quote.id)}>
                                      <i className="icon-eye" aria-hidden="true" /> مشاهده سند
                                    </Link>
                                    {quoteReadyForLoading(quote.status) ? <Link className="btn btn-primary btn-sm !px-2 !py-1 !text-[11px]" to={`${all_routes.liveMap}?quoteId=${encodeURIComponent(String(quote.id))}`}>
                                      <i className="icon-truck" aria-hidden="true" /> ثبت بارگیری
                                    </Link> : null}
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}
                          {!!suggestion.customers?.length && <div className="overflow-x-auto"><table className="data-table w-full min-w-[280px]"><caption className="pb-2 text-start text-[12px] font-bold">مشتری مرتبط با این پیشنهاد</caption><thead><tr><th>مشتری</th>{suggestion.customers.some(c => c.phone) && <th>تلفن</th>}{suggestion.customers.some(c => c.lastPurchaseDate) && <th>آخرین سفارش ثبت‌شده</th>}{suggestion.customers.some(c => c.totalPurchases != null) && <th>تعداد سفارش ثبت‌شده</th>}{suggestion.customers.some(c => c.lastPurchaseAmount != null) && <th>مبلغ آخرین خرید قطعی</th>}</tr></thead><tbody>{suggestion.customers.map(customer => <tr key={customer.id}><td><Link to={`${all_routes.customerProfile}/${customer.id}`} className="font-semibold hover:underline">{customer.name}</Link></td>{suggestion.customers?.some(c => c.phone) && <td dir="ltr">{customer.phone || '—'}</td>}{suggestion.customers?.some(c => c.lastPurchaseDate) && <td>{dateFa(customer.lastPurchaseDate)}</td>}{suggestion.customers?.some(c => c.totalPurchases != null) && <td>{customer.totalPurchases == null ? '—' : numberFa(customer.totalPurchases)}</td>}{suggestion.customers?.some(c => c.lastPurchaseAmount != null) && <td>{customer.lastPurchaseAmount == null ? '—' : numberFa(customer.lastPurchaseAmount)}</td>}</tr>)}</tbody></table></div>}
                          {!suggestion.rawSuggestion && !suggestion.customers?.length && <p className="text-[11px] text-[var(--text-secondary)]">جزئیات تکمیلی دیگری برای این پیشنهاد ارسال نشده است.</p>}
                        </>
                      ) : <p className="text-[11px] leading-6 text-[var(--text-secondary)]">{provinceName ? "این راهکار نمونه نمایشی است؛ تحلیل اختصاصی استان هنوز متصل نشده است." : "این راهکار نمونه نمایشی است. پس از فعال‌سازی دستیار، برنامه اقدام، مشتریان هدف و برآورد هزینه‌ها براساس داده‌های واقعی نمایش داده می‌شود."}</p>}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {detailed && isLive && limitations.length > 0 && <details className="mt-2 text-[11px] text-[var(--text-secondary)]"><summary className="cursor-pointer font-semibold">محدودیت‌های داده و تحلیل</summary><ul className="mt-1 list-inside list-disc space-y-1">{limitations.map((item, i) => <li key={i}>{safeBusinessText(item)}</li>)}</ul></details>}
      {/* Card-level execution replaces the former shared action button. */}
      <div className="mt-3 grid grid-cols-2 gap-1.5 border-t border-[var(--border-subtle)] pt-3 @min-[470px]:gap-2">
        <Link to={detailed ? backPath : detailsPath} className="btn btn-primary btn-sm flex min-w-0 items-center justify-center gap-1 !px-1 !py-2 !text-[10px] @min-[470px]:!text-[11px]">
          <i className="icon-eye shrink-0 text-[11px]" aria-hidden="true" />
          <span className="truncate">{detailed ? (provinceName ? "بازگشت به استان" : "بازگشت به داشبورد") : "مشاهده جزئیات"}</span>
        </Link>
        <Link to={all_routes.aiChat} className="btn btn-ghost btn-sm flex min-w-0 items-center justify-center gap-1 !px-1 !py-2 !text-[10px] @min-[470px]:!text-[11px]">
          <i className="icon-send shrink-0 text-[11px]" aria-hidden="true" />
          <span className="truncate">گفتگو با دستیار</span>
        </Link>
      </div>
      <Modal
        open={confirmRefreshOpen}
        onClose={() => setConfirmRefreshOpen(false)}
        labelledBy="ai-refresh-confirm-title"
        dialogClassName="!max-w-[360px] p-5"
      >
        <h3 id="ai-refresh-confirm-title" className="mb-5 text-center font-display text-[15px] font-bold text-[var(--text-primary)]">
          تحلیل جدید انجام شود؟
        </h3>
        <div className="flex items-center gap-3">
          <button
            type="button"
            className="btn btn-primary flex-1 justify-center !text-[12.5px]"
            onClick={() => {
              setConfirmRefreshOpen(false);
              void refreshAnalysis();
            }}
          >
            انجام
          </button>
          <button
            type="button"
            className="btn btn-outline flex-1 justify-center !text-[12.5px]"
            onClick={() => setConfirmRefreshOpen(false)}
          >
            انصراف
          </button>
        </div>
      </Modal>
      <Modal
        open={Boolean(noticeMessage)}
        onClose={() => setNoticeMessage('')}
        labelledBy="ai-action-notice-title"
        dialogClassName="!max-w-[390px] p-5"
      >
        <h3 id="ai-action-notice-title" className="mb-3 text-center font-display text-[15px] font-bold text-[var(--text-primary)]">بررسی پیشنهاد</h3>
        <p className="mb-5 text-center text-[12.5px] leading-7 text-[var(--text-secondary)]">{safeBusinessText(noticeMessage)}</p>
        <button type="button" className="btn btn-primary mx-auto flex min-w-[130px] justify-center !text-[12px]" onClick={() => setNoticeMessage('')}>متوجه شدم</button>
      </Modal>
    </article>
  );
};

export default AISalesAssistant;
