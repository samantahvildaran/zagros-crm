"use client";

import {
  Activity,
  CalendarDays,
  CalendarRange,
  FileText,
  ShoppingBag,
  Truck,
  UsersRound,
  WalletCards,
  type LucideIcon,
} from "lucide-react";
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import {
  ActivityBarChart,
  DailySalesBarChart,
  EmployeeRankingBarChart,
  QuoteStatusBarChart,
  RevenueBarChart,
} from "./MobileReportCharts";
import MobileSkeleton from "./MobileSkeleton";

type PeriodKey = "today" | "week" | "month";
type ReportTab = "revenue" | "daily" | "activity" | "team" | "quotes";

type PeriodMetric = {
  amountRial: number;
  quoteCount: number;
  meterage: number;
};

type EmployeeMetric = {
  userId: string;
  name: string;
  avatar?: string | null;
  amountRial: number;
  quoteCount: number;
  meterage: number;
};

type Summary = {
  salesRial: number;
  quoteCount: number;
  todayShipments: number;
  monthlySales: { month: string; totalRial: number }[];
  dailySales: { day: string; totalRial: number; quoteCount: number }[];
  dailyInvoices: { day: string; count: number }[];
  dailyCalls: { day: string; count: number }[];
  quoteStatuses: { status: string; count: number; totalRial: number }[];
  periodSales?: Record<PeriodKey, PeriodMetric>;
  topEmployees?: Record<PeriodKey, EmployeeMetric | null>;
  employeeRankings?: Record<PeriodKey, EmployeeMetric[]>;
};

const fa = (value: number, digits = 0) =>
  new Intl.NumberFormat("fa-IR", { maximumFractionDigits: digits }).format(Number(value || 0));

const money = (value: number) =>
  new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 }).format(Number(value || 0));

const periodLabels: Record<PeriodKey, string> = {
  today: "امروز",
  week: "هفته",
  month: "ماه",
};

const reportLabels: Record<ReportTab, string> = {
  revenue: "درآمد",
  daily: "روزانه",
  activity: "فعالیت",
  team: "تیم",
  quotes: "پیش‌فاکتور",
};

const reportIcons: Record<ReportTab, LucideIcon> = {
  revenue: WalletCards,
  daily: CalendarDays,
  activity: Activity,
  team: UsersRound,
  quotes: FileText,
};

const statusLabels: Record<string, string> = {
  draft: "پیش‌نویس",
  financial_pending: "در انتظار مالی",
  financial_approved: "تأیید مالی",
  manager_approved: "تأیید مدیر",
  awaiting_customer: "در انتظار مشتری",
  customer_approved: "تأیید مشتری",
  rejected: "ردشده",
  cancelled: "لغوشده",
};

export default function MobileSales() {
  const [summary, setSummary] = useState<Summary | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [employeePeriod, setEmployeePeriod] = useState<PeriodKey>("month");
  const [reportTab, setReportTab] = useState<ReportTab>("revenue");
  const reportTabsRef = useRef<HTMLDivElement>(null);
  const [reportIndicator, setReportIndicator] = useState({ left: 0, width: 0, ready: false });

  const selectReportTab = (next: ReportTab) => {
    if (next === reportTab) return;
    setReportTab(next);
  };

  useLayoutEffect(() => {
    const container = reportTabsRef.current;
    if (!container) return;
    const initialMeasurement = !reportIndicator.ready;
    let allowTransition = !initialMeasurement;

    const updateIndicator = () => {
      const active = container.querySelector<HTMLButtonElement>("button[aria-selected='true']");
      if (!active) return;

      const containerRect = container.getBoundingClientRect();
      const activeRect = active.getBoundingClientRect();
      setReportIndicator({
        left: activeRect.left - containerRect.left,
        width: activeRect.width,
        ready: allowTransition,
      });
    };

    updateIndicator();
    const frame = window.requestAnimationFrame(updateIndicator);
    const observer = typeof ResizeObserver !== "undefined" ? new ResizeObserver(updateIndicator) : null;
    observer?.observe(container);
    const active = container.querySelector<HTMLButtonElement>("button[aria-selected='true']");
    if (active) observer?.observe(active);
    void document.fonts?.ready.then(updateIndicator);
    const settleTimer = initialMeasurement
      ? window.setTimeout(() => {
          allowTransition = true;
          updateIndicator();
        }, 280)
      : null;

    return () => {
      window.cancelAnimationFrame(frame);
      if (settleTimer) window.clearTimeout(settleTimer);
      observer?.disconnect();
    };
  }, [reportTab, summary, reportIndicator.ready]);

  async function load() {
    setLoading(true);
    setError("");

    try {
      const response = await fetch("/mobile/api/sales-summary", {
        cache: "no-store",
        credentials: "same-origin",
      });

      if (response.status === 401) {
        window.location.href = "/mobile/login";
        return;
      }

      if (!response.ok) throw new Error("دریافت گزارش فروش ممکن نشد.");
      setSummary(await response.json());
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "خطا در دریافت گزارش");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void load();
  }, []);

  const periods = summary?.periodSales;
  const employeeRanking = summary?.employeeRankings?.[employeePeriod] || [];

  const activity = useMemo(() => {
    const map = new Map<string, { day: string; calls: number; invoices: number }>();

    for (const row of summary?.dailyCalls || []) {
      map.set(row.day, { day: row.day, calls: Number(row.count || 0), invoices: 0 });
    }

    for (const row of summary?.dailyInvoices || []) {
      const current = map.get(row.day) || { day: row.day, calls: 0, invoices: 0 };
      current.invoices = Number(row.count || 0);
      map.set(row.day, current);
    }

    return Array.from(map.values()).sort((a, b) => a.day.localeCompare(b.day));
  }, [summary]);

  const quoteStatuses = useMemo(
    () =>
      (summary?.quoteStatuses || []).map((item) => ({
        ...item,
        label: statusLabels[item.status] || item.status,
      })),
    [summary],
  );

  const reportContent = () => {
    if (!summary) return null;

    if (reportTab === "revenue") {
      return <RevenueBarChart data={summary.monthlySales || []} />;
    }

    if (reportTab === "daily") {
      return <DailySalesBarChart data={summary.dailySales || []} />;
    }

    if (reportTab === "activity") {
      return <ActivityBarChart data={activity} />;
    }

    if (reportTab === "team") {
      return (
        <>
          <div className="mobile-report-subtoolbar">
            <div className="mobile-inline-tabs">
              {(["today", "week", "month"] as PeriodKey[]).map((key) => (
                <button
                  type="button"
                  key={key}
                  className={employeePeriod === key ? "active" : ""}
                  onClick={() => setEmployeePeriod(key)}
                >
                  {periodLabels[key]}
                </button>
              ))}
            </div>
          </div>

          {employeeRanking.length ? (
            <EmployeeRankingBarChart data={employeeRanking} />
          ) : (
            <div className="reference-empty">داده‌ای برای این بازه ثبت نشده است.</div>
          )}
        </>
      );
    }

    return quoteStatuses.length ? (
      <QuoteStatusBarChart data={quoteStatuses} />
    ) : (
      <div className="reference-empty">داده‌ای برای این ماه ثبت نشده است.</div>
    );
  };

  return (
    <section className="mobile-sales reference-report-page">
      {loading && !summary ? <MobileSkeleton variant="sales" /> : null}

      {error ? (
        <div className="reference-feedback error">
          {error}
          <button type="button" onClick={() => void load()}>تلاش دوباره</button>
        </div>
      ) : null}

      {summary && !(loading && !summary) ? (
        <div className="mobile-report-stack">
          <div className="mobile-sales-kpis">
            {(["today", "week", "month"] as PeriodKey[]).map((key) => {
              const item = periods?.[key];
              const KpiIcon =
                key === "today"
                  ? CalendarDays
                  : key === "week"
                    ? CalendarRange
                    : WalletCards;

              return (
                <article className={`mobile-kpi-card mobile-kpi-card--${key} reference-card`} key={key}>
                  <div className="mobile-kpi-title">
                    <span className="mobile-kpi-icon" aria-hidden="true">
                      <KpiIcon size={15} />
                    </span>
                    <span>{periodLabels[key]}</span>
                  </div>
                  <strong className="mobile-money-value" dir="ltr">
                    {money(item?.amountRial || 0)}
                  </strong>
                  <small>ریال</small>
                  <div>
                    <b>{fa(item?.quoteCount || 0)} پیش‌فاکتور</b>
                    <b>{fa(item?.meterage || 0, 1)} متر</b>
                  </div>
                </article>
              );
            })}
          </div>

          <div
            className="mobile-report-tabs"
            role="tablist"
            ref={reportTabsRef}
          >
            <span
              className={`mobile-report-tabs-indicator ${reportIndicator.ready ? "is-ready" : ""}`}
              aria-hidden="true"
              style={{ left: reportIndicator.left, width: reportIndicator.width }}
            />
            {(Object.keys(reportLabels) as ReportTab[]).map((key) => {
              const Icon = reportIcons[key];

              return (
                <button
                  type="button"
                  role="tab"
                  aria-selected={reportTab === key}
                  className={reportTab === key ? "active" : ""}
                  key={key}
                  onClick={() => selectReportTab(key)}
                >
                  <Icon className="mobile-report-tab-icon" size={14} aria-hidden="true" />
                  {reportLabels[key]}
                </button>
              );
            })}
          </div>

          <article className="mobile-report-card reference-card mobile-tabbed-report-card">
            <div className="mobile-report-card-head">
              <h2>
                {reportTab === "revenue"
                  ? "روند درآمد"
                  : reportTab === "daily"
                    ? "فروش روزانه"
                    : reportTab === "activity"
                      ? "فعالیت فروش"
                      : reportTab === "team"
                        ? "عملکرد تیم"
                        : "وضعیت پیش‌فاکتورها"}
              </h2>
              {reportTab === "revenue" ? <span>۶ ماه</span> : null}
              {reportTab === "daily" ? <span>۱۴ روز</span> : null}
              {reportTab === "activity" ? <span>۷ روز</span> : null}
              {reportTab === "quotes" ? <span>این ماه</span> : null}
            </div>

            {reportContent()}
          </article>

          <div className="mobile-sales-summary-row">
            <article className="reference-card">
              <ShoppingBag size={18} />
              <span>کل پیش‌فاکتور</span>
              <strong>{fa(summary.quoteCount)}</strong>
            </article>
            <article className="reference-card">
              <Truck size={18} />
              <span>بارگیری امروز</span>
              <strong>{fa(summary.todayShipments)}</strong>
            </article>
          </div>
        </div>
      ) : null}
    </section>
  );
}
