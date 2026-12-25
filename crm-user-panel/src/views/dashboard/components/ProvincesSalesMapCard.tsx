import { useEffect, useMemo, useRef, useState } from "react";
import { IranMap } from "react-iran-map";
import { Link } from "react-router-dom";
import { apiGet } from "../../../core/api/apiClient";
import { provinceSalesTargetText } from "../../../utils/provinceSalesTarget";
import { all_routes } from "../../../routes/all_routes";
import type { ProvinceQuote } from "./RecentProvinceQuotesCard";
import type { SalesConversion } from "./ProvinceSalesConversionCard";
import ProvinceWeeklyHotspots from "./ProvinceWeeklyHotspots";
import { WEEKLY_PROVINCE_STATUS, type WeeklyProvinceStatus } from "../../../core/data/provinceWeeklyStatus";

type LastEvent = { user: string; at: string } | null;
type ProvinceStats = {
  province: string;
  name: string;
  customerCount: number;
  monthRevenue: number;
  monthlyTargetRial?: number | null;
  salesShare: number;
  hasActivity: boolean;
  weeklyStatus?: WeeklyProvinceStatus;
  lastFollowUp: LastEvent;
  lastSale: LastEvent;
  salesConversion?: SalesConversion;
  recentQuotes?: ProvinceQuote[];
  opportunities?: { id: string; title: string; customer: string; stage: string; estimatedValue: number | null; probability: number | null; nextFollowUpAt: string | null }[];
  purchaseTrend?: { date: string; label: string; revenue: number; salesShare?: number }[];
  activeCustomerCount?: number;
  activeCustomers?: { id: string; name: string; monthRevenue: number; salesShare: number }[];
  inactiveCustomerCount?: number;
  inactiveCustomers?: { id: string; name: string; city: string | null; phone: string | null; updatedAt: string }[];
  topProducts?: { design: string; size: string; unit: string; quantity: number; revenue: number; salesShare: number }[];
};
export type ProvincesResponse = {
  targetMonth?: string;
  basis: string;
  monthRevenue: number;
  provinces: ProvinceStats[];
};

const money = (value: number) => `${Number(value || 0).toLocaleString("fa-IR")} ریال`;
const count = (value: number) => Number(value || 0).toLocaleString("fa-IR");
const percent = (value: number) => `${Number(value || 0).toLocaleString("fa-IR", { maximumFractionDigits: 1 })}٪`;
const formatDate = (value: string) => {
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? "—"
    : new Intl.DateTimeFormat("fa-IR-u-ca-persian", {
        timeZone: "Asia/Tehran", year: "numeric", month: "long", day: "numeric",
      }).format(date);
};

function LastEventRow({ label, event, icon }: { label: string; event: LastEvent; icon: string }) {
  return (
    <div className="flex min-w-0 items-center gap-2.5 text-start">
      <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-[rgba(24,127,101,0.08)] text-[#187f65]">
        <i className={`${icon} text-[14px]`} aria-hidden="true" />
      </span>
      <div className="min-w-0">
        <p className="text-[10.5px] text-[var(--text-tertiary)]">{label}</p>
        {event ? (
          <p className="mt-0.5 truncate text-[11.5px] font-semibold text-[var(--text-primary)]" title={`${event.user} · ${formatDate(event.at)}`}>
            {event.user} <span className="font-normal text-[var(--text-secondary)]">· {formatDate(event.at)}</span>
          </p>
        ) : (
          <p className="mt-0.5 text-[11.5px] text-[var(--text-secondary)]">ثبت نشده</p>
        )}
      </div>
    </div>
  );
}

export default function ProvincesSalesMapCard({ className = "" }: { className?: string }) {
  const [response, setResponse] = useState<ProvincesResponse | null>(null);
  const [selectedKey, setSelectedKey] = useState<string>("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const mapContainer = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let alive = true;
    apiGet<ProvincesResponse>("/panel/dashboard/provinces")
      .then((result) => {
        if (!alive) return;
        if (!Array.isArray(result?.provinces)) throw new Error("پاسخ آمار استان‌ها معتبر نیست.");
        setResponse(result);
        setSelectedKey((current) => current || result.provinces.find((province) => province.hasActivity || Number(province.customerCount || 0) > 0)?.province || "");
      })
      .catch((cause: unknown) => {
        if (alive) setError(cause instanceof Error ? cause.message : "دریافت آمار استانی ناموفق بود.");
      })
      .finally(() => { if (alive) setLoading(false); });
    return () => { alive = false; };
  }, []);

  const data = useMemo(() => {
    const result: Record<string, number> = {};
    for (const row of response?.provinces || []) result[row.province] = 0;
    return result;
  }, [response]);

  const selected = response?.provinces.find((row) => row.province === selectedKey) || null;
  const activeCount = response?.provinces.filter((row) => row.weeklyStatus === "sale").length || 0;
  const selectedStatus = selected?.weeklyStatus ? WEEKLY_PROVINCE_STATUS[selected.weeklyStatus] : null;
  const metricValues = [
    { label: "فروش این ماه", value: selected ? money(selected.monthRevenue) : "—", icon: "icon-wallet" },
    { label: "تعداد مشتریان", value: selected ? `${count(selected.customerCount)} مشتری` : "—", icon: "icon-users" },
    { label: "سهم از کل فروش", value: selected ? percent(selected.salesShare) : "—", icon: "icon-chart-pie" },
  ];

  return (
    <section className={`surface-card animate-rise-in col-span-12 min-w-0 !p-0 xl:col-span-6 ${className}`} dir="rtl">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] px-4 py-3.5 lg:px-5">
        <div className="min-w-0">
          <h2 className="font-display text-[14px] font-bold text-[var(--text-primary)]">بازاریابی و فروش براساس استان</h2>
          <p className="mt-1 text-[10.5px] text-[var(--text-tertiary)]">برای مشاهده وضعیت، روی استان موردنظر کلیک کنید</p>
        </div>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-[10px] text-[var(--text-secondary)]" aria-label="راهنمای رنگ‌های نقشه">
          {Object.entries(WEEKLY_PROVINCE_STATUS).map(([key, status]) => <span key={key} className="inline-flex items-center gap-1.5"><span className="size-2 rounded-full" style={{ background: status.color }} />{status.label}</span>)}
          <span className="text-[9px] text-[var(--text-tertiary)]">از شنبه · قرمز: خریدی ثبت نشده</span>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 p-3 sm:p-4 xl:grid-cols-[minmax(0,1.18fr)_minmax(0,0.82fr)] xl:items-stretch" dir="rtl">
        <div className="province-sales-map relative flex min-h-[278px] min-w-0 items-center justify-center overflow-hidden rounded-xl bg-[#f7f9f8] px-2 py-2 dark:bg-[var(--surface-sunken)] xl:min-h-[320px]">
          {loading ? (
            <div className="flex items-center gap-2 text-[12px] text-[var(--text-secondary)]" role="status">
              <i className="icon-loader-circle animate-spin text-[#187f65]" aria-hidden="true" /> در حال بارگذاری نقشه…
            </div>
          ) : error ? (
            <div role="alert" className="px-4 text-center text-[12px] text-[var(--color-danger-600)]">{error}</div>
          ) : (
            <div ref={mapContainer} className="relative mx-auto flex w-full max-w-[680px] items-center justify-center [&_svg]:!h-auto [&_svg]:!w-full [&_svg]:!max-w-full [&_svg_path]:cursor-pointer">
              <IranMap
                key={selectedKey}
                data={data}
                width={680}
                textColor="#263849"
                colorRange="24, 127, 101"
                deactiveProvinceColor="#d6dce0"
                selectedProvinceColor="#22b8e6"
                defaultSelectedProvince={selectedKey}
                selectProvinceHandler={(province: string | { name?: string; faName?: string }) => {
                  const key = typeof province === "string" ? province : province.name || province.faName;
                  const match = response?.provinces.find((row) => row.province === key || row.name === key);
                  if (match) setSelectedKey(match.province);
                }}
                tooltipTitle="وضعیت: "
              />
              {response && <ProvinceWeeklyHotspots container={mapContainer} provinces={response.provinces} selectedKey={selectedKey} onSelect={setSelectedKey} />}
            </div>
          )}
          {!loading && !error && (
            <div className="pointer-events-none absolute bottom-2 left-2 rounded-lg bg-white/90 px-2 py-1 text-[10px] text-[var(--text-secondary)] shadow-sm">
              {count(activeCount)} استان با فروش موفق این هفته
            </div>
          )}
        </div>

        <div className="flex min-w-0 flex-col rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-raised)] p-3 text-start">
          <div className="flex flex-wrap items-center gap-2 border-b border-[var(--border-subtle)] pb-2.5">
            <div className="flex w-full min-w-0 items-center gap-2">
              <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-[rgba(24,127,101,0.09)] text-[#187f65]"><i className="icon-map-pin text-[13px]" aria-hidden="true" /></span>
              <div className="min-w-0" aria-live="polite">
                <h3 className="break-words text-[14px] font-bold leading-6 text-[var(--text-primary)]">{selected ? `استان ${selected.name}` : loading ? "در حال دریافت استان…" : "استان را از نقشه انتخاب کنید"}</h3>
              </div>
            </div>
            {selectedStatus && <span className="rounded-full px-2 py-1 text-[9px] font-semibold" style={{ color: selectedStatus.color, background: selectedStatus.background }}>{selectedStatus.label}</span>}
          </div>

          <div className="mt-3 grid grid-cols-2 gap-2">
            <div dir="rtl" className="min-w-0 rounded-lg bg-[var(--surface-sunken)] p-2.5 !text-start">
              <p className="w-full !text-start text-[10px] text-[var(--text-tertiary)]">فروش این ماه</p>
              <p className="mt-1 w-full truncate !text-start text-[12px] font-bold tabular-nums text-[var(--text-primary)]" title={metricValues[0].value}>{metricValues[0].value}</p>
            </div>
            <div dir="rtl" className="min-w-0 rounded-lg bg-[var(--surface-sunken)] p-2.5 !text-start">
              <p className="w-full !text-start text-[10px] text-[var(--text-tertiary)]">تعداد مشتریان</p>
              <p className="mt-1 w-full truncate !text-start text-[12px] font-bold tabular-nums text-[var(--text-primary)]" title={metricValues[1].value}>{metricValues[1].value}</p>
            </div>
            <div className="col-span-2 flex items-center justify-between gap-2 rounded-lg bg-[var(--surface-sunken)] px-2.5 py-2">
              <p className="text-[10.5px] text-[var(--text-tertiary)]">سهم از کل فروش</p>
              <p className="text-[12px] font-bold tabular-nums text-[var(--text-primary)]">{metricValues[2].value}</p>
            </div>
          </div>

          <div className="mt-3 min-w-0 rounded-lg border border-[var(--border-subtle)] bg-[var(--surface-sunken)] px-2.5 py-2" aria-live="polite">
            <p className="break-words text-[12px] font-semibold leading-6 text-[var(--text-primary)]">
              {selected ? provinceSalesTargetText(selected.name, selected.monthlyTargetRial) : "هدف فروش: —"}
            </p>
            {response?.targetMonth && <p className="mt-1 text-[10px] text-[var(--text-tertiary)]">ماه شمسی {response.targetMonth.replace('-', '/').replace(/\d/g, digit => '۰۱۲۳۴۵۶۷۸۹'[Number(digit)])}</p>}
          </div>

          <div className="mt-3 space-y-2.5 border-t border-[var(--border-subtle)] pt-3">
            <LastEventRow label="آخرین پیگیری" event={selected?.lastFollowUp || null} icon="icon-phone-call" />
            <LastEventRow label="آخرین فروش" event={selected?.lastSale || null} icon="icon-shopping-bag" />
          </div>

          <Link
            to={selected ? `${all_routes.analyticsEcommerce}?${new URLSearchParams({ province: selected.name })}` : "#"}
            className="btn btn-primary mt-3 inline-flex w-full items-center justify-center gap-1.5 !px-3 !py-2 !text-[11.5px] aria-disabled:cursor-not-allowed aria-disabled:opacity-50 xl:mt-auto"
            aria-disabled={!selected}
            tabIndex={selected ? undefined : -1}
            onClick={(event) => { if (!selected) event.preventDefault(); }}
          >
            مشاهده جزئیات <i className="icon-chevron-left text-[11px]" aria-hidden="true" />
          </Link>
          <div className="mt-2 grid grid-cols-1 gap-2 @min-[420px]:grid-cols-2">
            <Link to={all_routes.customerInvoices} className="btn btn-outline btn-sm min-w-0 justify-center !px-2 !text-[11px]">
              <i className="icon-file-text shrink-0" aria-hidden="true" />
              پیش‌فاکتورها
            </Link>
            <Link to={all_routes.leads} className="btn btn-outline btn-sm min-w-0 justify-center !px-2 !text-[11px]">
              <i className="icon-target shrink-0" aria-hidden="true" />
              فرصت‌های فروش
            </Link>
          </div>
        </div>
      </div>

      <style>{`
        /* These labels are drawn inside the map's own SVG. Keep selectors scoped to this card. */
        .province-sales-map svg text,
        .province-sales-map svg text tspan {
          font-size: 17px !important;
          font-weight: 700 !important;
          fill: #253448 !important;
          paint-order: stroke fill;
          stroke: rgba(255, 255, 255, .76);
          stroke-width: 1.2px;
          stroke-linejoin: round;
        }
      `}</style>

    </section>
  );
}
