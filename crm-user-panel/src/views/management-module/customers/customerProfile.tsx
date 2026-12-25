import { useEffect, useMemo, useState } from "react";
import { Bar, BarChart, CartesianGrid, Cell, Legend, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Link, useParams } from "react-router-dom";
import { apiAssetUrl, apiGet, apiPost } from "../../../core/api/apiClient";
import { all_routes } from "../../../routes/all_routes";
import Select from "../../../components/select/Select";
import CustomerMessageModal, { normalizeCustomerMobile } from "../../../components/modal/CustomerMessageModal";
import Modal from "../../../components/modal/Modal";
import ImageWithBasePath from "../../../components/image-with-base-path";
import { buildQuoteShareFiles, buildQuoteShareText } from "../../../utils/customerQuoteShare";
import { resolveProfileAvatar } from "../../../utils/profileAvatar";
import CustomerAiAssistant from "./customerAiAssistant";
import CustomerHistoryPanel, { type HistoryTab } from "./customerHistoryPanel";
import CustomerFeedbackPanel from "./CustomerFeedbackPanel";
import { documentPagePath } from "../../../utils/salesDocumentDetails";

type DefinitionValue = { id: string; name: string | null; isActive?: boolean } | null;

type Customer = {
  id: string;
  fullName: string;
  code: string;
  firstName: string;
  lastName: string;
  email: string | null;
  phone: string | null;
  mobile?: string | null;
  province: string | null;
  city: string | null;
  address: string | null;
  postalCode: string | null;
  totalSpent: number | string;
  orderCount: number;
  lastOrderAt: string | null;
  firstOrderAt: string | null;
  loyaltyPoints: number;
  totalPoints: number;
  usablePoints: number;
  loyaltyTier: string | null;
  loyaltyLevel: string | null;
  isMember: boolean;
  memberCode: string | null;
  creditLimit: number;
  creditReserved: number;
  creditUsed: number;
  creditAvailable: number;
  walletBalance: number | string;
  walletDeposit: number | string;
  walletWithdraw: number | string;
  loyaltyCashbackBalance: number | string;
  joinedAt: string | null;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
  quoteCount: number;
  quoteTotal: number;
  customerType: DefinitionValue;
  activityType: DefinitionValue;
  industry: DefinitionValue;
  purchasePower: DefinitionValue;
  referralSource: DefinitionValue;
  assignedEmployee?: { fullName?: string; jobTitle?: string; mobile?: string; email?: string } | null;
  metadata?: Record<string, unknown> | null;
  avatar?: string | null;
  creditParameterValues?: Array<{
    parameterName: string;
    grade: "A" | "B" | "C" | "D" | "E" | null;
    parameterActive?: boolean;
  }>;
  purchaseAnalytics?: {
    factories: Array<{ label: string; quantity: number; revenue: number }>;
    sizes: Array<{ label: string; quantity: number; revenue: number }>;
    products: Array<{ label: string; quantity: number; revenue: number }>;
  };
};

type CustomerResponse = { success: boolean; data: Customer };

type Quote = {
  id: number;
  customerId: string | null;
  quoteDate: string;
  items: Array<{ productId: number; name: string; quantity: number; price: number; unit?: string }>;
  total: number | string;
  status: string;
  settlementMethod: string;
  createdAt: string;
};

type FollowUp = {
  id: string;
  note: string | null;
  resultNote: string | null;
  resultType: string | null;
  successProbability: number;
  nextFollowUpAt: string | null;
  resultRegisteredAt: string | null;
  createdAt: string;
  product?: { name?: string } | null;
  salesStage?: { name?: string } | null;
  followUpMethod?: { name?: string } | null;
  activityStatus?: { name?: string } | null;
  referralSource?: { name?: string } | null;
  purchasePower?: { name?: string } | null;
  priceDecision?: { name?: string } | null;
  priority?: { name?: string } | null;
  customerNeeds?: Array<{ name?: string } | null>;
  updatedAt?: string | null;
  isActive?: boolean;
};


type MessengerPlatform = "telegram" | "bale" | "rubika" | "eitaa";
type ShareChannel = MessengerPlatform | "whatsapp" | "sms";

type MessengerSettingState = {
  platform: MessengerPlatform;
  enabled: boolean;
  tokenConfigured: boolean;
  lastTestOk?: boolean | null;
};

type MessengerSettingsResponse = { data: MessengerSettingState[] };
type EitaaStatusResponse = {
  success: boolean;
  data: { connected: boolean; allowsWriteToPm: boolean };
};
type InvoiceShareResponse = {
  platform: MessengerPlatform;
  deepLink: string;
  expiresAt: string;
  manualStartCommand?: string | null;
};

const SHARE_CHANNELS: Array<{
  key: ShareChannel;
  label: string;
  icon?: string;
  iconClass?: string;
}> = [
  { key: "whatsapp", label: "واتساپ", icon: "icon/whatsapp.svg" },
  { key: "telegram", label: "تلگرام", icon: "icon/telegram.svg" },
  { key: "bale", label: "بله", icon: "icon/bale.png" },
  { key: "eitaa", label: "ایتا", icon: "icon/eitaa.svg" },
  { key: "rubika", label: "روبیکا", icon: "icon/rubika.png" },
  { key: "sms", label: "پیامک", iconClass: "icon-message-square" },
];

const fa = (value: number) => value.toLocaleString("fa-IR");
const money = (value: number | string | null | undefined) => `${Number(value || 0).toLocaleString("fa-IR")} ریال`;

const dateText = (value?: string | null) => {
  if (!value) return "—";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "—";
  return new Intl.DateTimeFormat("fa-IR", { year: "numeric", month: "short", day: "numeric" }).format(date);
};

const followUpDateTime = (value?: string | null) => {
  if (!value) return "—";
  const parsed = new Date(value);
  if (!Number.isFinite(parsed.getTime())) return "—";
  return new Intl.DateTimeFormat("fa-IR", {
    timeZone: "Asia/Tehran", year: "numeric", month: "long", day: "numeric",
    hour: "2-digit", minute: "2-digit",
  }).format(parsed);
};

const followUpResultLabels: Record<string, string> = {
  catalog_sent: "ارسال کاتالوگ",
  activity_status_registered: "ثبت وضعیت فعالیت",
  in_person_meeting: "ملاقات حضوری",
};

const monthFrequency = (customer: Customer) => {
  if (!customer.firstOrderAt || customer.orderCount <= 0) return 0;
  const first = new Date(customer.firstOrderAt).getTime();
  if (!Number.isFinite(first)) return 0;
  const months = Math.max(1, (Date.now() - first) / (30.44 * 86_400_000));
  return customer.orderCount / months;
};

const quoteStatus = (status: string) => {
  const meta: Record<string, { label: string; badge: string }> = {
    draft: { label: "پیش‌نویس", badge: "badge-neutral" },
    submitted: { label: "ارسال‌شده", badge: "badge-info" },
    financial_approved: { label: "تأیید مالی", badge: "badge-success" },
    manager_approved: { label: "تأیید مدیر", badge: "badge-success" },
    awaiting_customer: { label: "منتظر مشتری", badge: "badge-warning" },
    customer_approved: { label: "تأیید مشتری", badge: "badge-success" },
    customer_rejected: { label: "رد مشتری", badge: "badge-danger" },
  };
  return meta[status] || { label: status || "نامشخص", badge: "badge-neutral" };
};


const assetUrl = (path: string) => `${import.meta.env.BASE_URL}${path.replace(/^\/+/, "")}`;

const CustomerProfile = () => {
  const { id } = useParams<{ id: string }>();
  const [activeTab, setActiveTab] = useState<"main" | HistoryTab>("main");
  const [smsRevision, setSmsRevision] = useState(0);
  const [notesRevision, setNotesRevision] = useState(0);
  const [customer, setCustomer] = useState<Customer | null>(null);
  const [quotes, setQuotes] = useState<Quote[]>([]);
  const [followUps, setFollowUps] = useState<FollowUp[]>([]);
  const [selectedFollowUp, setSelectedFollowUp] = useState<FollowUp | null>(null);
  const [messengerSettings, setMessengerSettings] = useState<MessengerSettingState[]>([]);
  const [eitaaStatus, setEitaaStatus] = useState({ connected: false, allowsWriteToPm: false });
  const [selectedQuoteId, setSelectedQuoteId] = useState<string | null>(null);
  const [sharingChannel, setSharingChannel] = useState<ShareChannel | null>(null);
  const [shareNotice, setShareNotice] = useState("");
  const [shareError, setShareError] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [messageModalOpen, setMessageModalOpen] = useState(false);
  const [aiSmsDraft, setAiSmsDraft] = useState("");
  const [messageNotice, setMessageNotice] = useState("");

  useEffect(() => {
    setActiveTab("main");
    setSelectedFollowUp(null);
    if (!id) {
      setError("شناسه مشتری مشخص نیست.");
      setLoading(false);
      return;
    }

    let cancelled = false;
    setLoading(true);
    setError("");
    setCustomer(null);

    Promise.all([
      apiGet<CustomerResponse>(`/customers/${id}`),
      apiGet<Quote[]>("/sales/quotes", { customerId: id, includeArchived: true }),
      apiGet<FollowUp[]>("/sales-followups", { customerId: id, includeInactive: true }),
    ])
      .then(([customerResponse, quoteRows, followUpRows]) => {
        if (cancelled) return;
        if (!customerResponse?.data || customerResponse.data.id !== id) {
          throw new Error("شناسه مشتری برگشتی با پروفایل درخواستی مطابقت ندارد؛ نمایش اطلاعات برای جلوگیری از اشتباه متوقف شد.");
        }
        setCustomer(customerResponse.data);
        setQuotes(Array.isArray(quoteRows) ? quoteRows : []);
        setFollowUps(Array.isArray(followUpRows) ? followUpRows : []);
      })
      .catch((reason: unknown) => {
        if (cancelled) return;
        setError(reason instanceof Error ? reason.message : "دریافت جزئیات مشتری ناموفق بود.");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [id]);

  useEffect(() => {
    if (!id) return;

    let cancelled = false;

    Promise.allSettled([
      apiGet<MessengerSettingsResponse>("/messenger-settings"),
      apiGet<EitaaStatusResponse>(`/eitaa-connect/customers/${id}/status`),
    ]).then(([settingsResult, eitaaResult]) => {
      if (cancelled) return;

      if (settingsResult.status === "fulfilled") {
        setMessengerSettings(Array.isArray(settingsResult.value?.data) ? settingsResult.value.data : []);
      }

      if (eitaaResult.status === "fulfilled") {
        setEitaaStatus({
          connected: Boolean(eitaaResult.value?.data?.connected),
          allowsWriteToPm: Boolean(eitaaResult.value?.data?.allowsWriteToPm),
        });
      }
    });

    return () => {
      cancelled = true;
    };
  }, [id]);

  useEffect(() => {
    if (!quotes.length) {
      setSelectedQuoteId(null);
      return;
    }

    setSelectedQuoteId((current) => {
      if (current && quotes.some((quote) => String(quote.id) === current)) return current;
      return String(quotes[0].id);
    });
  }, [quotes]);

  const metrics = useMemo(() => {
    if (!customer) return null;
    const totalSpent = Number(customer.totalSpent || 0);
    const averageOrder = customer.orderCount > 0 ? totalSpent / customer.orderCount : 0;
    const frequency = monthFrequency(customer);
    const loyaltyBalance = Number(customer.usablePoints || customer.loyaltyPoints || 0);
    const loyaltyBase = Math.max(Number(customer.totalPoints || 0), loyaltyBalance, 1);
    const loyaltyPercent = Math.min(100, Math.max(0, (loyaltyBalance / loyaltyBase) * 100));
    return { totalSpent, averageOrder, frequency, loyaltyBalance, loyaltyPercent };
  }, [customer]);

  const messengerEnabled = (platform: MessengerPlatform) =>
    messengerSettings.some((item) => item.platform === platform && item.enabled && item.tokenConfigured);

  const channelAvailable = (channel: ShareChannel) => {
    const phone = String(customer?.mobile || customer?.phone || "").trim();
    if (channel === "sms" || channel === "whatsapp") return Boolean(phone);
    if (channel === "eitaa") {
      return messengerEnabled("eitaa") && eitaaStatus.connected && eitaaStatus.allowsWriteToPm;
    }
    return messengerEnabled(channel);
  };

  const selectedQuote = quotes.find((quote) => String(quote.id) === selectedQuoteId) || null;
  const purchaseProducts = customer?.purchaseAnalytics?.products || [];
  const productsNeedScroll = purchaseProducts.length > 4;

  const copyText = async (value: string) => {
    if (!navigator.clipboard?.writeText) return false;
    try {
      await navigator.clipboard.writeText(value);
      return true;
    } catch {
      return false;
    }
  };

  const sendQuoteToChannel = async (channel: ShareChannel) => {
    if (!customer || !id || !selectedQuote || sharingChannel) return;

    setShareError("");
    setShareNotice("");
    setSharingChannel(channel);

    const channelLabel = SHARE_CHANNELS.find((item) => item.key === channel)?.label || "پیام‌رسان";
    const phone = String(customer.mobile || customer.phone || "").trim();
    let pendingWindow: Window | null = null;

    if (["telegram", "bale", "rubika"].includes(channel)) {
      pendingWindow = window.open("about:blank", "_blank");
    }

    try {
      const text = buildQuoteShareText(selectedQuote, customer.fullName);

      if (channel === "sms") {
        if (!phone) throw new Error("شماره موبایل برای مشتری ثبت نشده است.");
        const separator = /iphone|ipad|ipod/i.test(navigator.userAgent) ? "&" : "?";
        window.location.href = `sms:${phone}${separator}body=${encodeURIComponent(text)}`;
        setShareNotice("متن پیش‌فاکتور در پیامک آماده شد.");
        return;
      }

      const { jpg, pdf } = await buildQuoteShareFiles(selectedQuote, customer.fullName);
      const fileBase = `quote-${selectedQuote.id}`;

      if (channel === "whatsapp") {
        const form = new FormData();
        form.append("customerId", id);
        form.append("text", text);
        form.append("image", jpg, `${fileBase}.jpg`);
        await apiPost("/messaging/whatsapp/price-list", form);
        setShareNotice("پیش‌فاکتور برای واتساپ مشتری ارسال شد.");
        return;
      }

      if (channel === "eitaa") {
        const form = new FormData();
        form.append("text", text);
        form.append("image", jpg, `${fileBase}.jpg`);
        await apiPost(`/eitaa-connect/customers/${id}/price-list`, form);
        setShareNotice("پیش‌فاکتور برای ایتای متصل مشتری ارسال شد.");
        return;
      }

      const form = new FormData();
      form.append("quoteId", String(selectedQuote.id));
      form.append("platform", channel);
      form.append("jpg", jpg, `${fileBase}.jpg`);
      form.append("pdf", pdf, `${fileBase}.pdf`);
      const share = await apiPost<InvoiceShareResponse>("/invoice-shares", form);

      if (channel === "telegram") {
        const shareUrl = `https://t.me/share/url?url=${encodeURIComponent(share.deepLink)}&text=${encodeURIComponent(`پیش‌فاکتور شماره ${fa(selectedQuote.id)} برای ${customer.fullName}`)}`;
        if (pendingWindow) pendingWindow.location.href = shareUrl;
        else window.open(shareUrl, "_blank", "noopener,noreferrer");
        setShareNotice("تلگرام باز شد؛ گفت‌وگوی مشتری را انتخاب و لینک پیش‌فاکتور را ارسال کنید.");
        return;
      }

      const copied = await copyText(share.deepLink);
      if (pendingWindow) {
        pendingWindow.location.href = channel === "bale" ? "https://ble.ir" : "https://web.rubika.ir";
      }
      setShareNotice(
        copied
          ? `لینک اختصاصی پیش‌فاکتور کپی شد؛ داخل ${channelLabel} برای مشتری ارسال کنید.`
          : `لینک اختصاصی پیش‌فاکتور آماده شد: ${share.deepLink}`,
      );
    } catch (reason) {
      pendingWindow?.close();
      setShareError(reason instanceof Error ? reason.message : `ارسال پیش‌فاکتور در ${channelLabel} ناموفق بود.`);
    } finally {
      setSharingChannel(null);
    }
  };

  if (loading) {
    return (
      <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
        <div className="surface-card p-8 text-center text-[12.5px] u-color-text-tertiary">در حال دریافت جزئیات مشتری…</div>
      </main>
    );
  }

  if (error || !customer || !metrics) {
    return (
      <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
        <div className="surface-card p-6">
          <p className="text-[12.5px] u-color-color-danger-600">{error || "مشتری پیدا نشد."}</p>
          <Link to={all_routes.customerExplorer} className="btn btn-outline !text-[12px] mt-4">بازگشت به مشتریان</Link>
        </div>
      </main>
    );
  }

  const addressLines = [
    [customer.province, customer.city].map((value) => value?.trim()).filter(Boolean).join("، "),
    customer.address?.trim(),
    customer.postalCode?.trim() ? `کدپستی: ${customer.postalCode.trim()}` : "",
  ].filter(Boolean);
  const recentQuotes = quotes.slice(0, 5);
  const recentFollowUps = followUps.slice(0, 5);
  const memberLabel = customer.loyaltyTier || customer.loyaltyLevel || (customer.isMember ? "عضو باشگاه" : "مشتری");
  const customerIsNew = customer.metadata?.customerStatus === "new";
  const phoneNumber = customer.mobile || customer.phone || "";
  const normalizedPhone = normalizeCustomerMobile(phoneNumber);
  const canCall = /^\+?\d{7,15}$/.test(normalizedPhone);
  const canSendSms = /^09\d{9}$/.test(normalizedPhone);

  return (
    <>
      <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
        <div className="surface-card !p-0 overflow-hidden animate-rise-in">
          <div className="p-5 lg:p-6">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="flex items-center gap-5">
                <Link to={all_routes.customerExplorer} className="header-icon-btn" aria-label="بازگشت">
                  <i className="icon-arrow-left text-[16px]" />
                </Link>
                <span className="relative shrink-0 grid place-items-center">
                  <svg className="-rotate-90 size-24" viewBox="0 0 36 36">
                    <circle cx={18} cy={18} r={16} fill="none" stroke="var(--surface-sunken)" strokeWidth={2} />
                    <circle
                      cx={18}
                      cy={18}
                      r={16}
                      fill="none"
                      stroke="var(--color-success-500)"
                      strokeWidth={2}
                      strokeDasharray={`${metrics.loyaltyPercent.toFixed(0)} 100`}
                      strokeLinecap="round"
                    />
                  </svg>
                  <ImageWithBasePath
                    src={resolveProfileAvatar(customer.avatar ? apiAssetUrl(customer.avatar) : null)}
                    className="absolute inset-0 m-auto size-20 rounded-full object-cover shadow-[0_0_0_3px_var(--surface-card)]"
                    alt={`${customer.fullName} profile avatar`}
                    loading="eager"
                  />
                </span>
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <h1 className="font-display font-bold text-[20px]">{customer.fullName}</h1>
                    <span className={`badge-soft ${customerIsNew ? "badge-primary" : customer.isActive ? "badge-success" : "badge-neutral"}`}>
                      <i className={customerIsNew ? "icon-sparkles text-[9px]" : "icon-crown text-[9px]"} />
                      {customerIsNew ? "جدید" : customer.isActive ? "فعال" : "غیرفعال"}
                    </span>
                    <span className="badge-soft badge-warning">
                      <i className="icon-award text-[9px]" />
                      {memberLabel}
                    </span>
                  </div>
                  <p className="text-[12.5px] mt-1 u-color-text-tertiary">
                    تاریخ ثبت نام: {dateText(customer.createdAt)}
                  </p>
                  <Link to={`${all_routes.customerEdit}/${encodeURIComponent(customer.id)}`} className="btn btn-outline mt-2 !text-[12.5px]">
                    <i className="icon-pencil text-[13px]" aria-hidden="true" />ویرایش مشتری
                  </Link>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-2 text-[12px] u-color-text-secondary">
                    {customer.email ? (
                      <span className="flex items-center gap-1.5">
                        <i className="icon-mail text-[12px]" />
                        {customer.email}
                      </span>
                    ) : null}
                  </div>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {canCall ? (
                  <a href={`tel:${normalizedPhone}`} className="btn btn-primary !text-[12.5px]">
                    <i className="icon-phone text-[13px]" aria-hidden="true" />
                    تماس: <span dir="ltr">{phoneNumber}</span>
                  </a>
                ) : (
                  <button type="button" className="btn btn-primary !text-[12.5px]" disabled title="شماره تلفن مشتری ثبت نشده است">
                    <i className="icon-phone text-[13px]" aria-hidden="true" />
                    تماس
                  </button>
                )}
                <button
                  type="button"
                  className="btn btn-outline !text-[12.5px]"
                  disabled={!canSendSms}
                  title={!canSendSms ? "شماره موبایل معتبر برای ارسال پیام ثبت نشده است" : undefined}
                  onClick={() => {
                    setMessageNotice("");
                    setAiSmsDraft("");
                    setMessageModalOpen(true);
                  }}
                >
                  <i className="icon-message-square text-[13px]" aria-hidden="true" />
                  ارسال پیام
                </button>
                {messageNotice ? (
                  <span className="basis-full text-[11.5px] u-color-color-success-600" role="status">{messageNotice}</span>
                ) : null}
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-6 divide-x divide-[var(--border-subtle)] border-t border-[var(--border-subtle)]">
            <div className="p-4 lg:p-5"><p className="text-[11px] u-color-text-tertiary">میانگین سفارش</p><p className="text-[17px] font-display font-bold mt-1">{money(metrics.averageOrder)}</p></div>
            <div className="p-4 lg:p-5"><p className="text-[11px] u-color-text-tertiary">اعتبار قابل استفاده</p><p className="text-[17px] font-display font-bold mt-1 u-color-color-primary-600">{money(customer.creditAvailable)}</p></div>
            {[
              { label: "نوع مشتری", value: customer.customerType?.name },
              { label: "صنعت", value: customer.industry?.name },
              { label: "قدرت خرید", value: customer.purchasePower?.name },
              { label: "منبع معرفی", value: customer.referralSource?.name },
            ].map((item) => (
              <div key={item.label} className="p-4 lg:p-5 min-w-0"><p className="text-[11px] u-color-text-tertiary">{item.label}</p><p className="text-[13px] font-semibold mt-1 break-words">{item.value || "ثبت نشده"}</p></div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-start">
          <div className="xl:col-span-8 space-y-4">
            <div className="surface-card !p-0 overflow-hidden">
              <div role="tablist" aria-label="بخش‌های پروفایل مشتری" className="flex overflow-x-auto scroll-thin px-3">
                {[
                  { id: "main", label: "اصلی", icon: "icon-layout-dashboard" },
                  { id: "activities", label: "فعالیت‌ها", icon: "icon-clock" },
                  { id: "notes", label: "یادداشت‌ها", icon: "icon-file-text" },
                  { id: "feedback", label: "فیدبک مشتری", icon: "icon-message-square" },
                  { id: "calls", label: "تماس‌ها", icon: "icon-phone" },
                  { id: "sms", label: "اس‌ام‌اس", icon: "icon-message-square" },
                ].map((tab, index, tabs) => (
                  <button key={tab.id} type="button" role="tab" id={`customer-tab-${tab.id}`} aria-controls={`customer-panel-${tab.id}`} aria-selected={activeTab === tab.id} tabIndex={activeTab === tab.id ? 0 : -1}
                    className={`flex shrink-0 items-center gap-2 px-4 py-4 border-b-2 text-[12px] font-semibold transition-colors ${activeTab === tab.id ? "border-[var(--color-primary-600)] u-color-color-primary-600" : "border-transparent u-color-text-tertiary hover:text-[var(--text-primary)]"}`}
                    onClick={() => setActiveTab(tab.id as "main" | HistoryTab)}
                    onKeyDown={(event) => {
                      const nextIndex = event.key === "ArrowLeft" ? (index + 1) % tabs.length : event.key === "ArrowRight" ? (index + tabs.length - 1) % tabs.length : event.key === "Home" ? 0 : event.key === "End" ? tabs.length - 1 : -1;
                      if (nextIndex < 0) return;
                      event.preventDefault();
                      setActiveTab(tabs[nextIndex].id as "main" | HistoryTab);
                      document.getElementById(`customer-tab-${tabs[nextIndex].id}`)?.focus();
                    }}><i className={`${tab.icon} text-[13px]`} aria-hidden="true" />{tab.label}</button>
                ))}
              </div>
            </div>
            <div role="tabpanel" id="customer-panel-main" aria-labelledby="customer-tab-main" hidden={activeTab !== "main"} className="space-y-4">
            <div className="surface-card p-5">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-display font-bold text-[14px]">شاخص‌های مشتری</h2>
                <span className={`badge-soft ${customer.isActive ? "badge-success" : "badge-neutral"}`}>
                  <i className="icon-trending-up text-[9px]" />
                  {customer.isActive ? "مشتری فعال" : "مشتری غیرفعال"}
                </span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="p-3 rounded-lg u-background-surface-sunken"><p className="text-[11px] u-color-text-tertiary flex items-center gap-1.5"><i className="icon-clock text-[11px]" />آخرین خرید</p><p className="text-[15px] font-display font-bold mt-1">{dateText(customer.lastOrderAt)}</p></div>
                <div className="p-3 rounded-lg u-background-surface-sunken"><p className="text-[11px] u-color-text-tertiary flex items-center gap-1.5"><i className="icon-repeat text-[11px]" />تکرار خرید</p><p className="text-[15px] font-display font-bold mt-1">{metrics.frequency.toLocaleString("fa-IR", { maximumFractionDigits: 1 })} / ماه</p></div>
                <div className="p-3 rounded-lg u-background-surface-sunken"><p className="text-[11px] u-color-text-tertiary flex items-center gap-1.5"><i className="icon-wallet text-[11px]" />میانگین خرید</p><p className="text-[15px] font-display font-bold mt-1">{money(metrics.averageOrder)}</p></div>
                <div className="p-3 rounded-lg u-background-surface-sunken"><p className="text-[11px] u-color-text-tertiary flex items-center gap-1.5"><i className="icon-percent text-[11px]" />پیش‌فاکتور</p><p className="text-[15px] font-display font-bold mt-1">{fa(customer.quoteCount || 0)}</p></div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
              <section className="surface-card p-5" aria-label="بیشترین خرید از کارخانه‌ها">
                <h2 className="font-display font-bold text-[14px]">بیشترین خرید از کارخانه‌ها</h2>
                <p className="mt-1 text-[11px] u-color-text-tertiary">بر اساس متراژ خریداری‌شده</p>
                {customer.purchaseAnalytics?.factories?.length ? <div className="grid grid-cols-[1fr_1.2fr] items-center gap-2"><div className="space-y-2 text-[11px]">{customer.purchaseAnalytics.factories.map((item, index) => <div key={item.label} className="flex items-center justify-between gap-2"><span className="flex min-w-0 items-center gap-1.5"><i className="size-2.5 shrink-0 rounded-sm" style={{ background: ["#3b82f6", "#10b981", "#f59e0b", "#8b5cf6", "#ef4444", "#06b6d4"][index % 6] }} /> <span className="truncate">{item.label}</span></span><b>{Math.round(item.quantity).toLocaleString("fa-IR")}</b></div>)}</div><div className="relative h-[220px]"><ResponsiveContainer width="100%" height="100%"><PieChart><Pie data={customer.purchaseAnalytics.factories} dataKey="quantity" nameKey="label" innerRadius="52%" outerRadius="84%" paddingAngle={5} cornerRadius={11} stroke="var(--surface-card)" strokeWidth={4} isAnimationActive>{customer.purchaseAnalytics.factories.map((item, index) => <Cell key={item.label} fill={["#3b82f6", "#10b981", "#f59e0b", "#8b5cf6", "#ef4444", "#06b6d4"][index % 6]} />)}</Pie><Tooltip formatter={(value: number) => [`${Number(value).toLocaleString("fa-IR")} متر`, "خرید"]} /></PieChart></ResponsiveContainer><div className="pointer-events-none absolute left-1/2 top-1/2 flex size-[74px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full u-background-surface-sunken shadow-inner"><span className="text-[10px] font-semibold u-color-text-tertiary">خرید</span></div></div></div> : <p className="py-12 text-center text-[12px] u-color-text-tertiary">اطلاعات کارخانه برای خریدهای مشتری ثبت نشده است.</p>}
              </section>
              <section className="surface-card p-5" aria-label="بیشترین سایزها و طرح‌های خریداری‌شده">
                <h2 className="font-display font-bold text-[14px]">بیشترین سایزها و طرح‌های خریداری‌شده</h2>
                <p className="mt-1 text-[11px] u-color-text-tertiary">رتبه‌بندی بر اساس متراژ خریداری‌شده</p>
                {purchaseProducts.length ? <div className={`h-[300px] ${productsNeedScroll ? "overflow-x-auto scroll-thin" : "overflow-hidden"}`}><div className={productsNeedScroll ? "h-full min-w-[680px]" : "h-full w-full"}><ResponsiveContainer width="100%" height="100%"><BarChart data={purchaseProducts.map(item => ({ ...item, target: Math.max(...purchaseProducts.map(row => row.quantity)) }))} margin={{ top: 16, right: 16, left: 0, bottom: 8 }} barGap={6} barCategoryGap="18%"><CartesianGrid strokeDasharray="3 3" stroke="var(--border-subtle)" vertical={false} /><XAxis dataKey="label" tick={{ fontSize: 10, fill: "var(--text-tertiary)" }} tickLine={false} axisLine={false} interval={0} /><YAxis tick={{ fontSize: 9, fill: "var(--text-tertiary)" }} tickLine={false} axisLine={false} width={34} /><Tooltip formatter={(value: number, name: string) => [`${Number(value).toLocaleString("fa-IR")} متر`, name === "quantity" ? "مقدار" : "هدف"]} /><Legend formatter={(value) => value === "quantity" ? "مقدار" : "هدف"} wrapperStyle={{ fontSize: 10 }} /><Bar dataKey="quantity" name="quantity" fill="#10b981" radius={[6, 6, 0, 0]} /><Bar dataKey="target" name="target" fill="#6b7280" radius={[6, 6, 0, 0]} /></BarChart></ResponsiveContainer></div></div> : <p className="py-12 text-center text-[12px] u-color-text-tertiary">اطلاعات طرح و سایز برای خریدهای مشتری ثبت نشده است.</p>}
              </section>
            </div>

            <div id="customer-quotes" className="surface-card !p-0 overflow-hidden">
              <div className="p-5 pb-3 flex items-center justify-between">
                <h2 className="font-display font-bold text-[14px]">پیش‌فاکتورهای اخیر</h2>
                <span className="text-[11.5px] font-semibold u-color-color-primary-600">{fa(quotes.length)} مورد</span>
              </div>
              <div className="overflow-x-auto scroll-thin">
                <table className="data-table w-full min-w-[560px]">
                  <thead><tr><th scope="col">شماره</th><th scope="col">تاریخ</th><th scope="col">متراژ</th><th scope="col">مجموع</th><th scope="col">وضعیت</th><th scope="col">جزئیات</th></tr></thead>
                  <tbody>
                    {recentQuotes.length ? recentQuotes.map((quote) => {
                      const status = quoteStatus(quote.status);
                      return (
                        <tr key={quote.id}>
                          <td className="font-semibold">#{fa(quote.id)}</td>
                          <td className="u-color-text-tertiary">{dateText(quote.quoteDate)}</td>
                          <td className="u-color-text-tertiary">{fa((quote.items || []).reduce((sum, item) => sum + Number(item.quantity || 0), 0))} متر</td>
                          <td>{money(quote.total)}</td>
                          <td><span className={`badge-soft ${status.badge}`}>{status.label}</span></td>
                          <td><Link to={documentPagePath("quote", quote.id)} className="btn btn-outline btn-sm !text-[11px] whitespace-nowrap" aria-label={`مشاهده جزئیات پیش‌فاکتور ${fa(quote.id)}`}><i className="icon-eye text-[12px]" />مشاهده جزئیات</Link></td>
                        </tr>
                      );
                    }) : (
                      <tr><td colSpan={6} className="text-center u-color-text-tertiary">پیش‌فاکتوری برای این مشتری ثبت نشده است.</td></tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            <div id="customer-followups" className="surface-card p-5">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-display font-bold text-[14px]">فعالیت و پیگیری فروش</h2>
                <div className="flex items-center gap-3"><span className="text-[11px] u-color-text-tertiary">{fa(followUps.length)} پیگیری</span><Link to={`${all_routes.salesFollowUpAdd}?${new URLSearchParams({ customerId: customer.id })}`} className="btn btn-outline !text-[12px]"><i aria-hidden="true" className="icon-plus" />ثبت پیگیری فروش</Link></div>
              </div>
              <div className="space-y-3">
                {recentFollowUps.length ? recentFollowUps.map((item) => (
                  <div key={item.id} className="flex items-start gap-3 p-3 rounded-lg u-background-surface-sunken">
                    <span className="icon-chip is-info size-8 shrink-0"><i className="icon-phone text-[13px]" /></span>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <p className="text-[12.5px] font-semibold">{item.followUpMethod?.name || item.salesStage?.name || "پیگیری فروش"}</p>
                        <span className="text-[10.5px] u-color-text-tertiary">{dateText(item.resultRegisteredAt || item.createdAt)}</span>
                      </div>
                      <p className="text-[12px] mt-1 u-color-text-secondary whitespace-pre-wrap break-words">{item.resultNote || item.note || item.product?.name || "بدون یادداشت"}</p>
                      <div className="flex justify-start mt-2.5">
                        <button
                          type="button"
                          className="btn btn-outline btn-sm !text-[11px]"
                          onClick={() => setSelectedFollowUp(item)}
                          aria-label={`مشاهده جزئیات ${item.followUpMethod?.name || item.salesStage?.name || "پیگیری فروش"}`}
                        >
                          <i className="icon-eye text-[12px]" aria-hidden="true" />
                          مشاهده جزئیات
                        </button>
                      </div>
                    </div>
                  </div>
                )) : (
                  <p className="text-[12.5px] u-color-text-tertiary">برای این مشتری هنوز پیگیری فروشی ثبت نشده است.</p>
                )}
              </div>
            </div>

          </div>

            {activeTab !== "main" ? (
              <div role="tabpanel" id={`customer-panel-${activeTab}`} aria-labelledby={`customer-tab-${activeTab}`}>
                {activeTab === "feedback" ? <CustomerFeedbackPanel key={`${customer.id}-feedback`} customerId={customer.id} /> : <CustomerHistoryPanel key={`${customer.id}-${activeTab}-${notesRevision}`} customerId={customer.id} tab={activeTab} smsRevision={smsRevision} />}
              </div>
            ) : null}
          </div>

          <div className="xl:col-span-4 space-y-4">
            <CustomerAiAssistant key={customer.id} customerId={customer.id} phone={phoneNumber} onSmsRequest={(draft) => { setMessageNotice(""); setAiSmsDraft(draft || ""); setMessageModalOpen(true); }} onNoteSaved={() => setNotesRevision((value) => value + 1)} />

            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[13px] mb-3">آدرس</h2>
              <div className="flex items-start gap-2 text-[12.5px]"><i className="icon-map-pin text-[12px] mt-0.5 u-color-text-tertiary" /><div>{addressLines.length ? addressLines.map((line, index) => <p key={index}>{line}</p>) : "آدرس ثبت نشده"}</div></div>
            </div>

            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[13px]">حد اعتبار مشتری</h2>
              <p className="text-[17px] font-display font-bold mt-1 mb-4 u-color-color-primary-600">{money(customer.creditLimit)}</p>
              <div className="space-y-2.5">
                {[
                  { label: "رزرو شده", value: customer.creditReserved, icon: "icon-lock" },
                  { label: "مصرف شده", value: customer.creditUsed, icon: "icon-wallet" },
                  { label: "قابل استفاده", value: customer.creditAvailable, icon: "icon-credit-card" },
                ].map((item) => (
                  <div key={item.label} className="flex items-center gap-2.5"><span className="icon-chip is-neutral size-9"><i className={`${item.icon} text-[15px]`} /></span><span className="min-w-0 flex-1"><span className="block text-[12.5px] font-semibold">{item.label}</span><span className="block text-[11px] u-color-text-tertiary">{money(item.value)}</span></span></div>
                ))}
              </div>
            </div>

            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[13px] mb-3">کارشناس فروش</h2>
              <div className="space-y-2.5 text-[12.5px]">
                <div className="flex items-center justify-between"><span className="u-color-text-tertiary">کارشناس</span><span className="font-semibold">{customer.assignedEmployee?.fullName || "ثبت نشده"}</span></div>
                <div className="flex items-center justify-between"><span className="u-color-text-tertiary">سمت</span><span className="font-semibold">{customer.assignedEmployee?.jobTitle || "—"}</span></div>
                <div className="flex items-center justify-between"><span className="u-color-text-tertiary">کد عضویت</span><span className="font-semibold">{customer.memberCode || "—"}</span></div>
              </div>
            </div>

            <div id="customer-quote-share" className="surface-card p-5">
              <div className="flex items-center justify-between gap-3 mb-4">
                <div>
                  <h2 className="font-display font-bold text-[13px]">ارسال پیش‌فاکتور</h2>
                  <p className="text-[10.5px] mt-1 u-color-text-tertiary">ارسال پیش‌فاکتور به پیام‌رسان‌های مشتری</p>
                </div>
                <span className="icon-chip is-neutral size-9 shrink-0"><i className="icon-send text-[15px]" /></span>
              </div>

              <div className="mb-3">
                <label htmlFor="customer-share-quote" className="block text-[11px] font-semibold mb-1.5 u-color-text-tertiary">
                  پیش‌فاکتور برای ارسال
                </label>
                <Select
                  inputId="customer-share-quote"
                  options={quotes.map((quote) => ({
                    value: String(quote.id),
                    label: `#${fa(quote.id)} · ${dateText(quote.quoteDate)} · ${money(quote.total)}`,
                  }))}
                  value={selectedQuoteId}
                  onChange={setSelectedQuoteId}
                  placeholder={quotes.length ? "انتخاب پیش‌فاکتور" : "پیش‌فاکتوری ثبت نشده"}
                  isDisabled={!quotes.length || Boolean(sharingChannel)}
                  isSearchable={quotes.length > 6}
                  className="w-full"
                />
              </div>

              <div className="grid grid-cols-3 gap-2">
                {SHARE_CHANNELS.map((channel) => {
                  const available = channelAvailable(channel.key);
                  const isSharing = sharingChannel === channel.key;
                  return (
                    <button
                      key={channel.key}
                      type="button"
                      disabled={!selectedQuote || !available || Boolean(sharingChannel)}
                      onClick={() => void sendQuoteToChannel(channel.key)}
                      className="group min-w-0 rounded-xl border border-[var(--border-subtle)] p-2.5 flex flex-col items-center justify-center gap-1.5 transition-colors hover:bg-[var(--surface-sunken)] disabled:opacity-45 disabled:cursor-not-allowed"
                      title={
                        !selectedQuote
                          ? "پیش‌فاکتوری برای ارسال وجود ندارد"
                          : !available
                            ? channel.key === "eitaa"
                              ? "اتصال ایتای مشتری یا تنظیمات پیام‌رسان کامل نیست"
                              : channel.key === "sms" || channel.key === "whatsapp"
                                ? "شماره موبایل مشتری ثبت نشده است"
                                : "این پیام‌رسان در تنظیمات فعال نیست"
                            : `ارسال پیش‌فاکتور با ${channel.label}`
                      }
                    >
                      <span className="size-9 rounded-lg grid place-items-center u-background-surface-sunken overflow-hidden">
                        {isSharing ? (
                          <i className="icon-loader-circle text-[16px] animate-spin u-color-color-primary-600" />
                        ) : channel.icon ? (
                          <img src={assetUrl(channel.icon)} alt="" className="size-6 object-contain" />
                        ) : (
                          <i className={`${channel.iconClass} text-[18px] u-color-color-primary-600`} />
                        )}
                      </span>
                      <span className="text-[11.5px] font-semibold truncate max-w-full">{channel.label}</span>
                    </button>
                  );
                })}
              </div>

              {shareNotice ? (
                <p className="mt-2.5 text-[11px] leading-5 u-color-color-success-600">
                  <i className="icon-check-circle text-[11px] ms-1" />
                  {shareNotice}
                </p>
              ) : null}
              {shareError ? (
                <p className="mt-2.5 text-[11px] leading-5 u-color-color-danger-600">
                  <i className="icon-circle-alert text-[11px] ms-1" />
                  {shareError}
                </p>
              ) : null}
            </div>

          </div>
        </div>
      </main>
      <Modal
        open={selectedFollowUp !== null}
        onClose={() => setSelectedFollowUp(null)}
        dialogClassName="!max-w-[640px] p-5 max-h-[85vh] overflow-y-auto"
        labelledBy="customer-followup-details-title"
      >
        <div className="flex items-start justify-between gap-3 mb-4">
          <div className="min-w-0">
            <h2 id="customer-followup-details-title" className="font-display font-bold text-[15px]">جزئیات پیگیری فروش</h2>
            <p className="text-[12px] mt-1 u-color-text-secondary break-words">
              {selectedFollowUp?.followUpMethod?.name || selectedFollowUp?.salesStage?.name || "پیگیری فروش"}
            </p>
          </div>
          <button type="button" className="header-icon-btn shrink-0" aria-label="بستن" onClick={() => setSelectedFollowUp(null)}>
            <i className="icon-x text-[15px]" aria-hidden="true" />
          </button>
        </div>
        {selectedFollowUp ? (
          <div className="space-y-4">
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {([
                { label: "کالا", value: selectedFollowUp.product?.name },
                { label: "روش پیگیری", value: selectedFollowUp.followUpMethod?.name },
                { label: "مرحله فروش", value: selectedFollowUp.salesStage?.name },
                { label: "وضعیت فعالیت", value: selectedFollowUp.activityStatus?.name },
                { label: "احتمال موفقیت", value: Number.isFinite(Number(selectedFollowUp.successProbability)) && selectedFollowUp.successProbability != null ? `${fa(Number(selectedFollowUp.successProbability))}٪` : null },
                { label: "اولویت", value: selectedFollowUp.priority?.name },
                { label: "منبع معرفی", value: selectedFollowUp.referralSource?.name },
                { label: "قدرت خرید", value: selectedFollowUp.purchasePower?.name },
                { label: "تصمیم قیمت", value: selectedFollowUp.priceDecision?.name },
                { label: "نیازهای مشتری", value: selectedFollowUp.customerNeeds?.map((need) => need?.name).filter(Boolean).join("، ") },
                { label: "تاریخ ثبت", value: followUpDateTime(selectedFollowUp.createdAt) },
                { label: "پیگیری بعدی", value: followUpDateTime(selectedFollowUp.nextFollowUpAt) },
                { label: "نوع نتیجه", value: selectedFollowUp.resultType ? followUpResultLabels[selectedFollowUp.resultType] || selectedFollowUp.resultType : null },
                { label: "زمان ثبت نتیجه", value: followUpDateTime(selectedFollowUp.resultRegisteredAt) },
                ...(selectedFollowUp.isActive == null ? [] : [{ label: "وضعیت پیگیری", value: selectedFollowUp.isActive ? "فعال" : "غیرفعال" }]),
              ] as Array<{ label: string; value?: string | null }>).map(({ label, value }) => (
                <div key={label} className="rounded-lg u-background-surface-sunken p-3 min-w-0">
                  <dt className="text-[11px] u-color-text-tertiary">{label}</dt>
                  <dd className="text-[12.5px] font-semibold mt-1 break-words">{value || "—"}</dd>
                </div>
              ))}
            </dl>
            {selectedFollowUp.note ? (
              <div className="rounded-lg border border-[var(--border-subtle)] p-3">
                <h3 className="text-[12px] font-semibold mb-1.5">شرح پیگیری</h3>
                <p className="text-[12.5px] leading-6 whitespace-pre-wrap break-words u-color-text-secondary">{selectedFollowUp.note}</p>
              </div>
            ) : null}
            {selectedFollowUp.resultNote ? (
              <div className="rounded-lg border border-[var(--border-subtle)] p-3">
                <h3 className="text-[12px] font-semibold mb-1.5">توضیحات نتیجه</h3>
                <p className="text-[12.5px] leading-6 whitespace-pre-wrap break-words u-color-text-secondary">{selectedFollowUp.resultNote}</p>
              </div>
            ) : null}
            <div className="flex justify-end pt-2 border-t border-[var(--border-subtle)]">
              <button type="button" className="btn btn-outline btn-sm" onClick={() => setSelectedFollowUp(null)}>بستن</button>
            </div>
          </div>
        ) : null}
      </Modal>
      <CustomerMessageModal
        open={messageModalOpen}
        onClose={() => setMessageModalOpen(false)}
        onSent={() => {
          setMessageNotice("پیام به سامانه پیامک تحویل داده شد.");
          setSmsRevision((value) => value + 1);
        }}
        customerId={id}
        customerName={customer.fullName}
        phone={phoneNumber}
        initialMessage={aiSmsDraft}
      />
    </>
  );
};

export default CustomerProfile;
