import { useState } from "react";
import Chart from "react-apexcharts";
import { Link } from "react-router-dom";
import Breadcrumb from "../../components/breadcrumb/breadcrumb";
import SparklineChart from "../../components/charts/SparklineChart";
import { useChartPalette } from "../../hooks/useChartPalette";
import { all_routes } from "../../routes/all_routes";
import {
  accountingSparklines,
  glDonutOptions,
  glDonutSeries,
  glOverviewOptions,
  glOverviewSeries,
  healthGaugeOptions,
  healthGaugeSeries,
} from "./charts/accountingDashboardCharts";
import AccountingDashboardModal, { type JournalEntry } from "./modal/accountingDashboardModal";

const recentEntries: JournalEntry[] = [
  {
    id: "JE-08421",
    title: "Payment received — Nimbus Retail Co.",
    time: "12 min ago",
    icon: "icon-arrow-down-left",
    iconClass: "badge-solid-success",
    amountLabel: "+48,200.00",
    amountClass: "text-success-600",
    account: "4010 · Sales Revenue",
    amount: 48200,
    postedBy: "Lena Novak",
    date: "Jul 21, 2026",
    status: "Posted",
    statusClass: "badge-success",
    source: "Sales Journal",
    lines: [
      { account: "1200 Accounts Receivable", debit: 48200 },
      { account: "4010 Sales Revenue", credit: 48200 },
    ],
  },
  {
    id: "JE-08420",
    title: "Bill posted — AWS June usage",
    time: "41 min ago",
    icon: "icon-arrow-up-right",
    iconClass: "badge-solid-danger",
    amountLabel: "-12,480.00",
    amountClass: "text-danger-600",
    account: "6210 · Cloud Infrastructure",
    amount: 12480,
    postedBy: "Lena Novak",
    date: "Jul 21, 2026",
    status: "Unposted",
    statusClass: "badge-warning",
    source: "Purchases Journal",
    lines: [
      { account: "6210 Cloud Infrastructure", debit: 12480 },
      { account: "2010 Accounts Payable", credit: 12480 },
    ],
  },
  {
    id: "JE-08419",
    title: "Flagged — Northstar Supplies vendor payment",
    time: "2 hr ago",
    icon: "icon-alert-triangle",
    iconClass: "badge-solid-warning",
    amountLabel: "6,140.00",
    amountClass: "",
    account: "2010 · Accounts Payable",
    amount: 6140,
    postedBy: "Sana Farooq",
    date: "Jul 21, 2026",
    status: "Flagged",
    statusClass: "badge-danger",
    source: "Cash Disbursements",
    lines: [
      { account: "2010 Accounts Payable", debit: 6140 },
      { account: "1010 Operating Cash", credit: 6140 },
    ],
  },
  {
    id: "JE-08418",
    title: "Payroll run posted — Jul 15 cycle",
    time: "5 hr ago",
    icon: "icon-repeat",
    iconClass: "badge-solid-info",
    amountLabel: "142,600.00",
    amountClass: "",
    account: "6010 · Salaries & Wages",
    amount: 142600,
    postedBy: "Lena Novak",
    date: "Jul 21, 2026",
    status: "Posted",
    statusClass: "badge-success",
    source: "Payroll Journal",
    lines: [
      { account: "6010 Salaries & Wages", debit: 142600 },
      { account: "1010 Operating Cash", credit: 142600 },
    ],
  },
  {
    id: "JE-08416",
    title: "Draft saved — payroll liabilities adjustment",
    time: "Yesterday",
    icon: "icon-clock",
    iconClass: "badge-solid-neutral",
    amountLabel: "89,410.00",
    amountClass: "",
    account: "2150 · Payroll Liabilities",
    amount: 89410,
    postedBy: "Sana Farooq",
    date: "Jul 20, 2026",
    status: "Draft",
    statusClass: "badge-neutral",
    source: "General Journal",
    lines: [
      { account: "6010 Salaries & Wages", debit: 89410 },
      { account: "2150 Payroll Liabilities", credit: 89410 },
    ],
  },
];

const AccountingDashboard = () => {
  const palette = useChartPalette();
  const sparklines = accountingSparklines(palette);
  const [selectedEntry, setSelectedEntry] = useState<JournalEntry | null>(null);

  return (
    <>
      <Breadcrumb title="حسابداری" />
      <main className="p-4 lg:p-6 space-y-6 max-w-full mx-auto w-full">
        {/* ============ Executive Header ============ */}
        <div className="navy-panel surface-card is-interactive p-6 lg:p-8 animate-rise-in relative overflow-hidden">
          <div className="absolute -top-24 -end-24 size-80 rounded-full bg-[radial-gradient(circle,rgb(110_231_183_/_0.28),transparent_70%)]" />
          <div className="absolute -bottom-28 -start-20 size-80 rounded-full bg-[radial-gradient(circle,rgb(221_169_44_/_0.20),transparent_70%)]" />
          <div className="absolute inset-0 opacity-[0.05] u-background-image-radial-gradient-rgb-255-255-255-0-6-1px-tra" />
          <div className="relative flex flex-wrap items-start justify-between gap-5">
            <div className="flex items-start gap-3.5 min-w-0">
              <span className="grid place-items-center size-12 rounded-2xl shrink-0 bg-[linear-gradient(135deg,rgb(110_231_183_/_0.28),rgb(110_231_183_/_0.08))]">
                <i className="icon-landmark text-[20px] u-color-6ee7b7" />
              </span>
              <div className="min-w-0">
                <div className="flex items-center gap-2.5 flex-wrap">
                  <h1 className="font-display font-bold text-[21px] text-white">Corporate Accounting Control Center</h1>
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold px-2.5 py-1 rounded-full bg-[rgb(110_231_183_/_0.16)] text-[#6EE7B7] border border-solid border-[rgb(110_231_183_/_0.3)]">
                    <span className="relative flex size-1.5">
                      <span className="absolute inline-flex h-full w-full rounded-full opacity-75 animate-ping u-background-6ee7b7" />
                      <span className="relative inline-flex rounded-full size-1.5 u-background-6ee7b7" />
                    </span>
                    Books balanced
                  </span>
                </div>
                <p className="text-[12.5px] mt-1.5 max-w-xl u-color-rgb-255-255-255-0-6">
                  Reconciliations, tax compliance, audit readiness &amp; month-end closing — one centralized workspace.
                </p>
                <div className="flex flex-wrap items-center gap-1.5 mt-3">
                  <button
                    type="button"
                    className="inline-flex items-center gap-1.5 text-[11px] font-semibold px-2.5 py-1 rounded-full u-background-rgb-255-255-255-0-07_color-rgb-255-255-255-0-8"
                  >
                    <i className="icon-calendar text-[10.5px]" />
                    FY 2026 · Period 07
                  </button>
                  <button
                    type="button"
                    className="inline-flex items-center gap-1.5 text-[11px] font-semibold px-2.5 py-1 rounded-full u-background-rgb-255-255-255-0-07_color-rgb-255-255-255-0-8"
                  >
                    <i className="icon-building text-[10.5px]" />
                    All Entities
                  </button>
                  <button
                    type="button"
                    className="inline-flex items-center gap-1.5 text-[11px] font-semibold px-2.5 py-1 rounded-full u-background-rgb-255-255-255-0-07_color-rgb-255-255-255-0-8"
                  >
                    <i className="icon-dollar-sign text-[10.5px]" />
                    USD
                  </button>
                  <button
                    type="button"
                    className="inline-flex items-center gap-1.5 text-[11px] font-semibold px-2.5 py-1 rounded-full u-background-rgb-255-255-255-0-07_color-rgb-255-255-255-0-8"
                  >
                    <i className="icon-users text-[10.5px]" />
                    همه واحدها
                  </button>
                </div>
              </div>
            </div>
            <div className="flex flex-col items-end gap-2 shrink-0">
              <p className="text-[10.5px] text-[rgb(255_255_255_/_0.45)]">Updated 2 min ago</p>
            </div>
          </div>
          {/* Live financial snapshot strip */}
          <div className="relative grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6 pt-6 border-t border-solid border-[rgb(255_255_255_/_0.1)]">
            <div>
              <p className="text-[9.5px] uppercase tracking-wide opacity-55 flex items-center gap-1 u-color-fff">
                <i className="icon-wallet text-[10px]" />
                Total Assets
              </p>
              <p className="font-display font-bold text-[19px] mt-1 text-white counter-up">$1,730,070</p>
              <p className="text-[10px] mt-0.5 u-color-6ee7b7">
                <i className="icon-arrow-up-right text-[9px]" /> +5.2% vs prior
              </p>
            </div>
            <div>
              <p className="text-[9.5px] uppercase tracking-wide opacity-55 flex items-center gap-1 u-color-fff">
                <i className="icon-trending-up text-[10px]" />
                Net Income
              </p>
              <p className="font-display font-bold text-[19px] mt-1 text-white counter-up">$261,840</p>
              <p className="text-[10px] mt-0.5 u-color-6ee7b7">
                <i className="icon-arrow-up-right text-[9px]" /> +8.7% vs prior
              </p>
            </div>
            <div>
              <p className="text-[9.5px] uppercase tracking-wide opacity-55 flex items-center gap-1 u-color-fff">
                <i className="icon-receipt text-[10px]" />
                Accounts Payable
              </p>
              <p className="font-display font-bold text-[19px] mt-1 text-white counter-up">$168,540</p>
              <p className="text-[10px] mt-0.5 u-color-e9be4e">
                <i className="icon-alert-triangle text-[9px]" /> 34 open bills
              </p>
            </div>
            <div>
              <p className="text-[9.5px] uppercase tracking-wide opacity-55 flex items-center gap-1 u-color-fff">
                <i className="icon-clock text-[10px]" />
                Close Progress
              </p>
              <p className="font-display font-bold text-[19px] mt-1 text-white counter-up">62%</p>
              <p className="text-[10px] mt-0.5 text-[rgb(255_255_255_/_0.5)]">Day 6 of 10 · due Jul 31</p>
            </div>
          </div>
        </div>
        {/* ============ Executive KPI Cards ============ */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          <article className="surface-card is-interactive p-4 flex flex-col h-full">
            <div className="flex items-start justify-between">
              <span className="grid place-items-center size-9 rounded-xl shrink-0 badge-solid-primary">
                <i className="icon-book-open text-[16px]" />
              </span>
              <span className="badge-soft badge-success">
                <i className="icon-arrow-up-right text-[9px]" />
                +4
              </span>
            </div>
            <p className="text-[10.5px] uppercase tracking-wide font-semibold text-tertiary mt-3">
              General Ledger Accounts
            </p>
            <h2 className="font-display font-extrabold text-[22px] leading-none mt-1 counter-up">156</h2>
            <SparklineChart
              className="mt-2 h-8"
              height={32}
              fillFrom={0.35}
              data={sparklines.gl.data}
              color={sparklines.gl.color}
            />
            <p className="text-[10.5px] mt-auto pt-1 text-tertiary">140 active · goal 160</p>
          </article>
          <article className="surface-card is-interactive p-4 flex flex-col h-full">
            <div className="flex items-start justify-between">
              <span className="grid place-items-center size-9 rounded-xl shrink-0 badge-solid-info">
                <i className="icon-file-text text-[16px]" />
              </span>
              <span className="badge-soft badge-neutral">MTD</span>
            </div>
            <p className="text-[10.5px] uppercase tracking-wide font-semibold text-tertiary mt-3">
              Active Journal Entries
            </p>
            <h3 className="font-display font-extrabold text-[22px] leading-none mt-1 counter-up">4,812</h3>
            <SparklineChart
              className="mt-2 h-8"
              height={32}
              fillFrom={0.35}
              data={sparklines.journal.data}
              color={sparklines.journal.color}
            />
            <p className="text-[10.5px] mt-auto pt-1 text-tertiary">24 unposted this period</p>
          </article>
          <article className="surface-card is-interactive p-4 flex flex-col h-full">
            <div className="flex items-start justify-between">
              <span className="grid place-items-center size-9 rounded-xl shrink-0 badge-solid-accent">
                <i className="icon-credit-card text-[16px]" />
              </span>
              <span className="badge-soft badge-success">
                <i className="icon-arrow-down-right text-[9px]" />
                -1.8%
              </span>
            </div>
            <p className="text-[10.5px] uppercase tracking-wide font-semibold text-tertiary mt-3">Accounts Payable</p>
            <h3 className="font-display font-extrabold text-[22px] leading-none mt-1 counter-up">$168,540</h3>
            <div className="h-1.5 rounded-full overflow-hidden mt-auto bg-sunken">
              <div className="h-full rounded-full u-width-41_background-color-accent-500" />
            </div>
            <p className="text-[10.5px] mt-1 text-tertiary">34 open bills</p>
          </article>
          <article className="surface-card is-interactive p-4 flex flex-col h-full">
            <div className="flex items-start justify-between">
              <span className="grid place-items-center size-9 rounded-xl shrink-0 badge-solid-warning">
                <i className="icon-file-warning text-[16px]" />
              </span>
              <span className="badge-soft badge-warning">61 open</span>
            </div>
            <p className="text-[10.5px] uppercase tracking-wide font-semibold text-tertiary mt-3">
              Outstanding Invoices
            </p>
            <h3 className="font-display font-extrabold text-[22px] leading-none mt-1 counter-up">61</h3>
            <div className="flex items-center gap-1 mt-auto">
              <span className="h-1.5 flex-1 rounded-full bg-success-500" />
              <span className="h-1.5 flex-1 rounded-full bg-info-500" />
              <span className="h-1.5 flex-1 rounded-full bg-warning-500" />
              <span className="h-1.5 flex-1 rounded-full bg-danger-500" />
            </div>
            <p className="text-[10.5px] mt-1.5 text-tertiary">3 over 90 days</p>
          </article>
        </div>
        {/* ============ Executive Accounting Health Panel ============ */}
        <div className="surface-card p-5 lg:p-6 animate-rise-in">
          <div className="grid grid-cols-1 xl:grid-cols-[220px_1fr_280px] gap-6">
            <div className="flex flex-col items-center justify-center text-center border-b xl:border-b-0 xl:border-r pb-5 xl:pb-0 xl:pr-6 u-border-color-border-subtle">
              <Chart type="radialBar" height={190} options={healthGaugeOptions(palette)} series={healthGaugeSeries} />
              <p className="font-display font-bold text-[14px] -mt-2">Accounting Health Score</p>
              <span className="badge-soft badge-success mt-1.5">
                <i className="icon-shield-check text-[9px]" />
                Excellent standing
              </span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-5 gap-y-4">
              <div>
                <p className="text-[10.5px] uppercase tracking-wide font-semibold text-tertiary">Books Status</p>
                <p className="font-display font-bold text-[15px] mt-1 text-success-600">Balanced</p>
              </div>
              <div>
                <p className="text-[10.5px] uppercase tracking-wide font-semibold text-tertiary">
                  Open Journal Entries
                </p>
                <p className="font-display font-bold text-[15px] mt-1">24</p>
              </div>
              <div>
                <p className="text-[10.5px] uppercase tracking-wide font-semibold text-tertiary">Pending Approvals</p>
                <p className="font-display font-bold text-[15px] mt-1 text-warning-600">5</p>
              </div>
              <div>
                <p className="text-[10.5px] uppercase tracking-wide font-semibold text-tertiary">
                  Month-End Completion
                </p>
                <p className="font-display font-bold text-[15px] mt-1">62%</p>
              </div>
              <div>
                <p className="text-[10.5px] uppercase tracking-wide font-semibold text-tertiary">Tax Filing Progress</p>
                <p className="font-display font-bold text-[15px] mt-1">80%</p>
              </div>
              <div>
                <p className="text-[10.5px] uppercase tracking-wide font-semibold text-tertiary">Audit Readiness</p>
                <p className="font-display font-bold text-[15px] mt-1 text-info-600">91%</p>
              </div>
              <div>
                <p className="text-[10.5px] uppercase tracking-wide font-semibold text-tertiary">Ledger Integrity</p>
                <p className="font-display font-bold text-[15px] mt-1 text-success-600">100%</p>
              </div>
              <div>
                <p className="text-[10.5px] uppercase tracking-wide font-semibold text-tertiary">Bank Reconciliation</p>
                <p className="font-display font-bold text-[15px] mt-1">94%</p>
              </div>
              <div>
                <p className="text-[10.5px] uppercase tracking-wide font-semibold text-tertiary">Financial Accuracy</p>
                <p className="font-display font-bold text-[15px] mt-1 text-success-600">99.2%</p>
              </div>
            </div>
            <div className="rounded-xl p-4 flex flex-col u-background-color-mix-in-oklab-color-primary-500-6-surface-su">
              <div className="flex items-center gap-1.5 mb-2">
                <i className="icon-sparkles text-[13px] text-primary-600" />
                <p className="text-[11.5px] font-bold">AI Status Summary</p>
              </div>
              <p className="text-[11.5px] leading-relaxed flex-1 text-secondary">
                Books are balanced with no ledger discrepancies. 5 approvals and 3 flagged entries need attention before
                Period 07 can close. Franchise tax due in 3 days.
              </p>
              <SparklineChart
                className="mt-2"
                type="line"
                height={44}
                data={sparklines.health.data}
                color={sparklines.health.color}
              />
            </div>
          </div>
        </div>
        {/* ============ General Ledger Overview ============ */}
        <div className="bento-grid">
          <div className="surface-card p-5 lg:p-6 col-span-12 lg:col-span-7 animate-rise-in">
            <div className="flex items-center justify-between gap-3 mb-1">
              <div>
                <h2 className="font-display font-bold text-[15px]">General Ledger Overview</h2>
                <p className="text-[11px] mt-0.5 text-tertiary">Debit vs credit posting volume · last 14 days</p>
              </div>
              <span className="badge-soft badge-neutral">$1,842,960 total debits</span>
            </div>
            <Chart type="bar" height={280} options={glOverviewOptions(palette)} series={glOverviewSeries} />
          </div>
          <div className="surface-card p-5 lg:p-6 col-span-12 lg:col-span-5 animate-rise-in">
            <h2 className="font-display font-bold text-[15px] mb-0.5">Ledger Distribution</h2>
            <p className="text-[11px] mb-2 text-tertiary">Balance by account category</p>
            <Chart type="donut" height={280} options={glDonutOptions(palette)} series={glDonutSeries} />
          </div>
        </div>
        {/* ============ Journal Entry Center ============ */}
        <div className="bento-grid">
          <div className="surface-card !p-0 overflow-hidden col-span-12 lg:col-span-4 animate-rise-in">
            <div className="p-4 pb-3 flex items-center justify-between">
              <div>
                <h2 className="font-display font-bold text-[15px]">Journal Entry Center</h2>
                <p className="text-[11px] mt-0.5 text-tertiary">Entry status across all journals</p>
              </div>
              <span className="badge-soft badge-neutral">4,793 total</span>
            </div>
            {/* Status composition strip */}
            <div className="px-4">
              <div className="flex h-2.5 rounded-full overflow-hidden u-background-surface-sunken">
                <div className="w-[99.3%] bg-[var(--color-success-500)]" title="Approved 4,760" />
                <div className="w-[0.4%] bg-[var(--color-warning-500)]" title="Pending Review 18" />
                <div className="w-[0.25%] bg-[var(--color-neutral-400)]" title="Draft 12" />
                <div className="w-[0.06%] bg-[var(--color-danger-500)]" title="Rejected 3" />
              </div>
            </div>
            <div className="px-4 py-3.5 flex flex-wrap gap-x-4 gap-y-2 text-[11.5px]">
              <span className="flex items-center gap-1.5">
                <span className="size-2 rounded-full shrink-0 u-background-color-success-500" />
                تأییدشده<strong>4,760</strong>
              </span>
              <span className="flex items-center gap-1.5">
                <span className="size-2 rounded-full shrink-0 u-background-color-warning-500" />
                در انتظار<strong>18</strong>
              </span>
              <span className="flex items-center gap-1.5">
                <span className="size-2 rounded-full shrink-0 u-background-color-neutral-400" />
                پیش‌نویس<strong>12</strong>
              </span>
              <span className="flex items-center gap-1.5">
                <span className="size-2 rounded-full shrink-0 u-background-color-danger-500" />
                ردشده<strong>3</strong>
              </span>
            </div>
            <div className="px-4 pb-4 pt-1">
              <p className="text-[11px] font-semibold mb-3 text-tertiary">Approval Workflow · JE-08423</p>
              <div className="flex items-center">
                <div className="flex flex-col items-center gap-1.5 shrink-0">
                  <span className="grid place-items-center size-7 rounded-full u-background-color-success-500">
                    <i className="icon-check text-[12px] u-color-fff" />
                  </span>
                  <span className="text-[9.5px] font-semibold text-center u-max-width-60px">Drafted</span>
                </div>
                <div className="flex-1 h-0.5 u-background-color-success-500" />
                <div className="flex flex-col items-center gap-1.5 shrink-0">
                  <span className="grid place-items-center size-7 rounded-full u-background-color-success-500">
                    <i className="icon-check text-[12px] u-color-fff" />
                  </span>
                  <span className="text-[9.5px] font-semibold text-center u-max-width-60px">Reviewed</span>
                </div>
                <div className="flex-1 h-0.5 u-background-border-subtle" />
                <div className="flex flex-col items-center gap-1.5 shrink-0">
                  <span className="grid place-items-center size-7 rounded-full ring-2 bg-[color-mix(in_oklab,var(--color-warning-500)_18%,transparent)] [--tw-ring-color:var(--color-warning-500)]">
                    <i className="icon-clock text-[12px] u-color-color-warning-600" />
                  </span>
                  <span className="text-[9.5px] font-semibold text-center u-max-width-60px">CFO Approval</span>
                </div>
              </div>
              <p className="text-[10.5px] mt-2.5 text-tertiary">
                Reviewed by Controller 5 min ago · awaiting CFO sign-off
              </p>
            </div>
          </div>
          <div className="surface-card !p-0 overflow-hidden col-span-12 lg:col-span-8 animate-rise-in">
            <div className="flex items-center justify-between gap-3 p-4 pb-3">
              <div>
                <h2 className="font-display font-bold text-[15px]">Recent Adjustments &amp; Recurring Entries</h2>
                <p className="text-[11px] mt-0.5 text-tertiary">Manual entries requiring visibility</p>
              </div>
              <Link to={all_routes.ledgerExplorer} className="text-[11.5px] font-semibold text-primary-600">
                Open ledger
              </Link>
            </div>
            <div className="overflow-x-auto scroll-thin">
              <table className="data-table w-full min-w-[560px]">
                <thead>
                  <tr>
                    <th scope="col">Entry #</th>
                    <th scope="col">نوع</th>
                    <th scope="col">حساب کاربری</th>
                    <th className="text-right" scope="col">
                      مبلغ
                    </th>
                    <th scope="col">وضعیت</th>
                  </tr>
                </thead>
                <tbody className="text-[12px]">
                  <tr>
                    <td className="font-semibold">JE-08423</td>
                    <td className="text-tertiary">Manual Adjustment</td>
                    <td className="text-tertiary">6210 Cloud Infrastructure</td>
                    <td className="text-right font-semibold">3,120.00</td>
                    <td className="">
                      <span className="badge-soft badge-warning">Pending review</span>
                    </td>
                  </tr>
                  <tr>
                    <td className="font-semibold">JE-08422</td>
                    <td className="text-tertiary">Recurring · Rent</td>
                    <td className="text-tertiary">5510 Facilities Expense</td>
                    <td className="text-right font-semibold">14,000.00</td>
                    <td className="">
                      <span className="badge-soft badge-success">Posted</span>
                    </td>
                  </tr>
                  <tr>
                    <td className="font-semibold">JE-08420</td>
                    <td className="text-tertiary">Accrual</td>
                    <td className="text-tertiary">6210 Cloud Infrastructure</td>
                    <td className="text-right font-semibold">12,480.00</td>
                    <td className="">
                      <span className="badge-soft badge-warning">Unposted</span>
                    </td>
                  </tr>
                  <tr>
                    <td className="font-semibold">JE-08419</td>
                    <td className="text-tertiary">Manual Adjustment</td>
                    <td className="text-tertiary">2010 Accounts Payable</td>
                    <td className="text-right font-semibold">6,140.00</td>
                    <td className="">
                      <span className="badge-soft badge-danger">Flagged</span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
        {/* ============ Ledger Summary + Invoice Aging (kept) ============ */}
        <div className="bento-grid">
          <div className="surface-card !p-0 overflow-hidden col-span-12 lg:col-span-6 animate-rise-in">
            <div className="p-4 pb-3">
              <h2 className="font-display font-bold text-[15px]">Ledger Summary</h2>
              <p className="text-[11px] mt-0.5 text-tertiary">Running balance by key GL account</p>
            </div>
            <div className="overflow-x-auto scroll-thin">
              <table className="data-table w-full min-w-[520px]">
                <thead>
                  <tr>
                    <th scope="col">GL Code</th>
                    <th scope="col">حساب کاربری</th>
                    <th className="text-right" scope="col">
                      بدهکار
                    </th>
                    <th className="text-right" scope="col">
                      بستانکار
                    </th>
                    <th className="text-right" scope="col">
                      Balance
                    </th>
                  </tr>
                </thead>
                <tbody className="text-[12px]">
                  <tr>
                    <td>1010</td>
                    <td className="text-tertiary">Operating Cash</td>
                    <td className="text-right">142,600.00</td>
                    <td className="text-right">—</td>
                    <td className="text-right font-semibold">412,900.00</td>
                  </tr>
                  <tr>
                    <td>1200</td>
                    <td className="text-tertiary">Accounts Receivable</td>
                    <td className="text-right">48,200.00</td>
                    <td className="text-right">12,900.00</td>
                    <td className="text-right font-semibold">284,120.00</td>
                  </tr>
                  <tr>
                    <td>2010</td>
                    <td className="text-tertiary">Accounts Payable</td>
                    <td className="text-right">6,140.00</td>
                    <td className="text-right">24,800.00</td>
                    <td className="text-right font-semibold text-danger-600">-168,540.00</td>
                  </tr>
                  <tr>
                    <td>4010</td>
                    <td className="text-tertiary">Sales Revenue</td>
                    <td className="text-right">—</td>
                    <td className="text-right">48,200.00</td>
                    <td className="text-right font-semibold text-success-600">-842,960.00</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          <div className="surface-card p-4 lg:p-5 col-span-12 lg:col-span-6 animate-rise-in">
            <div className="flex items-center justify-between gap-3 mb-4">
              <h2 className="font-display font-bold text-[15px]">Invoice Aging (AR)</h2>
              <span className="badge-soft badge-neutral">$284,120 total</span>
            </div>
            <div className="space-y-3.5">
              <div>
                <div className="flex items-center justify-between text-[11.5px] mb-1">
                  <span className="text-secondary">0–30 days · 38 invoices</span>
                  <span className="font-semibold">$148,900</span>
                </div>
                <div className="h-2 rounded-full overflow-hidden bg-sunken">
                  <div className="h-full rounded-full w-[52%] bg-[var(--color-success-500)]" />
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between text-[11.5px] mb-1">
                  <span className="text-secondary">31–60 days · 14 invoices</span>
                  <span className="font-semibold">$76,200</span>
                </div>
                <div className="h-2 rounded-full overflow-hidden bg-sunken">
                  <div className="h-full rounded-full u-width-27_background-color-info-500" />
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between text-[11.5px] mb-1">
                  <span className="text-secondary">61–90 days · 6 invoices</span>
                  <span className="font-semibold">$34,600</span>
                </div>
                <div className="h-2 rounded-full overflow-hidden bg-sunken">
                  <div className="h-full rounded-full u-width-12_background-color-warning-500" />
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between text-[11.5px] mb-1">
                  <span className="text-secondary">90+ days · 3 invoices</span>
                  <span className="font-semibold">$24,420</span>
                </div>
                <div className="h-2 rounded-full overflow-hidden bg-sunken">
                  <div className="h-full rounded-full u-width-9_background-color-danger-500" />
                </div>
              </div>
            </div>
            <div className="rounded-lg p-3 mt-4 flex items-center gap-2.5 u-background-color-mix-in-oklab-color-danger-500-8-surface-sun">
              <i className="icon-alert-triangle text-[14px] text-danger-600" />
              <p className="text-[11.5px] text-secondary">
                <strong>$24,420</strong> is 90+ days past due — consider escalating to collections.
              </p>
            </div>
          </div>
        </div>
        {/* ============ Bank Reconciliation Center ============ */}
        <div className="surface-card p-5 lg:p-6 animate-rise-in">
          <div className="flex items-center justify-between gap-3 mb-4">
            <div>
              <h2 className="font-display font-bold text-[15px]">Bank Reconciliation Center</h2>
              <p className="text-[11px] mt-0.5 text-tertiary">3 connected accounts · matching accuracy 97.4%</p>
            </div>
            <span className="badge-soft badge-info">94% reconciled</span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-5">
            <div className="rounded-lg p-3 bg-sunken">
              <p className="text-[10px] uppercase font-semibold text-tertiary">Bank Balance</p>
              <p className="font-display font-bold text-[15px] mt-0.5 counter-up">$412,900.00</p>
            </div>
            <div className="rounded-lg p-3 bg-sunken">
              <p className="text-[10px] uppercase font-semibold text-tertiary">Book Balance</p>
              <p className="font-display font-bold text-[15px] mt-0.5 counter-up">$410,760.00</p>
            </div>
            <div className="rounded-lg p-3 bg-sunken">
              <p className="text-[10px] uppercase font-semibold text-tertiary">Cash Variance</p>
              <p className="font-display font-bold text-[15px] mt-0.5 text-warning-600 counter-up">$2,140.00</p>
            </div>
            <div className="rounded-lg p-3 bg-sunken">
              <p className="text-[10px] uppercase font-semibold text-tertiary">Unmatched</p>
              <p className="font-display font-bold text-[15px] mt-0.5 text-danger-600 counter-up">6</p>
            </div>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div>
              <div className="flex items-center justify-between text-[11.5px] mb-1.5">
                <span className="text-tertiary">Reconciliation Progress</span>
                <span className="font-semibold">94%</span>
              </div>
              <div className="h-2 rounded-full overflow-hidden mb-4 bg-sunken">
                <div className="h-full rounded-full w-[94%] bg-[linear-gradient(90deg,var(--color-primary-500),var(--color-info-500))]" />
              </div>
              <ul className="space-y-2.5">
                <li className="flex items-center gap-2.5 p-2.5 rounded-lg bg-sunken">
                  <span className="grid place-items-center size-8 rounded-full shrink-0 badge-solid-success">
                    <i className="icon-check text-[12px]" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[12px] font-semibold truncate">First Continental</p>
                    <p className="text-[10.5px] text-tertiary">Synced 2 min ago · 118 matched</p>
                  </div>
                </li>
                <li className="flex items-center gap-2.5 p-2.5 rounded-lg bg-sunken">
                  <span className="grid place-items-center size-8 rounded-full shrink-0 badge-solid-success">
                    <i className="icon-check text-[12px]" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[12px] font-semibold truncate">Meridian Bank</p>
                    <p className="text-[10.5px] text-tertiary">Synced 6 min ago · 64 matched</p>
                  </div>
                </li>
                <li className="flex items-center gap-2.5 p-2.5 rounded-lg u-background-color-mix-in-oklab-color-warning-500-10-surface-s">
                  <span className="grid place-items-center size-8 rounded-full shrink-0 badge-solid-warning">
                    <i className="icon-loader text-[12px]" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[12px] font-semibold truncate">Harbor Trust</p>
                    <p className="text-[10.5px] text-warning-600">Syncing · 4 unmatched</p>
                  </div>
                </li>
              </ul>
            </div>
            <div>
              <p className="text-[11px] font-semibold mb-2 text-tertiary">Recent Reconciliations</p>
              <ol className="relative border-l pl-4 space-y-3.5 border-color-subtle">
                <li className="relative">
                  <span className="absolute -left-[21px] top-0.5 size-2.5 rounded-full bg-success-500" />
                  <p className="text-[11.5px] font-medium">First Continental · June statement matched</p>
                  <p className="text-[10.5px] text-tertiary">Jul 20, 2026</p>
                </li>
                <li className="relative">
                  <span className="absolute -left-[21px] top-0.5 size-2.5 rounded-full bg-success-500" />
                  <p className="text-[11.5px] font-medium">Meridian Bank · Payroll account matched</p>
                  <p className="text-[10.5px] text-tertiary">Jul 18, 2026</p>
                </li>
                <li className="relative">
                  <span className="absolute -left-[21px] top-0.5 size-2.5 rounded-full bg-warning-500" />
                  <p className="text-[11.5px] font-medium">Harbor Trust · 4 entries pending verification</p>
                  <p className="text-[10.5px] text-tertiary">Jul 17, 2026</p>
                </li>
                <li className="relative">
                  <span className="absolute -left-[21px] top-0.5 size-2.5 rounded-full bg-success-500" />
                  <p className="text-[11.5px] font-medium">First Continental · May statement matched</p>
                  <p className="text-[10.5px] text-tertiary">Jun 19, 2026</p>
                </li>
              </ol>
            </div>
          </div>
        </div>
        {/* ============ Statement Explorer ============ */}
        <div className="surface-card !p-0 overflow-hidden animate-rise-in">
          <div className="flex flex-wrap items-center justify-between gap-3 p-5 pb-4">
            <div>
              <h2 className="font-display font-bold text-[15px]">Statement Explorer</h2>
              <p className="text-[11px] mt-0.5 text-tertiary">Period 07 vs Period 06 · click a statement to preview</p>
            </div>
            <button type="button" className="btn btn-outline !text-[11.5px] !py-1.5">
              <i className="icon-download text-[12px]" />
              Export all (PDF)
            </button>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 u-border-top-1px-solid-border-subtle">
            <button
              type="button"
              className="text-left p-5 transition-colors duration-150 hover:bg-[var(--surface-sunken)] lg:border-e u-border-color-border-subtle"
            >
              <span className="flex items-center justify-between mb-3">
                <span className="grid place-items-center size-9 rounded-xl shrink-0 u-background-color-mix-in-oklab-color-primary-500-14-transpare">
                  <i className="icon-scale text-[15px] text-primary-600" />
                </span>
                <span className="badge-soft badge-success">
                  <i className="icon-arrow-up-right text-[9px]" />
                  +5.2%
                </span>
              </span>
              <span className="block text-[12px] font-semibold">Balance Sheet</span>
              <span className="block text-[10.5px] text-tertiary mb-2">Total assets vs prior period</span>
              <span className="block font-display font-extrabold text-[21px] leading-none counter-up">$1,730,070</span>
              <span className="block text-[10.5px] mt-1.5 text-tertiary">Prior: $1,644,300</span>
              <SparklineChart
                className="block -mx-1 mt-2"
                height={56}
                fillFrom={0.35}
                data={sparklines.balanceSheet.data}
                color={sparklines.balanceSheet.color}
              />
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold mt-3 text-primary-600">
                View statement <i className="icon-arrow-right text-[10px]" />
              </span>
            </button>
            <button
              type="button"
              className="text-left p-5 transition-colors duration-150 hover:bg-[var(--surface-sunken)] lg:border-e border-[var(--border-subtle)] border-t border-solid"
            >
              <span className="flex items-center justify-between mb-3">
                <span className="grid place-items-center size-9 rounded-xl shrink-0 u-background-color-mix-in-oklab-color-success-500-14-transpare-2">
                  <i className="icon-trending-up text-[15px] text-success-600" />
                </span>
                <span className="badge-soft badge-success">
                  <i className="icon-arrow-up-right text-[9px]" />
                  +8.7%
                </span>
              </span>
              <span className="block text-[12px] font-semibold">Income Statement</span>
              <span className="block text-[10.5px] text-tertiary mb-2">Net income vs prior period</span>
              <span className="block font-display font-extrabold text-[21px] leading-none counter-up">$261,840</span>
              <span className="block text-[10.5px] mt-1.5 text-tertiary">Prior: $240,900</span>
              <SparklineChart
                className="block -mx-1 mt-2"
                height={56}
                fillFrom={0.35}
                data={sparklines.incomeStatement.data}
                color={sparklines.incomeStatement.color}
              />
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold mt-3 text-primary-600">
                View statement <i className="icon-arrow-right text-[10px]" />
              </span>
            </button>
            <button
              type="button"
              className="text-left p-5 transition-colors duration-150 hover:bg-[var(--surface-sunken)] u-border-top-1px-solid-border-subtle"
            >
              <span className="flex items-center justify-between mb-3">
                <span className="grid place-items-center size-9 rounded-xl shrink-0 u-background-color-mix-in-oklab-color-warning-500-14-transpare">
                  <i className="icon-wallet text-[15px] text-warning-600" />
                </span>
                <span className="badge-soft badge-danger">
                  <i className="icon-arrow-down-right text-[9px]" />
                  -2.4%
                </span>
              </span>
              <span className="block text-[12px] font-semibold">Cash Flow Statement</span>
              <span className="block text-[10.5px] text-tertiary mb-2">Net cash position vs prior period</span>
              <span className="block font-display font-extrabold text-[21px] leading-none counter-up">$412,900</span>
              <span className="block text-[10.5px] mt-1.5 text-tertiary">Prior: $423,100</span>
              <SparklineChart
                className="block -mx-1 mt-2"
                height={56}
                fillFrom={0.35}
                data={sparklines.cashFlow.data}
                color={sparklines.cashFlow.color}
              />
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold mt-3 text-primary-600">
                View statement <i className="icon-arrow-right text-[10px]" />
              </span>
            </button>
          </div>
        </div>
        {/* ============ Tax Compliance + Month-End Closing ============ */}
        <div className="bento-grid">
          <div className="surface-card p-4 lg:p-5 col-span-12 lg:col-span-5 animate-rise-in">
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-display font-bold text-[15px]">Tax Compliance Center</h2>
              <span className="badge-soft badge-success">92% compliance</span>
            </div>
            <ul className="space-y-2.5">
              <li className="flex items-center justify-between gap-3 p-2.5 rounded-lg bg-sunken">
                <div className="min-w-0">
                  <p className="text-[12.5px] font-semibold truncate">Sales &amp; Use Tax (GST/VAT)</p>
                  <p className="text-[10.5px] text-tertiary">Due Aug 15, 2026</p>
                </div>
                <span className="font-semibold text-[12.5px] shrink-0">$18,240</span>
              </li>
              <li className="flex items-center justify-between gap-3 p-2.5 rounded-lg bg-sunken">
                <div className="min-w-0">
                  <p className="text-[12.5px] font-semibold truncate">Federal Payroll Tax (941)</p>
                  <p className="text-[10.5px] text-tertiary">Due Aug 5, 2026</p>
                </div>
                <span className="font-semibold text-[12.5px] shrink-0">$29,610</span>
              </li>
              <li className="flex items-center justify-between gap-3 p-2.5 rounded-lg u-background-color-mix-in-oklab-color-warning-500-10-surface-s">
                <div className="min-w-0">
                  <p className="text-[12.5px] font-semibold truncate">State Franchise Tax</p>
                  <p className="text-[10.5px] text-warning-600">Due in 3 days</p>
                </div>
                <span className="font-semibold text-[12.5px] shrink-0">$4,800</span>
              </li>
            </ul>
          </div>
          <div className="surface-card p-4 lg:p-5 col-span-12 lg:col-span-7 animate-rise-in accounting-dashboard-gradient-border">
            <div className="flex items-center justify-between mb-1">
              <h2 className="font-display font-bold text-[15px]">Month-End Closing Tracker</h2>
              <span className="badge-soft badge-info">Day 6 of 10</span>
            </div>
            <p className="text-[11px] mb-3 text-tertiary">July 2026 closing workflow</p>
            <div className="h-2 rounded-full overflow-hidden mb-4 bg-sunken">
              <div className="h-full rounded-full w-[62%] bg-[linear-gradient(90deg,var(--color-primary-500),var(--color-accent-500))]" />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-[11.5px]">
              <div className="flex items-center gap-2 p-2 rounded-lg bg-sunken">
                <i className="icon-check-circle-2 text-[13px] text-success-500" />
                <span className="flex-1">Journal Review</span>
              </div>
              <div className="flex items-center gap-2 p-2 rounded-lg bg-sunken">
                <i className="icon-check-circle-2 text-[13px] text-success-500" />
                <span className="flex-1">Adjustments</span>
              </div>
              <div className="flex items-center gap-2 p-2 rounded-lg bg-sunken">
                <i className="icon-check-circle-2 text-[13px] text-success-500" />
                <span className="flex-1">Accruals</span>
              </div>
              <div className="flex items-center gap-2 p-2 rounded-lg bg-sunken">
                <i className="icon-check-circle-2 text-[13px] text-success-500" />
                <span className="flex-1">Depreciation</span>
              </div>
              <div className="flex items-center gap-2 p-2 rounded-lg u-background-color-mix-in-oklab-color-warning-500-10-surface-s">
                <i className="icon-loader text-[13px] text-warning-500" />
                <span className="flex-1">تطبیق حساب‌ها</span>
              </div>
              <div className="flex items-center gap-2 p-2 rounded-lg u-background-color-mix-in-oklab-color-warning-500-10-surface-s">
                <i className="icon-loader text-[13px] text-warning-500" />
                <span className="flex-1">Intercompany Elim.</span>
              </div>
              <div className="flex items-center gap-2 p-2 rounded-lg bg-sunken">
                <i className="icon-circle text-[13px] text-tertiary" />
                <span className="flex-1">Financial Statements</span>
              </div>
              <div className="flex items-center gap-2 p-2 rounded-lg bg-sunken">
                <i className="icon-circle text-[13px] text-tertiary" />
                <span className="flex-1">Tax Review</span>
              </div>
              <div className="flex items-center gap-2 p-2 rounded-lg bg-sunken">
                <i className="icon-circle text-[13px] text-tertiary" />
                <span className="flex-1">Executive Approval</span>
              </div>
            </div>
            <p className="text-[10.5px] mt-3 text-tertiary">
              Owner: Lena Novak, Controller · Deadline Jul 31, 2026 · Priority: High
            </p>
          </div>
        </div>
        {/* ============ Fixed Assets ============ */}
        <div className="bento-grid">
          <div className="surface-card !p-0 overflow-hidden col-span-12 animate-rise-in">
            <div className="p-4 pb-3">
              <h2 className="font-display font-bold text-[15px]">Fixed Assets Register</h2>
              <p className="text-[11px] mt-0.5 text-tertiary">Book value &amp; depreciation by category</p>
            </div>
            <div className="overflow-x-auto scroll-thin">
              <table className="data-table w-full min-w-[420px]">
                <thead>
                  <tr>
                    <th scope="col">دسته‌بندی</th>
                    <th className="text-right" scope="col">
                      هزینه
                    </th>
                    <th className="text-right" scope="col">
                      Deprec.
                    </th>
                    <th className="text-right" scope="col">
                      Book Value
                    </th>
                  </tr>
                </thead>
                <tbody className="text-[12px]">
                  <tr>
                    <td className="">IT Equipment</td>
                    <td className="text-right">184,000.00</td>
                    <td className="text-right">62,400.00</td>
                    <td className="text-right font-semibold">121,600.00</td>
                  </tr>
                  <tr>
                    <td className="">Office Furniture</td>
                    <td className="text-right">62,000.00</td>
                    <td className="text-right">18,900.00</td>
                    <td className="text-right font-semibold">43,100.00</td>
                  </tr>
                  <tr>
                    <td className="">Vehicles</td>
                    <td className="text-right">98,000.00</td>
                    <td className="text-right">41,200.00</td>
                    <td className="text-right font-semibold">56,800.00</td>
                  </tr>
                  <tr>
                    <td className="">Leasehold Improvements</td>
                    <td className="text-right">146,000.00</td>
                    <td className="text-right">28,400.00</td>
                    <td className="text-right font-semibold">117,600.00</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-[10.5px] px-4 py-3 border-t u-border-color-border-subtle_color-text-tertiary">
              Capex this period: $18,400 · 2 assets disposed · forecast deprec. next period: $12,900
            </p>
          </div>
        </div>
        {/* ============ Vendor & Customer Insights ============ */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="surface-card !p-0 overflow-hidden animate-rise-in">
            <div className="p-4 pb-3">
              <h2 className="font-display font-bold text-[15px]">Top Vendors</h2>
              <p className="text-[11px] mt-0.5 text-tertiary">Outstanding balance &amp; risk level</p>
            </div>
            <div className="overflow-x-auto scroll-thin">
              <table className="data-table w-full min-w-[480px]">
                <thead>
                  <tr>
                    <th scope="col">فروشنده</th>
                    <th className="text-right" scope="col">
                      Balance
                    </th>
                    <th scope="col">Recent Payment</th>
                    <th scope="col">ریسک</th>
                  </tr>
                </thead>
                <tbody className="text-[12px]">
                  <tr>
                    <td className="font-medium">Northstar Supplies</td>
                    <td className="text-right">$6,140.00</td>
                    <td className="text-tertiary">Jul 12</td>
                    <td>
                      <span className="badge-soft badge-danger">زیاد</span>
                    </td>
                  </tr>
                  <tr>
                    <td className="font-medium">AWS</td>
                    <td className="text-right">$12,480.00</td>
                    <td className="text-tertiary">Jul 15</td>
                    <td>
                      <span className="badge-soft badge-neutral">کم</span>
                    </td>
                  </tr>
                  <tr>
                    <td className="font-medium">Meridian Office Leasing</td>
                    <td className="text-right">$14,000.00</td>
                    <td className="text-tertiary">Jun 30</td>
                    <td>
                      <span className="badge-soft badge-warning">متوسط</span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          <div className="surface-card !p-0 overflow-hidden animate-rise-in">
            <div className="p-4 pb-3">
              <h2 className="font-display font-bold text-[15px]">Top Customers</h2>
              <p className="text-[11px] mt-0.5 text-tertiary">Revenue &amp; collection status</p>
            </div>
            <div className="overflow-x-auto scroll-thin">
              <table className="data-table w-full min-w-[480px]">
                <thead>
                  <tr>
                    <th scope="col">مشتری</th>
                    <th className="text-right" scope="col">
                      درآمد
                    </th>
                    <th className="text-right" scope="col">
                      Credit Limit
                    </th>
                    <th scope="col">وضعیت</th>
                  </tr>
                </thead>
                <tbody className="text-[12px]">
                  <tr>
                    <td className="font-medium">Nimbus Retail Co.</td>
                    <td className="text-right">$284,600.00</td>
                    <td className="text-right">$100,000</td>
                    <td>
                      <span className="badge-soft badge-success">فعلی</span>
                    </td>
                  </tr>
                  <tr>
                    <td className="font-medium">Arcadia Health Systems</td>
                    <td className="text-right">$196,200.00</td>
                    <td className="text-right">$75,000</td>
                    <td>
                      <span className="badge-soft badge-success">فعلی</span>
                    </td>
                  </tr>
                  <tr>
                    <td className="font-medium">Blue Harbor Logistics</td>
                    <td className="text-right">$88,940.00</td>
                    <td className="text-right">$50,000</td>
                    <td>
                      <span className="badge-soft badge-danger">سررسید گذشته</span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
        {/* ============ Expense Claims + Recent Entries (kept) ============ */}
        <div className="bento-grid">
          <div className="surface-card !p-0 overflow-hidden col-span-12 lg:col-span-7 animate-rise-in">
            <div className="flex items-center justify-between gap-3 p-4 pb-3">
              <h2 className="font-display font-bold text-[15px]">Expense Claims</h2>
              <span className="badge-soft badge-neutral">12 this period</span>
            </div>
            <div className="overflow-x-auto scroll-thin">
              <table className="data-table w-full min-w-[560px]">
                <thead>
                  <tr>
                    <th scope="col">Employee</th>
                    <th scope="col">دسته‌بندی</th>
                    <th className="text-right" scope="col">
                      مبلغ
                    </th>
                    <th scope="col">وضعیت</th>
                  </tr>
                </thead>
                <tbody className="text-[12.5px]">
                  <tr>
                    <td className="font-medium">Dev Kapoor</td>
                    <td className="text-tertiary">Travel &amp; Lodging</td>
                    <td className="text-right  font-semibold">1,120.50</td>
                    <td>
                      <span className="badge-soft badge-warning">در انتظار</span>
                    </td>
                  </tr>
                  <tr>
                    <td className="font-medium">Priya Ramanathan</td>
                    <td className="text-tertiary">Client Meals</td>
                    <td className="text-right  font-semibold">184.20</td>
                    <td>
                      <span className="badge-soft badge-success">Reimbursed</span>
                    </td>
                  </tr>
                  <tr>
                    <td className="font-medium">Marco Alvarez</td>
                    <td className="text-tertiary">Software Subscription</td>
                    <td className="text-right  font-semibold">648.00</td>
                    <td>
                      <span className="badge-soft badge-success">Reimbursed</span>
                    </td>
                  </tr>
                  <tr>
                    <td className="font-medium">Sana Farooq</td>
                    <td className="text-tertiary">Office Supplies</td>
                    <td className="text-right  font-semibold">92.75</td>
                    <td>
                      <span className="badge-soft badge-danger">ردشده</span>
                    </td>
                  </tr>
                  <tr>
                    <td className="font-medium">Elena Ruiz</td>
                    <td className="text-tertiary">Conference Registration</td>
                    <td className="text-right  font-semibold">2,400.00</td>
                    <td>
                      <span className="badge-soft badge-warning">در انتظار</span>
                    </td>
                  </tr>
                  <tr>
                    <td className="font-medium">Marcus Cole</td>
                    <td className="text-tertiary">Client Dinner</td>
                    <td className="text-right  font-semibold">186.40</td>
                    <td>
                      <span className="badge-soft badge-success">تأییدشده</span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          <div className="surface-card p-4 lg:p-5 col-span-12 lg:col-span-5 animate-rise-in">
            <h2 className="font-display font-bold text-[15px] mb-3">Recent Entries</h2>
            <ul className="space-y-1 -mx-1.5">
              {recentEntries.map((entry) => (
                <li
                  key={entry.id}
                  className="flex items-start gap-3 px-1.5 py-2 rounded-lg hover:bg-[var(--surface-sunken)] cursor-pointer"
                  tabIndex={0}
                  aria-label={`View journal entry ${entry.id}`}
                  onClick={() => setSelectedEntry(entry)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      setSelectedEntry(entry);
                    }
                  }}
                >
                  <span className={`grid place-items-center size-7 rounded-full shrink-0 ${entry.iconClass} mt-0.5`}>
                    <i className={`${entry.icon} text-[11px]`} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[12.5px] font-medium">{entry.title}</p>
                    <p className="text-[10.5px] text-tertiary">
                      {entry.id} · {entry.time}
                    </p>
                  </div>
                  <span
                    className={`font-semibold text-[12px] shrink-0${entry.amountClass ? ` ${entry.amountClass}` : ""}`}
                  >
                    {entry.amountLabel}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
        {/* ============ Tax Due + Financial Documents ============ */}
        <div className="bento-grid">
          <div className="surface-card p-4 lg:p-5 col-span-12 lg:col-span-6 animate-rise-in">
            <h2 className="font-display font-bold text-[15px] mb-3">Tax Due</h2>
            <ul className="space-y-2.5">
              <li className="flex items-center justify-between gap-3 p-2.5 rounded-lg bg-sunken">
                <div className="min-w-0">
                  <p className="text-[12.5px] font-semibold truncate">Sales &amp; Use Tax</p>
                  <p className="text-[10.5px] text-tertiary">Due Aug 15, 2026</p>
                </div>
                <span className="font-semibold text-[12.5px] shrink-0">$18,240</span>
              </li>
              <li className="flex items-center justify-between gap-3 p-2.5 rounded-lg bg-sunken">
                <div className="min-w-0">
                  <p className="text-[12.5px] font-semibold truncate">Federal Payroll Tax (941)</p>
                  <p className="text-[10.5px] text-tertiary">Due Aug 5, 2026</p>
                </div>
                <span className="font-semibold text-[12.5px] shrink-0">$29,610</span>
              </li>
              <li className="flex items-center justify-between gap-3 p-2.5 rounded-lg u-background-color-mix-in-oklab-color-warning-500-10-surface-s">
                <div className="min-w-0">
                  <p className="text-[12.5px] font-semibold truncate">State Franchise Tax</p>
                  <p className="text-[10.5px] text-warning-600">Due in 3 days</p>
                </div>
                <span className="font-semibold text-[12.5px] shrink-0">$4,800</span>
              </li>
              <li className="flex items-center justify-between gap-3 p-2.5 rounded-lg bg-sunken">
                <div className="min-w-0">
                  <p className="text-[12.5px] font-semibold truncate">Estimated Corporate Income Tax</p>
                  <p className="text-[10.5px] text-tertiary">Due Sep 15, 2026</p>
                </div>
                <span className="font-semibold text-[12.5px] shrink-0">$62,400</span>
              </li>
            </ul>
          </div>
          <div className="surface-card p-4 lg:p-5 col-span-12 lg:col-span-6 animate-rise-in">
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-display font-bold text-[15px]">Financial Documents</h2>
              <Link to={all_routes.ledgerDocuments} className="text-[11px] font-semibold text-primary-600">
                مشاهده همه
              </Link>
            </div>
            <ul className="space-y-2">
              <li className="flex items-center gap-2.5 p-2 rounded-lg hover:bg-[var(--surface-sunken)]">
                <span className="grid place-items-center size-8 rounded-lg shrink-0 badge-solid-danger">
                  <i className="icon-file-text text-[13px]" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-[12px] font-semibold truncate">Q2 Financial Statements.pdf</p>
                  <p className="text-[10.5px] text-tertiary">2.4 MB · Jul 18</p>
                </div>
              </li>
              <li className="flex items-center gap-2.5 p-2 rounded-lg hover:bg-[var(--surface-sunken)]">
                <span className="grid place-items-center size-8 rounded-lg shrink-0 badge-solid-success">
                  <i className="icon-file-spreadsheet text-[13px]" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-[12px] font-semibold truncate">Trial_Balance_Jul26.xlsx</p>
                  <p className="text-[10.5px] text-tertiary">840 KB · Jul 20</p>
                </div>
              </li>
              <li className="flex items-center gap-2.5 p-2 rounded-lg hover:bg-[var(--surface-sunken)]">
                <span className="grid place-items-center size-8 rounded-lg shrink-0 badge-solid-info">
                  <i className="icon-receipt text-[13px]" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-[12px] font-semibold truncate">Vendor_Invoice_NS-2291.pdf</p>
                  <p className="text-[10.5px] text-tertiary">312 KB · Jul 19</p>
                </div>
              </li>
              <li className="flex items-center gap-2.5 p-2 rounded-lg hover:bg-[var(--surface-sunken)]">
                <span className="grid place-items-center size-8 rounded-lg shrink-0 badge-solid-neutral">
                  <i className="icon-file-check-2 text-[13px]" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-[12px] font-semibold truncate">Audit_Confirmation_2025.pdf</p>
                  <p className="text-[10.5px] text-tertiary">1.1 MB · Jul 12</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
        {/* ============ Disputed Transactions (kept) ============ */}
        <div className="surface-card !p-0 overflow-hidden animate-rise-in">
          <div className="flex items-center justify-between gap-3 p-4 pb-3">
            <div>
              <h2 className="font-display font-bold text-[15px]">Disputed Transactions</h2>
              <p className="text-[11px] mt-0.5 text-tertiary">
                Entries under review with vendors, customers or the bank
              </p>
            </div>
            <Link to={all_routes.ledgerExplorer} className="text-[11.5px] font-semibold text-primary-600">
              Resolution center
            </Link>
          </div>
          <div className="overflow-x-auto scroll-thin">
            <table className="data-table w-full min-w-[720px]">
              <thead>
                <tr>
                  <th scope="col">Entry #</th>
                  <th scope="col">Counterparty</th>
                  <th scope="col">دلیل</th>
                  <th className="text-right" scope="col">
                    مبلغ
                  </th>
                  <th scope="col">سن</th>
                  <th scope="col">وضعیت</th>
                </tr>
              </thead>
              <tbody className="text-[12.5px]">
                <tr>
                  <td className="font-semibold">JE-08402</td>
                  <td>Northstar Supplies</td>
                  <td className="text-tertiary">Duplicate vendor bill</td>
                  <td className="text-right  font-semibold">6,140.00</td>
                  <td className="text-tertiary">5 days</td>
                  <td>
                    <span className="badge-soft badge-danger">باز</span>
                  </td>
                </tr>
                <tr>
                  <td className="font-semibold">JE-08375</td>
                  <td>Nimbus Retail Co.</td>
                  <td className="text-tertiary">Payment amount mismatch</td>
                  <td className="text-right  font-semibold">2,480.00</td>
                  <td className="text-tertiary">9 days</td>
                  <td>
                    <span className="badge-soft badge-warning">Awaiting response</span>
                  </td>
                </tr>
                <tr>
                  <td className="font-semibold">JE-08349</td>
                  <td>First Continental Bank</td>
                  <td className="text-tertiary">Unrecognized bank charge</td>
                  <td className="text-right  font-semibold">148.00</td>
                  <td className="text-tertiary">12 days</td>
                  <td>
                    <span className="badge-soft badge-warning">Awaiting response</span>
                  </td>
                </tr>
                <tr>
                  <td className="font-semibold">JE-08311</td>
                  <td>Sana Farooq · Expense</td>
                  <td className="text-tertiary">Missing receipt</td>
                  <td className="text-right  font-semibold">92.75</td>
                  <td className="text-tertiary">18 days</td>
                  <td>
                    <span className="badge-soft badge-neutral">ارجاع‌شده</span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="flex items-center justify-between gap-3 p-3.5 border-t border-color-subtle">
            <p className="text-[11.5px] text-tertiary">4 open disputes · $8,860.75 total</p>
            <span className="text-[11px] font-semibold text-danger-600">1 needs escalation follow-up</span>
          </div>
        </div>
      </main>
      <AccountingDashboardModal entry={selectedEntry} onEntryClose={() => setSelectedEntry(null)} />
    </>
  );
};

export default AccountingDashboard;
