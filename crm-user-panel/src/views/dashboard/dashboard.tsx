import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Chart from "react-apexcharts";
import type { ApexOptions } from "apexcharts";
import { useChartPalette } from "../../hooks/useChartPalette";
import { inferenceVolumeOptions } from "./charts/aiAnalyticsCharts";
import ImageWithBasePath from "../../components/image-with-base-path";
import { apiAssetUrl, apiGet, apiPost } from "../../core/api/apiClient";
import { all_routes } from "../../routes/all_routes";
import { leadContact } from "../sales-analytics-module/leads/leadPresentation";
import { customerClassification, convertedLeadCustomer, isConvertedLead } from "../sales-analytics-module/leads/customerClassification";
import type { LeadApiRecord } from "../sales-analytics-module/leads/leadsModal";
import { useSettlementMethods } from "../../hooks/useSettlementMethods";
import { settlementMethodLabel } from "../../utils/settlementMethodLabel";
import AISalesAssistant from "./components/AISalesAssistant";
import SalesQuoteOverview from "./components/SalesQuoteOverview";
import DashboardCalls from "./components/DashboardCalls";
import DashboardSalesFollowUps from "./components/DashboardSalesFollowUps";
import OccasionCalendar from "./components/OccasionCalendar";
import { documentPagePath } from "../../utils/salesDocumentDetails";
import LeadConversionModal from "./components/LeadConversionModal";
import ProvincesSalesMapCard from "./components/ProvincesSalesMapCard";

type CustomerStats = {
  total: number;
  active: number;
  inactive: number;
  customersWithQuotes: number;
  quoteCount: number;
  quoteTotal: number;
  salesTotal: number;
  orderCount: number;
  averageOrderValue: number;
  lastOrderAt: string | null;
};

type CustomerStatsResponse = { success: boolean; data: CustomerStats };

type DashboardSummary = {
  salesTotal: number;
  orderCount: number;
  averageOrderValue: number;
  lastOrderAt: string | null;
  customers: {
    total: number;
    active: number;
    activeRate: number;
  };
  products: {
    total: number;
    available: number;
    active: number;
    lowStock: number;
    outOfStock: number;
  };
};

type QuoteItem = { productId: number; name: string; quantity: number; price: number; unit?: string };
type Quote = {
  id: number;
  customerId: string | null;
  customerName: string;
  customerPhone: string | null;
  quoteDate: string;
  items: QuoteItem[];
  total: number | string;
  settlementMethod: string;
  status: string;
  createdAt: string;
};

type Product = {
  id: number;
  name: string;
  factoryId: number;
  categoryId: number | null;
  imageUrl: string | null;
  available: boolean;
  cashPrice: number | string;
  creditPrice: number | string;
  updatedAt: string;
};

type ProductListResponse = { data: Product[]; total: number; page: number; limit: number; hasMore: boolean };
type NamedCatalogItem = { id: number; name: string; logoUrl?: string | null };
type InventoryRow = { productId: number; quantity: number | string; stockUnit: string };
type InventoryResponse = { data: InventoryRow[]; total: number };
type Announcement = { id: string; title: string; body: string; expiresAt?: string | null; publishedAt?: string | null; createdAt?: string | null };
type AnnouncementList = { items: Announcement[] };

type DashboardSales = {
  basis: "finalized_shipments";
  totalRevenue: number;
  totalQuantity: number;
  totalProducts: number;
  products: Array<{
    productId: number; rank: number; name: string; imageUrl: string | null;
    factoryId: number | null; factoryName: string; unit: string; quantity: number;
    revenue: number; salesShare: number; lastSoldAt: string | null; trend: number[];
    weeklyGrowth?: number | null;
    stock?: Array<{ quantity: number; unit: string }>;
    stockRegistered?: boolean;
  }>;
  factories: Array<{ id: number; rank: number; name: string; revenue: number; quantity: number; salesShare: number }>;
};

const EMPTY_SALES: DashboardSales = { basis: "finalized_shipments", totalRevenue: 0, totalQuantity: 0, totalProducts: 0, products: [], factories: [] };

type DashboardData = {
  stats: CustomerStats;
  summary: DashboardSummary;
  quotes: Quote[];
  products: Product[];
  categories: NamedCatalogItem[];
  factories: NamedCatalogItem[];
  inventory: InventoryRow[];
  announcements: Announcement[];
  sales: DashboardSales;
  salesError: string;
  leads: LeadApiRecord[];
  leadsError: string;
};

const EMPTY_STATS: CustomerStats = {
  total: 0,
  active: 0,
  inactive: 0,
  customersWithQuotes: 0,
  quoteCount: 0,
  quoteTotal: 0,
  salesTotal: 0,
  orderCount: 0,
  averageOrderValue: 0,
  lastOrderAt: null,
};

const EMPTY_SUMMARY: DashboardSummary = {
  salesTotal: 0,
  orderCount: 0,
  averageOrderValue: 0,
  lastOrderAt: null,
  customers: {
    total: 0,
    active: 0,
    activeRate: 0,
  },
  products: {
    total: 0,
    available: 0,
    active: 0,
    lowStock: 0,
    outOfStock: 0,
  },
};

const QUOTE_STATUS_META: Record<string, { label: string; badge: string; icon: string; chip: string; border: string }> = {
  draft: { label: "پیش‌نویس", badge: "badge-neutral", icon: "icon-file", chip: "is-neutral", border: "var(--text-tertiary)" },
  submitted: { label: "ارسال‌شده", badge: "badge-info", icon: "icon-send", chip: "is-info", border: "var(--color-info-500)" },
  financial_approved: { label: "تأیید مالی", badge: "badge-success", icon: "icon-check-check", chip: "is-success", border: "var(--color-success-500)" },
  manager_approved: { label: "تأیید مدیر", badge: "badge-success", icon: "icon-check-check", chip: "is-success", border: "var(--color-success-500)" },
  awaiting_customer: { label: "منتظر مشتری", badge: "badge-warning", icon: "icon-clock-4", chip: "is-warning", border: "var(--color-warning-500)" },
  customer_approved: { label: "تأیید مشتری", badge: "badge-success", icon: "icon-check-check", chip: "is-success", border: "var(--color-success-500)" },
  customer_rejected: { label: "رد مشتری", badge: "badge-danger", icon: "icon-x-circle", chip: "is-danger", border: "var(--color-danger-500)" },
};



const DASHBOARD_QUOTE_SLOT_COUNT = 6;
const DASHBOARD_PRODUCT_SALES_PAGE_SIZE = 5;

const CATEGORY_ICONS = [
  ["badge-solid-primary", "icon-smartphone"],
  ["badge-solid-warning", "icon-shirt"],
  ["badge-solid-info", "icon-sparkles"],
  ["badge-solid-success", "icon-home"],
  ["badge-solid-warning", "icon-trophy"],
  ["badge-solid-neutral", "icon-link"],
] as const;

const FACTORY_COLORS = [
  "bg-[var(--color-primary-500)]",
  "bg-[var(--color-accent-500)]",
  "bg-[var(--color-info-500)]",
  "bg-[var(--color-warning-500)]",
  "bg-[var(--color-success-500)]",
  "bg-[var(--color-danger-500)]",
];

const fa = (value: number) => Number(value || 0).toLocaleString("fa-IR");
const money = (value: number | string) => `${Number(value || 0).toLocaleString("fa-IR")} ریال`;
const compactMoney = (value: number) =>
  `${new Intl.NumberFormat("fa-IR", { notation: "compact", maximumFractionDigits: 1 }).format(Number(value || 0))} ریال`;
const UNIT_LABELS: Record<string, string> = { meter: "متر", kg: "کیلوگرم", ton: "تن", liter: "لیتر" };
const productUnitLabel = (unit: string) => UNIT_LABELS[unit] || unit || "واحد";
const INVENTORY_UNIT_LABELS: Record<string, string> = {
  pallet: "پالت", carton: "کارتن", ton: "تن", kg: "کیلوگرم", meter: "متر", liter: "لیتر",
};
const inventoryLabel = (unit: string) => INVENTORY_UNIT_LABELS[unit] || unit || "واحد";


const formatDate = (value?: string | null) => {
  if (!value) return "بدون تاریخ";
  const date = new Date(value.length === 10 ? `${value}T00:00:00` : value);
  if (Number.isNaN(date.getTime())) return "بدون تاریخ";
  return new Intl.DateTimeFormat("fa-IR", { month: "short", day: "numeric" }).format(date);
};

const relativeDate = (value?: string | null) => {
  if (!value) return "—";
  const time = new Date(value).getTime();
  if (!Number.isFinite(time)) return "—";
  const days = Math.max(0, Math.floor((Date.now() - time) / 86_400_000));
  if (days === 0) return "امروز";
  if (days === 1) return "دیروز";
  return `${fa(days)} روز پیش`;
};

const normalizeProducts = (response: ProductListResponse | Product[]) =>
  Array.isArray(response) ? response : Array.isArray(response?.data) ? response.data : [];

const Dashboard = () => {
  const navigate = useNavigate();
  const [convertingId, setConvertingId] = useState<string | null>(null);
  const [leadToConvert, setLeadToConvert] = useState<LeadApiRecord | null>(null);
  const [leadActionError, setLeadActionError] = useState("");
  const [productSalesPage, setProductSalesPage] = useState(1);
  const { methods: settlementOptions } = useSettlementMethods();
  const palette = useChartPalette();
  const baseOptions = inferenceVolumeOptions(palette);
  const [data, setData] = useState<DashboardData>({
    stats: EMPTY_STATS,
    summary: EMPTY_SUMMARY,
    quotes: [],
    products: [],
    categories: [],
    factories: [],
    inventory: [],
    announcements: [],
    sales: EMPTY_SALES,
    salesError: "",
    leads: [],
    leadsError: "",
  });
  const [, setLoading] = useState(true);
  const [, setError] = useState("");
  const [noticeClock, setNoticeClock] = useState(Date.now());

  // Refresh notices while the dashboard remains open; expire exactly from the ticker.
  useEffect(() => {
    const timer = window.setInterval(() => {
      setNoticeClock(Date.now());
      void apiGet<AnnouncementList>("/announcements/ticker")
        .then(response => setData(current => ({
          ...current, announcements: Array.isArray(response?.items) ? response.items : [],
        })))
        .catch(() => {});
    }, 30000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError("");

    Promise.all([
      apiGet<CustomerStatsResponse>("/customers/stats"),
      apiGet<DashboardSummary>("/panel/dashboard/summary"),
      apiGet<Quote[]>("/sales/quotes"),
      apiGet<ProductListResponse | Product[]>("/catalog/products", { page: 1, limit: 100 }),
      apiGet<NamedCatalogItem[]>("/catalog/product-categories"),
      apiGet<NamedCatalogItem[]>("/catalog/factories"),
      apiGet<InventoryResponse>("/catalog/inventory", { page: 1, limit: 100 }),
      apiGet<AnnouncementList>("/announcements/ticker").catch(() => ({ items: [] as Announcement[] })),
      apiGet<DashboardSales>("/panel/dashboard/product-sales")
        .then(sales => ({ data: sales, error: "" }))
        .catch(() => ({ data: EMPTY_SALES, error: "دریافت آمار فروش ناموفق بود." })),
      apiGet<LeadApiRecord[]>("/leads")
        .then(leads => ({ data: leads, error: "" }))
        .catch(() => ({ data: [] as LeadApiRecord[], error: "دریافت سرنخ‌های فروش ناموفق بود." })),
    ])
      .then(([statsResponse, summary, quotes, productsResponse, categories, factories, inventory, announcements, sales, leads]) => {
        if (cancelled) return;
        setData({
          stats: statsResponse?.data || EMPTY_STATS,
          summary: summary || EMPTY_SUMMARY,
          quotes: Array.isArray(quotes) ? quotes : [],
          products: normalizeProducts(productsResponse),
          categories: Array.isArray(categories) ? categories : [],
          factories: Array.isArray(factories) ? factories : [],
          inventory: Array.isArray(inventory?.data) ? inventory.data : [],
          announcements: Array.isArray(announcements?.items) ? announcements.items : [],
          sales: sales.data?.basis === "finalized_shipments" ? sales.data : EMPTY_SALES,
          salesError: sales.error,
          leads: Array.isArray(leads.data) ? leads.data : [],
          leadsError: leads.error,
        });
      })
      .catch((reason: unknown) => {
        if (!cancelled) setError(reason instanceof Error ? reason.message : "دریافت اطلاعات داشبورد ناموفق بود.");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const derived = useMemo(() => {
    const quotes = data.quotes;
    const productsById = new Map(data.products.map((product) => [product.id, product]));
    const categoriesById = new Map(data.categories.map((category) => [category.id, category.name]));
    const quoteTotal = quotes.reduce((sum, quote) => sum + Number(quote.total || 0), 0);
    const approvedQuotes = quotes.filter((quote) => quote.status === "customer_approved");
    const approvedTotal = approvedQuotes.reduce((sum, quote) => sum + Number(quote.total || 0), 0);
    const approvalRate = quotes.length ? (approvedQuotes.length / quotes.length) * 100 : 0;
    const averageQuote = quotes.length ? quoteTotal / quotes.length : 0;

    const dailyMap = new Map<string, number>();
    quotes.forEach((quote) => {
      const key = quote.quoteDate || quote.createdAt?.slice(0, 10);
      if (!key) return;
      dailyMap.set(key, (dailyMap.get(key) || 0) + Number(quote.total || 0));
    });
    const daily = [...dailyMap.entries()]
      .sort(([a], [b]) => a.localeCompare(b))
      .slice(-14)
      .map(([date, value]) => ({ date, value }));

    const categoryAmounts = new Map<number, number>();
    quotes.forEach((quote) => (quote.items || []).forEach((item) => {
      const product = productsById.get(Number(item.productId));
      if (product?.categoryId) categoryAmounts.set(product.categoryId,
        (categoryAmounts.get(product.categoryId) || 0) + Number(item.quantity || 0) * Number(item.price || 0));
    }));

    const categoryTotal = [...categoryAmounts.values()].reduce((sum, value) => sum + value, 0);
    const categories = [...categoryAmounts.entries()]
      .map(([id, value]) => ({ id, name: categoriesById.get(id) || `دسته ${id}`, value, share: categoryTotal ? (value / categoryTotal) * 100 : 0 }))
      .sort((a, b) => b.value - a.value)
      .slice(0, 6);

    return { quoteTotal, approvedTotal, approvalRate, averageQuote, daily, categories };
  }, [data]);

  // Each inventory record is warehouse-scoped. Aggregate only identical stock units;
  // never add cartons, pallets, kilograms and meters into one misleading number.
  const inventoryByProduct = useMemo(() => {
    const rows = new Map<number, Map<string, number>>();
    data.inventory.forEach(item => {
      const quantity = Number(item.quantity);
      if (!Number.isFinite(quantity)) return;
      const units = rows.get(item.productId) || new Map<string, number>();
      units.set(item.stockUnit, (units.get(item.stockUnit) || 0) + quantity);
      rows.set(item.productId, units);
    });
    return rows;
  }, [data.inventory]);

  const chartDaily = [...derived.daily].reverse();

  const chartOptions: ApexOptions = {
    ...baseOptions,
    xaxis: {
      ...baseOptions.xaxis,
      categories: chartDaily.map((item) => formatDate(item.date)),
      labels: {
        ...baseOptions.xaxis?.labels,
        style: { fontSize: "10.5px" },
      },
    },
    yaxis: {
      opposite: true,
      labels: {
        style: { fontSize: "10.5px" },
        formatter: (value: number) => new Intl.NumberFormat("fa-IR", { notation: "compact", maximumFractionDigits: 1 }).format(value),
      },
    },
    tooltip: {
      ...baseOptions.tooltip,
      shared: false,
      intersect: false,
      custom: ({ series, seriesIndex, dataPointIndex, w }) => {
        const value = Number(series?.[seriesIndex]?.[dataPointIndex] || 0);
        const dateLabel = String(w?.globals?.categoryLabels?.[dataPointIndex] || w?.globals?.labels?.[dataPointIndex] || "");

        return `
          <div dir="rtl" style="min-width:230px;padding:10px 12px;text-align:right;direction:rtl">
            <div style="font-weight:700;margin-bottom:10px;white-space:nowrap">${dateLabel}</div>
            <div style="display:flex;direction:ltr;align-items:center;justify-content:space-between;gap:18px">
              <span dir="rtl" style="font-weight:700;white-space:nowrap;text-align:left">${money(value)}</span>
              <span dir="rtl" style="display:flex;align-items:center;gap:8px;white-space:nowrap;text-align:right">
                <span style="display:inline-block;width:9px;height:9px;border-radius:999px;background:var(--color-primary-500);flex:0 0 auto"></span>
                <span>ارزش پیش‌فاکتور</span>
              </span>
            </div>
          </div>
        `;
      },
    },
  };

  const announcements = data.announcements.filter((announcement, index, items) =>
    (!announcement.expiresAt || new Date(announcement.expiresAt).getTime() > noticeClock) &&
    items.findIndex(item => item.id === announcement.id) === index,
  );
  const dashboardQuotes = [...data.quotes]
    .sort((a, b) => {
      const aTime = new Date(a.createdAt || a.quoteDate || 0).getTime();
      const bTime = new Date(b.createdAt || b.quoteDate || 0).getTime();
      return bTime - aTime;
    })
    .slice(0, DASHBOARD_QUOTE_SLOT_COUNT);
  const activeRatio = data.summary.customers.activeRate;
  const recentLeads = [...data.leads]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 5);

  // Limit the dashboard ranking to ten products and render at most five rows per page.
  const topSellingProducts = data.sales.products.slice(0, 10);
  const productSalesPageCount = Math.max(1, Math.ceil(topSellingProducts.length / DASHBOARD_PRODUCT_SALES_PAGE_SIZE));
  const currentProductSalesPage = Math.min(productSalesPage, productSalesPageCount);
  const productSalesStart = (currentProductSalesPage - 1) * DASHBOARD_PRODUCT_SALES_PAGE_SIZE;
  const visibleTopSellingProducts = topSellingProducts.slice(productSalesStart, productSalesStart + DASHBOARD_PRODUCT_SALES_PAGE_SIZE);

  const convertLead = async (lead: LeadApiRecord) => {
    if (convertingId || leadToConvert?.id !== lead.id) return;
    setLeadActionError("");
    setConvertingId(lead.id);
    try {
      const result = await apiPost<{ success: boolean; customerId: string }>(`/leads/${lead.id}/convert`);
      if (!result.success || !result.customerId) throw new Error("تبدیل سرنخ به مشتری انجام نشد.");
      setLeadToConvert(null);
      navigate(`${all_routes.customerProfile}/${result.customerId}`);
    } catch (reason) {
      setLeadActionError(reason instanceof Error ? reason.message : "تبدیل سرنخ ناموفق بود.");
    } finally {
      setConvertingId(null);
    }
  };

  return (
    <>
    <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full" aria-label="Dashboard">
      <div className="animate-rise-in font-sans">
        <div dir="rtl" className="surface-card overflow-hidden !p-0 relative text-right">
          <div className="flex items-center gap-2 pr-3 pl-2 py-2 shrink-0 absolute inset-y-0 right-0 z-10" style={{ background: "linear-gradient(270deg, var(--surface-raised) 65%, transparent)" }}>
            <span className="relative flex size-2"><span className="absolute inline-flex h-full w-full rounded-full opacity-75 animate-ping u-background-color-danger-500" /><span className="relative inline-flex rounded-full size-2 u-background-color-danger-500" /></span>
            <span className="text-[10px] font-bold uppercase tracking-wide u-color-text-tertiary">پیام مدیر</span>
          </div>
          <div className={`ticker-track flex min-h-9 items-center justify-start gap-6 py-2.5 pr-24 pl-4 whitespace-nowrap text-right ${announcements.length > 0 ? "[animation:ticker-scroll_32s_linear_infinite_reverse]" : ""}`}>
            {announcements.length > 0 ? announcements.map((announcement) => (
              <span key={announcement.id} className="flex items-center gap-1.5 text-[11.5px]">
                <span className="font-semibold">{announcement.body || announcement.title}</span>
                <span className="u-color-text-tertiary">اطلاعیه</span>
                <span className="u-color-color-success-600">{relativeDate(announcement.publishedAt || announcement.createdAt)}</span>
              </span>
            )) : (
              <span className="text-[11.5px] u-color-text-tertiary" role="status">در حال حاضر اطلاعیه‌ای وجود ندارد</span>
            )}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="contents">
        <article className="surface-card is-interactive p-4 flex flex-col min-h-[150px]"><div className="flex items-center justify-between gap-2"><span className="grid place-items-center size-9 rounded-lg badge-solid-primary"><i className="icon-dollar-sign text-[16px]" /></span></div><p className="text-[10.5px] u-color-text-tertiary mt-3">درآمد</p><p className="font-display font-extrabold text-[22px] leading-none mt-0.5">{compactMoney(data.summary.salesTotal)}</p><div className="flex items-center justify-between mt-auto pt-3 text-[10.5px] u-color-text-tertiary"><span>مشتریان فعال</span><span>{fa(data.summary.customers.active)} از {fa(data.summary.customers.total)}</span></div></article>
        <article className="surface-card is-interactive p-4 flex flex-col min-h-[150px]"><div className="flex items-center justify-between gap-2"><span className="grid place-items-center size-9 rounded-lg badge-solid-info"><i className="icon-shopping-cart text-[16px]" /></span></div><p className="text-[10.5px] u-color-text-tertiary mt-3">سفارش‌ها</p><p className="font-display font-extrabold text-[22px] leading-none mt-0.5">{fa(data.summary.orderCount)}</p><div className="flex items-center justify-between mt-auto pt-3 text-[10.5px] u-color-text-tertiary"><span>آخرین سفارش</span><span>{formatDate(data.summary.lastOrderAt)}</span></div></article>
        <article className="surface-card is-interactive p-4 flex flex-col min-h-[150px]"><div className="flex items-center justify-between gap-2"><span className="grid place-items-center size-9 rounded-lg badge-solid-warning"><i className="icon-receipt text-[16px]" /></span></div><p className="text-[10.5px] u-color-text-tertiary mt-3">میانگین ارزش سفارش</p><p className="font-display font-extrabold text-[22px] leading-none mt-0.5">{compactMoney(data.summary.averageOrderValue)}</p><div className="flex items-center justify-between mt-auto pt-3 text-[10.5px] u-color-text-tertiary"><span>نرخ مشتری فعال</span><span>{activeRatio.toLocaleString("fa-IR", { maximumFractionDigits: 1 })}٪</span></div></article>
        <article className="surface-card is-interactive p-4 flex flex-col min-h-[150px]"><div className="flex items-center justify-between gap-2"><span className="grid place-items-center size-9 rounded-lg badge-solid-neutral"><i className="icon-package text-[16px]" /></span></div><p className="text-[10.5px] u-color-text-tertiary mt-3">محصولات</p><p className="font-display font-extrabold text-[22px] leading-none mt-0.5">{fa(data.summary.products.total)}</p><div className="flex items-center justify-between mt-auto pt-3 text-[10.5px] u-color-text-tertiary"><span>کم‌موجودی {fa(data.summary.products.lowStock)}</span><span>ناموجود {fa(data.summary.products.outOfStock)}</span></div></article>
        </div>
      </div>

      <SalesQuoteOverview quotes={data.quotes} customers={data.stats.total} metricsOnly />

      <div className="grid grid-cols-12 items-stretch gap-4">
        <div className="col-span-12 xl:col-span-4 min-w-0"><SalesQuoteOverview quotes={data.quotes} customers={data.stats.total} hideMetrics /></div>
        <div className="col-span-12 xl:col-span-3 min-w-0"><DashboardSalesFollowUps /></div>
        <div className="col-span-12 xl:col-span-5 min-w-0"><AISalesAssistant /></div>
      </div>

      <div className="grid grid-cols-12 gap-4 items-stretch">
        <section className="surface-card p-4 lg:p-5 animate-rise-in col-span-12 lg:col-span-4 h-full flex flex-col min-w-0">
          <div className="flex items-center justify-between gap-3 mb-4">
            <div className="flex items-center gap-2.5"><span className="grid place-items-center size-9 rounded-lg badge-solid-primary"><i className="icon-target text-[16px]" /></span><h2 className="font-display font-bold text-[14px]">سرنخ‌های فروش</h2></div>
            <Link to={all_routes.leads} className="btn btn-outline btn-sm !text-[11px]">مشاهده همه</Link>
          </div>
          {data.leadsError && <p role="alert" className="text-[11px] mb-3 u-color-color-danger-600">{data.leadsError}</p>}
          <div className="flex flex-1 flex-col gap-2.5">
            {recentLeads.length ? recentLeads.map((lead, index) => {
              const name = leadContact(lead).name || lead.title;
              const score = Math.max(0, Math.min(100, Number(lead.score || 0)));
              const converted = isConvertedLead(lead);
              const customer = convertedLeadCustomer(lead);
              return <div key={lead.id} className={`rounded-lg border p-2.5 u-border-color-border-subtle ${index === 0 ? "u-background-surface-sunken" : ""}`}>
                <div className="flex items-center gap-2 min-w-0"><span className={`grid place-items-center size-6 shrink-0 rounded-full ${index === 0 ? "badge-solid-primary" : "bg-sunken"} text-[10px]`}>{fa(index + 1)}</span><span className="text-[12px] font-semibold truncate flex-1" title={name}>{name}</span><span className="text-[10px] shrink-0 u-color-text-tertiary">{fa(score)}٪ امتیاز</span></div>
                <div className="h-1.5 rounded-full bg-sunken mt-2 overflow-hidden"><div className="h-full rounded-full u-background-color-primary-500" style={{ width: `${score}%` }} /></div>
                <div className="flex flex-wrap items-center justify-between gap-1.5 mt-2.5"><span className="text-[10px] u-color-text-tertiary truncate">{lead.industry?.name || "نوع مشتری نامشخص"}</span><span className="flex gap-1.5">
                  <Link to={`${all_routes.leadView}/${lead.id}`} className="btn btn-outline btn-sm !px-2 !py-1 !text-[10px]">جزئیات</Link>
                  {converted ? (
                    customer ? (
                      <Link to={`${all_routes.customerProfile}/${customer.id}`} className="badge-soft badge-success !px-2 !py-1 !text-[10px] whitespace-nowrap" title="مشاهده پرونده مشتری">مشتری: {customerClassification(customer)}</Link>
                    ) : (
                      <Link to={`${all_routes.customerProfile}/${lead.customerId}`} className="badge-soft badge-success !px-2 !py-1 !text-[10px] whitespace-nowrap" title="مشاهده پرونده مشتری">تبدیل‌شده</Link>
                    )
                  ) : (
                    <button type="button" disabled={convertingId !== null} onClick={() => { setLeadActionError(""); setLeadToConvert(lead); }} className="btn btn-primary btn-sm !px-2 !py-1 !text-[10px]">{convertingId === lead.id ? "در حال تبدیل..." : "تبدیل به مشتری"}</button>
                  )}
                </span></div>
              </div>;
            }) : <div className="flex flex-1 items-center justify-center p-6 text-[11.5px] u-color-text-tertiary">سرنخی برای نمایش وجود ندارد.</div>}
          </div>
          <div className="grid grid-cols-2 gap-2.5 mt-auto pt-4"><div className="rounded-lg p-2 text-center u-background-surface-sunken"><p className="text-[10px] u-color-text-tertiary">کل سرنخ‌ها</p><p className="text-[12px] font-semibold mt-1">{fa(data.leads.length)}</p></div><div className="rounded-lg p-2 text-center u-background-surface-sunken"><p className="text-[10px] u-color-text-tertiary">سرنخ‌های باز</p><p className="text-[12px] font-semibold mt-1">{fa(data.leads.filter(lead => lead.boardStage !== "closed" && lead.boardStage !== "lost").length)}</p></div></div>
        </section>
        <div className="hidden" aria-hidden="true"><DashboardSalesFollowUps /></div>

        <section className="surface-card !p-0 overflow-hidden animate-rise-in col-span-12 lg:col-span-4 h-full flex flex-col">
          <div className="p-3.5 border-b flex items-center justify-between u-border-color-border-subtle"><h2 className="text-[13.5px] font-display font-bold">پیش‌فاکتورها</h2><span className="text-[11px] u-color-text-tertiary">نمایش {fa(dashboardQuotes.length)} از {fa(data.quotes.length)}</span></div>
          <div className="divide-y divide-[var(--border-subtle)] flex flex-1 flex-col lg:grid lg:grid-rows-6 lg:min-h-[432px]">
            {dashboardQuotes.length ? Array.from({ length: DASHBOARD_QUOTE_SLOT_COUNT }, (_, index) => {
              const quote = dashboardQuotes[index];

              if (!quote) {
                return <div key={`quote-slot-${index}`} className="hidden lg:block" aria-hidden="true" />;
              }

              const status = QUOTE_STATUS_META[quote.status] || QUOTE_STATUS_META.draft;
              return (
                <div key={quote.id} className={`invoice-row w-full min-h-[72px] lg:min-h-0 text-start p-3.5 flex items-center gap-3${index === 0 ? " u-background-surface-sunken" : ""}`} style={index === 0 ? { borderInlineStart: `3px solid ${status.border}` } : undefined}>
                  <span className={`icon-chip ${status.chip} size-9 shrink-0`}><i className={`${status.icon} text-[15px]`} /></span>
                  <span className="block flex-1 min-w-0"><span className="flex items-center justify-between gap-2"><span className="block text-[12.5px] font-semibold truncate">QT-{fa(quote.id)}</span><span className="text-[12px] font-display font-bold shrink-0">{compactMoney(Number(quote.total || 0))}</span></span><span className="block text-[11.5px] mt-0.5 u-color-text-tertiary truncate">{quote.customerName || "بدون نام"} · {formatDate(quote.quoteDate)}</span><span className="flex flex-wrap items-center gap-1.5 mt-1.5"><span className={`badge-soft ${status.badge} !text-[9.5px]`}>{status.label}</span><span className="text-[10px] u-color-text-tertiary">· {fa((quote.items || []).reduce((sum, item) => sum + Number(item.quantity || 0), 0))} متر · {settlementMethodLabel(quote.settlementMethod, settlementOptions)}</span><Link to={documentPagePath("quote", quote.id)} className="btn btn-outline btn-sm ms-auto !text-[10px] !px-2 !py-1 whitespace-nowrap" aria-label={`مشاهده جزئیات پیش‌فاکتور ${fa(quote.id)}`}>مشاهده جزئیات</Link></span></span>
                </div>
              );
            }) : <div className="flex flex-1 lg:row-span-6 items-center justify-center p-6 text-[11.5px] u-color-text-tertiary">پیش‌فاکتوری ثبت نشده است.</div>}
          </div>
        </section>

        <div className="col-span-12 lg:col-span-4 min-w-0 h-full"><OccasionCalendar /></div>
      </div>

      <div className="grid grid-cols-12 gap-4 items-stretch">
        <section className="surface-card p-4 lg:p-5 animate-rise-in col-span-12 xl:col-span-6 min-w-0">
          <div className="flex items-center justify-between gap-3 mb-4"><h2 className="font-display font-bold text-[14px]">آمار فروش</h2><span className="badge-soft badge-neutral">نمودار: روند پیش‌فاکتور</span></div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-4 mb-4 border-y border-[var(--border-subtle)] text-center">
            <div><p className="text-[11px] u-color-text-tertiary">فروش</p><p className="font-semibold text-[13px] mt-2">{compactMoney(data.summary.salesTotal)}</p></div>
            <div><p className="text-[11px] u-color-text-tertiary">سفارش‌ها</p><p className="font-semibold text-[13px] mt-2">{fa(data.summary.orderCount)}</p></div>
            <div><p className="text-[11px] u-color-text-tertiary">پیش‌فاکتورها</p><p className="font-semibold text-[13px] mt-2">{fa(data.quotes.length)}</p></div>
            <div><p className="text-[11px] u-color-text-tertiary">میانگین سفارش</p><p className="font-semibold text-[13px] mt-2">{compactMoney(data.summary.averageOrderValue)}</p></div>
          </div>
          <div dir="rtl" className="text-right" style={{ direction: "rtl", textAlign: "right" }}>
            <Chart type="bar" height={260} options={chartOptions} series={[{ name: "ارزش پیش‌فاکتور", data: chartDaily.map((item) => item.value) }]} />
          </div>
        </section>

        <ProvincesSalesMapCard />
      </div>

      <DashboardCalls />

      <div className="grid grid-cols-12 gap-4">
        <section className="surface-card p-4 lg:p-5 animate-rise-in overflow-hidden col-span-12 lg:col-span-8 xl:col-span-6 min-w-0">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-3"><h2 className="font-display font-bold text-[15px]">۱۰ کالای پرفروش من</h2><span className="text-[11px] font-semibold u-color-color-primary-600">بر اساس فروش قطعی و بارگیری نهایی</span></div>
          {data.salesError && <p role="alert" className="text-[11px] mb-2 u-color-color-danger-600">{data.salesError}</p>}
          <div className="overflow-x-auto scroll-thin"><table className="data-table w-full min-w-[640px]"><thead><tr><th>رتبه / محصول</th><th>مقدار فروش</th><th>سهم از فروش</th><th>رشد هفتگی</th><th>موجودی</th></tr></thead><tbody>
            {topSellingProducts.length ? visibleTopSellingProducts.map((row) => {
              const stocks = row.stock || [...(inventoryByProduct.get(row.productId) || new Map<string, number>())]
                .map(([unit, quantity]) => ({ unit, quantity }));
              const positiveStock = stocks.filter(stock => Number(stock.quantity) > 0);
              const hasInventoryRecord = row.stockRegistered ?? inventoryByProduct.has(row.productId);
              return (
              <tr key={row.productId}>
                <td><span className="flex items-center gap-2"><span className="grid place-items-center size-6 rounded-full badge-solid-primary text-[10px] shrink-0">{fa(row.rank)}</span><span className="grid place-items-center size-8 rounded-lg overflow-hidden u-background-surface-sunken shrink-0">{row.imageUrl ? <ImageWithBasePath src={apiAssetUrl(row.imageUrl)} alt={row.name} className="w-full h-full object-cover" /> : <i className="icon-package text-[14px] u-color-text-tertiary" />}</span><span className="min-w-0"><span className="block font-medium text-[12px]">{row.name}</span><span className="block text-[10px] u-color-text-tertiary">{row.factoryName} · {compactMoney(row.revenue)}</span></span></span></td>
                <td className="font-semibold whitespace-nowrap">{fa(row.quantity)} {productUnitLabel(row.unit)}</td>
                <td><span className="font-semibold">{row.salesShare.toLocaleString("fa-IR", { maximumFractionDigits: 1 })}٪</span><div className="h-1 rounded-full bg-sunken mt-1 min-w-[70px]"><div className="h-full rounded-full u-background-color-primary-500" style={{ width: `${Math.max(0, Math.min(100, row.salesShare))}%` }} /></div></td>
                <td className="whitespace-nowrap" title="تغییر مقدار فروش قطعی ۷ روز اخیر نسبت به ۷ روز قبل">
                  <span className={`badge-soft ${row.weeklyGrowth === null || row.weeklyGrowth === undefined ? "badge-neutral" : row.weeklyGrowth >= 0 ? "badge-success" : "badge-danger"}`}>
                    {row.weeklyGrowth === undefined || row.weeklyGrowth === null
                      ? "—" : `${row.weeklyGrowth > 0 ? "+" : ""}${row.weeklyGrowth.toLocaleString("fa-IR", { maximumFractionDigits: 1 })}٪`}
                  </span>
                </td>
                <td className="whitespace-nowrap">
                  <span className={`badge-soft ${positiveStock.length ? "badge-success" : hasInventoryRecord ? "badge-danger" : "badge-neutral"}`}
                    title="موجودی ثبت‌شده در تمام انبارها">
                    ● {positiveStock.length
                      ? positiveStock.map(stock => `${fa(stock.quantity)} ${inventoryLabel(stock.unit)}`).join("، ")
                      : hasInventoryRecord ? "ناموجود" : "موجودی ثبت نشده"}
                  </span>
                </td>
              </tr>
              );
            }) : <tr><td colSpan={5} className="text-center u-color-text-tertiary">هنوز فروش نهایی‌شده‌ای برای رتبه‌بندی کالاها ثبت نشده است.</td></tr>}
          </tbody></table></div>
          {productSalesPageCount > 1 && (
            <nav className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-3" aria-label="صفحه‌بندی کالاهای پرفروش">
              <span className="text-[11px] u-color-text-tertiary">
                نمایش {fa(productSalesStart + 1)} تا {fa(Math.min(productSalesStart + DASHBOARD_PRODUCT_SALES_PAGE_SIZE, topSellingProducts.length))} از {fa(topSellingProducts.length)} کالا
              </span>
              <div className="flex items-center gap-1" dir="rtl">
                <button type="button" className="btn btn-outline btn-sm !px-2 disabled:opacity-40 disabled:cursor-not-allowed"
                  onClick={() => setProductSalesPage(current => Math.max(1, current - 1))}
                  disabled={currentProductSalesPage === 1} aria-label="صفحه قبل">
                  <i className="icon-chevron-right text-[13px]" aria-hidden="true" /> قبلی
                </button>
                {Array.from({ length: productSalesPageCount }, (_, index) => {
                  const page = index + 1;
                  return (
                    <button key={page} type="button" onClick={() => setProductSalesPage(page)}
                      className={`grid place-items-center size-8 rounded-lg text-[12px] font-semibold ${currentProductSalesPage === page ? "badge-solid-primary" : "btn btn-outline"}`}
                      aria-label={`صفحه ${fa(page)}`} aria-current={currentProductSalesPage === page ? "page" : undefined}>
                      {fa(page)}
                    </button>
                  );
                })}
                <button type="button" className="btn btn-outline btn-sm !px-2 disabled:opacity-40 disabled:cursor-not-allowed"
                  onClick={() => setProductSalesPage(current => Math.min(productSalesPageCount, current + 1))}
                  disabled={currentProductSalesPage === productSalesPageCount} aria-label="صفحه بعد">
                  بعدی <i className="icon-chevron-left text-[13px]" aria-hidden="true" />
                </button>
              </div>
            </nav>
          )}
          <p className="mt-3 text-[10.5px] u-color-text-tertiary">سهم هر کاشی از مجموع ارزش اقلام فروش قطعی محاسبه شده است؛ پیش‌فاکتورهای بارگیری‌نشده محاسبه نمی‌شوند.</p>
        </section>

        <section className="surface-card p-4 lg:p-5 animate-rise-in col-span-12 lg:col-span-4 xl:col-span-3 min-w-0">
          <div className="flex items-center gap-2.5 mb-4"><span className="grid place-items-center size-9 rounded-lg badge-solid-primary"><i className="icon-building-2 text-[16px]" /></span><h2 className="font-display font-bold text-[15px]">سهم فروش کارخانه‌ها</h2></div>
          <div className="overflow-x-auto scroll-thin"><table className="data-table w-full min-w-[260px]"><thead><tr><th>کارخانه</th><th>ارزش فروش</th><th>سهم</th></tr></thead><tbody>
            {data.sales.factories.length ? data.sales.factories.map((factory) => <tr key={factory.id}>
              <td><span className="text-[11.5px] font-semibold">{factory.name}</span></td>
              <td className="whitespace-nowrap text-[11px]">{compactMoney(factory.revenue)}</td>
              <td className="whitespace-nowrap"><span className="text-[11px] font-semibold">{factory.salesShare.toLocaleString("fa-IR", { maximumFractionDigits: 1 })}٪</span><div className="h-1 rounded-full bg-sunken mt-1"><div className={`h-full rounded-full ${FACTORY_COLORS[(factory.rank - 1) % FACTORY_COLORS.length]}`} style={{ width: `${Math.max(0, Math.min(100, factory.salesShare))}%` }} /></div></td>
            </tr>) : <tr><td colSpan={3} className="u-color-text-tertiary text-center">فروشی برای کارخانه‌ها ثبت نشده است.</td></tr>}
          </tbody></table></div>
          <p className="mt-3 text-[10.5px] u-color-text-tertiary">درصد کارخانه از مجموع ارزش فروش تمام محصولات محاسبه می‌شود.</p>
        </section>

        <section className="surface-card p-4 lg:p-5 animate-rise-in col-span-12 xl:col-span-3 min-w-0">
          <h2 className="font-display font-bold text-[14px]">سهم دسته‌بندی‌ها از پیش‌فاکتورها</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-2 gap-3 mt-4">
            {derived.categories.length ? derived.categories.map((category, index) => {
              const [badge, icon] = CATEGORY_ICONS[index % CATEGORY_ICONS.length];
              return <div key={category.id} className="rounded-lg p-3 u-background-surface-sunken"><span className={`grid place-items-center size-8 rounded-lg ${badge}`}><i className={`${icon} text-[15px]`} /></span><p className="text-[11px] mt-3 u-color-text-tertiary">{category.name}</p><p className="font-display font-bold text-[20px] mt-0.5">{category.share.toLocaleString("fa-IR", { maximumFractionDigits: 1 })}٪</p><p className="text-[11px] u-color-text-tertiary">{compactMoney(category.value)}</p></div>;
            }) : <div className="col-span-full rounded-lg p-4 text-center text-[11.5px] u-background-surface-sunken u-color-text-tertiary">داده دسته‌بندی موجود نیست.</div>}
          </div>
        </section>
      </div>
    </main>
    <LeadConversionModal
      lead={leadToConvert}
      busy={convertingId !== null}
      error={leadActionError}
      onClose={() => { if (!convertingId) { setLeadToConvert(null); setLeadActionError(""); } }}
      onConfirm={() => { if (leadToConvert) void convertLead(leadToConvert); }}
    />
  </>
  );
};

export default Dashboard;
