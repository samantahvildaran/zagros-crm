import { useEffect, useState } from "react";
import Chart from "react-apexcharts";
import { Link } from "react-router-dom";
import Breadcrumb from "../../components/breadcrumb/breadcrumb";
import ImageWithBasePath from "../../components/image-with-base-path";
import { all_routes } from "../../routes/all_routes";
import { paymentVolumeOptions, paymentVolumeSeries } from "./charts/bankingDashboardCharts";
import BankingDashboardModal, { type BankTransaction } from "./modal/bankingDashboardModal";

const HEALTH_SCORE = 96;
// Circumference of the gauge arc (r = 72).
const GAUGE_LENGTH = 452.39;

const recentTransactions: BankTransaction[] = [
  {
    id: "txn-blue-bottle",
    merchant: "Blue Bottle Coffee",
    icon: "icon-coffee",
    iconClass: "badge-solid-neutral",
    date: "Jul 22, 2026",
    kind: "Dining",
    amount: "−$6.80",
    amountClass: "text-danger-500",
    time: "Jul 22, 2026, 8:41 AM",
    category: "Dining & Coffee",
    methodLabel: "Card used",
    method: "•••• 4721",
    status: "Posted",
    statusClass: "badge-success",
  },
  {
    id: "txn-castillo-payroll",
    merchant: "Payroll — Castillo Studio",
    icon: "icon-arrow-down-left",
    iconClass: "badge-solid-success",
    date: "Jul 21, 2026",
    kind: "Deposit",
    amount: "+$8,200.00",
    amountClass: "text-success-600",
    time: "Jul 21, 2026, 6:00 AM",
    category: "Salary Deposit",
    methodLabel: "Deposited to",
    method: "•••• 2290",
    status: "Posted",
    statusClass: "badge-success",
  },
  {
    id: "txn-delta",
    merchant: "Delta Air Lines",
    icon: "icon-plane",
    iconClass: "badge-solid-info",
    date: "Jul 20, 2026",
    kind: "Travel",
    amount: "−$412.30",
    amountClass: "text-danger-500",
    time: "Jul 20, 2026, 2:15 PM",
    category: "Travel & Airfare",
    methodLabel: "Card used",
    method: "•••• 4721",
    status: "Posted",
    statusClass: "badge-success",
  },
  {
    id: "txn-whole-foods",
    merchant: "Whole Foods Market",
    icon: "icon-shopping-bag",
    iconClass: "badge-solid-warning",
    date: "Jul 20, 2026",
    kind: "Groceries",
    amount: "−$128.44",
    amountClass: "text-danger-500",
    time: "Jul 20, 2026, 6:32 PM",
    category: "Groceries",
    methodLabel: "Card used",
    method: "•••• 4721",
    status: "Posted",
    statusClass: "badge-success",
  },
  {
    id: "txn-pge",
    merchant: "Pacific Gas & Electric",
    icon: "icon-zap",
    iconClass: "badge-solid-accent",
    date: "Jul 19, 2026",
    kind: "Utilities",
    amount: "−$186.12",
    amountClass: "text-danger-500",
    time: "Jul 19, 2026, 9:00 AM",
    category: "Utilities",
    methodLabel: "Autopay from",
    method: "•••• 2290",
    status: "Posted",
    statusClass: "badge-success",
  },
  {
    id: "txn-netflix",
    merchant: "Netflix",
    icon: "icon-film",
    iconClass: "badge-solid-neutral",
    date: "Jul 18, 2026",
    kind: "Subscription",
    amount: "−$19.99",
    amountClass: "text-danger-500",
    time: "Jul 18, 2026, 12:04 AM",
    category: "Subscriptions",
    methodLabel: "Card used",
    method: "•••• 4721",
    status: "Pending",
    statusClass: "badge-warning",
  },
];

const tableTransactionIds = ["TXN-482910", "TXN-482887", "TXN-482863", "TXN-482811", "TXN-482780"];

const BankingDashboard = () => {
  const [gaugeFilled, setGaugeFilled] = useState(false);
  const [selectedTransaction, setSelectedTransaction] = useState<BankTransaction | null>(null);
  const [transferOpen, setTransferOpen] = useState(false);
  const [selectedRows, setSelectedRows] = useState<string[]>([]);
  const allRowsSelected = selectedRows.length === tableTransactionIds.length;

  useEffect(() => {
    const frame = requestAnimationFrame(() => setGaugeFilled(true));
    return () => cancelAnimationFrame(frame);
  }, []);

  const toggleRow = (id: string) =>
    setSelectedRows((rows) => (rows.includes(id) ? rows.filter((row) => row !== id) : [...rows, id]));

  return (
    <>
      <Breadcrumb title="بانکداری" />
      <main className="p-4 lg:p-6 space-y-6 max-w-full mx-auto w-full">
        {/* ============ Page Title + Toolbar ============ */}
        <div className="flex flex-wrap items-start justify-between gap-4">
          <h1 className="font-display font-bold text-[21px]">Digital Banking Operations Center</h1>
        </div>
        {/* ============ Banking Health Overview (Hero) ============ */}
        <div className="navy-panel surface-card is-interactive p-6 lg:p-8 animate-rise-in relative overflow-hidden">
          <div className="absolute -top-24 -end-24 size-80 rounded-full bg-[radial-gradient(circle,rgb(110_231_183_/_0.32),transparent_70%)]" />
          <div className="absolute -bottom-28 -start-20 size-80 rounded-full bg-[radial-gradient(circle,rgb(221_169_44_/_0.22),transparent_70%)]" />
          <div className="absolute inset-0 opacity-[0.05] u-background-image-radial-gradient-rgb-255-255-255-0-6-1px-tra" />
          <div className="relative flex flex-wrap items-center justify-between gap-3 mb-6">
            <div className="flex items-center gap-2.5">
              <span className="size-2 rounded-full banking-dashboard-pulse-dot-mint" />
              <p className="text-[11px] uppercase tracking-[0.12em] opacity-70 font-semibold">
                Real-Time Institutional Health
              </p>
            </div>
            <p className="text-[11px] opacity-50">Updated 2 min ago · Auto-refresh every 5 min</p>
          </div>
          <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Score gauge */}
            <div className="lg:col-span-3 flex flex-col items-center text-center lg:border-e lg:pe-6 u-border-color-rgb-255-255-255-0-1">
              <div className="relative size-[168px] grid place-items-center">
                <svg viewBox="0 0 168 168" className="size-full -rotate-90">
                  <defs>
                    <linearGradient id="healthGaugeGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#38bdf8" />
                      <stop offset="55%" stopColor="#6EE7B7" />
                      <stop offset="100%" stopColor="#DDA92C" />
                    </linearGradient>
                  </defs>
                  {/* Track with zone ticks */}
                  <circle cx={84} cy={84} r={72} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth={10} />
                  <circle
                    cx={84}
                    cy={84}
                    r={72}
                    fill="none"
                    stroke="url(#healthGaugeGradient)"
                    strokeWidth={10}
                    strokeLinecap="round"
                    strokeDasharray={GAUGE_LENGTH}
                    className="transition-[stroke-dashoffset] duration-[1200ms] ease-out"
                    style={{ strokeDashoffset: gaugeFilled ? GAUGE_LENGTH * (1 - HEALTH_SCORE / 100) : GAUGE_LENGTH }}
                  />
                  {/* Tick marks every 10 score points */}
                  <g stroke="rgba(255,255,255,0.18)" strokeWidth="1.5">
                    <line x1={84} y1={6} x2={84} y2={14} />
                    <line x1={84} y1={154} x2={84} y2={162} transform="rotate(180 84 84)" />
                  </g>
                </svg>
                <div className="absolute inset-0 grid place-items-center pointer-events-none">
                  <div>
                    <p className="font-display font-extrabold text-[34px] leading-none counter-up [text-shadow:0_0_24px_rgb(110_231_183_/_0.5)]">
                      96
                    </p>
                    <p className="text-[9.5px] uppercase tracking-wide opacity-50 mt-0.5">out of 100</p>
                  </div>
                </div>
                <span aria-hidden="true" className="absolute size-2.5 rounded-full banking-dashboard-gauge-dot" />
              </div>
              <p className="text-[13.5px] font-display font-bold -mt-2">Bank Health Score</p>
              <span className="badge-soft badge-success mt-2">
                <i className="icon-check-circle text-[10px]" />
                سالم
              </span>
              <p className="text-[10.5px] opacity-50 mt-3 leading-snug">
                Composite of liquidity, capital, and operational signals across all divisions.
              </p>
            </div>
            {/* Metrics grid */}
            <div className="lg:col-span-6 grid grid-cols-2 sm:grid-cols-3 gap-x-4 gap-y-5 lg:border-e lg:px-2 u-border-color-rgb-255-255-255-0-1">
              <div>
                <p className="text-[9.5px] uppercase tracking-wide opacity-55 flex items-center gap-1">
                  <i className="icon-droplet text-[10px]" />
                  Liquidity Ratio
                </p>
                <p className="font-display font-bold text-[19px] mt-1">142%</p>
                <p className="text-[10px] mt-0.5 u-color-6ee7b7">
                  <i className="icon-arrow-up-right text-[9px]" /> 3.1 pts
                </p>
              </div>
              <div>
                <p className="text-[9.5px] uppercase tracking-wide opacity-55 flex items-center gap-1">
                  <i className="icon-shield text-[10px]" />
                  Capital Adequacy
                </p>
                <p className="font-display font-bold text-[19px] mt-1">18.4%</p>
                <p className="text-[10px] opacity-50 mt-0.5">Basel III min: 10.5%</p>
              </div>
              <div>
                <p className="text-[9.5px] uppercase tracking-wide opacity-55 flex items-center gap-1">
                  <i className="icon-piggy-bank text-[10px]" />
                  Total Deposits
                </p>
                <p className="font-display font-bold text-[19px] mt-1">$4.82B</p>
                <p className="text-[10px] mt-0.5 u-color-6ee7b7">
                  <i className="icon-arrow-up-right text-[9px]" /> 2.4% QoQ
                </p>
              </div>
              <div>
                <p className="text-[9.5px] uppercase tracking-wide opacity-55 flex items-center gap-1">
                  <i className="icon-file-text text-[10px]" />
                  Loan Portfolio
                </p>
                <p className="font-display font-bold text-[19px] mt-1">$3.16B</p>
                <p className="text-[10px] opacity-50 mt-0.5">NPL ratio 1.2%</p>
              </div>
              <div>
                <p className="text-[9.5px] uppercase tracking-wide opacity-55 flex items-center gap-1">
                  <i className="icon-users text-[10px]" />
                  Customer Growth
                </p>
                <p className="font-display font-bold text-[19px] mt-1 u-color-6ee7b7">+8.6%</p>
                <p className="text-[10px] opacity-50 mt-0.5">vs. +5.2% last qtr</p>
              </div>
              <div>
                <p className="text-[9.5px] uppercase tracking-wide opacity-55 flex items-center gap-1">
                  <i className="icon-briefcase text-[10px]" />
                  Treasury Position
                </p>
                <p className="font-display font-bold text-[19px] mt-1">$612M</p>
                <p className="text-[10px] opacity-50 mt-0.5">Fully hedged</p>
              </div>
              <div>
                <p className="text-[9.5px] uppercase tracking-wide opacity-55 flex items-center gap-1">
                  <i className="icon-activity text-[10px]" />
                  Transaction Volume
                </p>
                <p className="font-display font-bold text-[19px] mt-1">2.4M / day</p>
                <p className="text-[10px] mt-0.5 u-color-6ee7b7">
                  <i className="icon-arrow-up-right text-[9px]" /> Peak load
                </p>
              </div>
              <div>
                <p className="text-[9.5px] uppercase tracking-wide opacity-55 flex items-center gap-1">
                  <i className="icon-server text-[10px]" />
                  System Uptime
                </p>
                <p className="font-display font-bold text-[19px] mt-1">99.98%</p>
                <p className="text-[10px] opacity-50 mt-0.5">30-day SLA: 99.9%</p>
              </div>
              <div>
                <p className="text-[9.5px] uppercase tracking-wide opacity-55 flex items-center gap-1">
                  <i className="icon-check-circle text-[10px]" />
                  Operational Status
                </p>
                <p className="font-display font-bold text-[19px] mt-1 u-color-6ee7b7">پایدار</p>
                <p className="text-[10px] opacity-50 mt-0.5">All systems nominal</p>
              </div>
            </div>
            {/* AI summary */}
            <div className="lg:col-span-3 rounded-2xl p-4 self-stretch flex flex-col banking-dashboard-insight-panel">
              <p className="text-[10.5px] uppercase tracking-wide opacity-70 flex items-center gap-1.5 font-semibold">
                <span className="grid place-items-center size-5 rounded-full bg-[linear-gradient(135deg,#7c5cff,#38bdf8)]">
                  <i className="icon-sparkles text-[10px] text-white" />
                </span>
                خلاصه هوش مصنوعی
              </p>
              <p className="text-[12.5px] leading-relaxed mt-3">
                Today's banking status is <strong>سالم</strong>. Liquidity remains well above regulatory minimums,
                deposit growth is outpacing withdrawals, and fraud exposure is contained to 2 flagged cases under active
                review.
              </p>
              <Link
                to={all_routes.generatedReports}
                className="mt-auto pt-4 text-[11px] font-semibold flex items-center gap-1 opacity-80 hover:opacity-100 transition-opacity text-[#93c5fd]"
              >
                View full report <i className="icon-arrow-right text-[10px]" />
              </Link>
            </div>
          </div>
        </div>
        {/* ============ Hero: Virtual Card + Balance ============ */}
        <div className="bento-grid">
          {/* Hero Virtual Card */}
          <div className="col-span-12 lg:col-span-5 rounded-2xl p-5 lg:p-6 relative overflow-hidden animate-rise-in bg-[radial-gradient(120%_140%_at_100%_0%,#2a3560_0%,#10142b_55%,#060810_100%)] text-[#fff] min-h-[300px]">
            <div className="absolute -top-16 -end-16 size-56 rounded-full bg-[radial-gradient(circle,rgb(124_92_255_/_0.35),transparent_70%)]" />
            <div className="absolute -bottom-20 -start-10 size-64 rounded-full bg-[radial-gradient(circle,rgb(56_189_248_/_0.22),transparent_70%)]" />
            <div className="relative flex items-start justify-between">
              <div>
                <p className="text-[10.5px] uppercase tracking-wider opacity-70">Meridian Private Bank</p>
                <p className="text-[13px] font-display font-bold mt-0.5">Infinite Platinum</p>
              </div>
              <span className="grid place-items-center size-9 rounded-full bg-[rgb(255_255_255_/_0.12)] backdrop-blur-[6px]">
                <i className="icon-wifi text-[15px] u-transform-rotate-90deg" />
              </span>
            </div>
            <div className="relative mt-9">
              <span className="inline-block rounded-md w-[38px] h-[28px] bg-[linear-gradient(135deg,#e8c766,#b9902f)] opacity-90" />
            </div>
            <p className="relative font-mono text-[19px] tracking-[0.18em] mt-4">
              •••• &nbsp;•••• &nbsp;•••• &nbsp;4721
            </p>
            <div className="relative mt-6 pt-4 flex items-center justify-between u-border-top-1px-solid-rgb-255-255-255-0-12">
              <div>
                <p className="text-[9.5px] uppercase opacity-60">موجودی قابل استفاده</p>
                <p className="font-display font-extrabold text-[22px] mt-0.5 counter-up">$48,216.90</p>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="size-1.5 rounded-full banking-dashboard-pulse-dot-emerald" />
                <span className="text-[10.5px] opacity-80">Card active</span>
              </div>
            </div>
            <div className="relative mt-4">
              <div className="flex items-center justify-between text-[10.5px] mb-1 opacity-80">
                <span>Monthly spend</span>
                <span className="font-semibold">$4,120 / $8,000 limit</span>
              </div>
              <div className="h-1.5 rounded-full overflow-hidden u-background-rgb-255-255-255-0-14">
                <div className="h-full rounded-full w-[51.5%] bg-[linear-gradient(90deg,#7c5cff,#38bdf8)]" />
              </div>
            </div>
          </div>
          {/* Total Balance Summary */}
          <div className="surface-card is-interactive col-span-12 sm:col-span-6 lg:col-span-7 p-5 lg:p-6 animate-rise-in flex flex-col">
            <div className="flex items-center justify-between">
              <p className="text-[11.5px] text-tertiary">Total Net Worth</p>
              <span className="badge-soft badge-success">
                <i className="icon-arrow-up-right text-[9px]" />
                4.8% MoM
              </span>
            </div>
            <h2 className="font-display font-extrabold text-[28px] leading-none mt-2 counter-up">$182,946.12</h2>
            <p className="text-[11px] mt-1 text-tertiary">Across 4 linked accounts</p>
            <ul className="space-y-2.5 mt-4">
              <li className="flex items-center gap-3 rounded-xl p-2.5 bg-sunken border-s-[3px] border-solid u-border-color-primary-500">
                <span className="grid place-items-center size-8 rounded-lg shrink-0 u-background-color-primary-50_color-color-primary-600">
                  <i className="icon-landmark text-[13px]" />
                </span>
                <span className="min-w-0 flex-1 text-[12px] font-medium">Checking</span>
                <span className="text-[10.5px] text-tertiary shrink-0">26%</span>
                <span className="font-display font-bold text-[13.5px] shrink-0 w-14 text-end">$48.2K</span>
              </li>
              <li className="flex items-center gap-3 rounded-xl p-2.5 bg-sunken border-s-[3px] border-solid u-border-color-success-500">
                <span className="grid place-items-center size-8 rounded-lg shrink-0 u-background-color-success-50_color-color-success-600">
                  <i className="icon-piggy-bank text-[13px]" />
                </span>
                <span className="min-w-0 flex-1 text-[12px] font-medium">Savings</span>
                <span className="text-[10.5px] text-tertiary shrink-0">53%</span>
                <span className="font-display font-bold text-[13.5px] shrink-0 w-14 text-end">$96.4K</span>
              </li>
              <li className="flex items-center gap-3 rounded-xl p-2.5 bg-sunken border-s-[3px] border-solid u-border-color-info-500">
                <span className="grid place-items-center size-8 rounded-lg shrink-0 u-background-color-info-50_color-color-info-600">
                  <i className="icon-briefcase text-[13px]" />
                </span>
                <span className="min-w-0 flex-1 text-[12px] font-medium">کسب‌وکار</span>
                <span className="text-[10.5px] text-tertiary shrink-0">21%</span>
                <span className="font-display font-bold text-[13.5px] shrink-0 w-14 text-end">$38.3K</span>
              </li>
            </ul>
          </div>
        </div>
        {/* ============ Accounts + Card Limits + Loans ============ */}
        <div className="bento-grid">
          {/* Accounts */}
          <div className="surface-card is-interactive col-span-12 lg:col-span-5 p-5 lg:p-6 animate-rise-in">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display font-bold text-[15px]">My Accounts</h2>
              <Link to="#" className="text-[11.5px] font-semibold text-primary-600">
                مدیریت
              </Link>
            </div>
            <ul className="space-y-1 -mx-1.5">
              <li className="flex items-center gap-3 px-1.5 py-2.5 rounded-lg hover:bg-[var(--surface-sunken)]">
                <span className="grid place-items-center size-10 rounded-xl shrink-0 badge-solid-primary">
                  <i className="icon-wallet text-[16px]" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[12.5px] font-semibold truncate">Everyday Checking</span>
                  <span className="block text-[10.5px] text-tertiary">•••• 2290 · Primary</span>
                </span>
                <span className="font-display font-bold text-[14px] shrink-0">$48,216.90</span>
              </li>
              <li className="flex items-center gap-3 px-1.5 py-2.5 rounded-lg hover:bg-[var(--surface-sunken)]">
                <span className="grid place-items-center size-10 rounded-xl shrink-0 badge-solid-success">
                  <i className="icon-piggy-bank text-[16px]" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[12.5px] font-semibold truncate">High-Yield Savings</span>
                  <span className="block text-[10.5px] text-tertiary">•••• 7715 · 4.35% APY</span>
                </span>
                <span className="font-display font-bold text-[14px] shrink-0">$96,402.55</span>
              </li>
              <li className="flex items-center gap-3 px-1.5 py-2.5 rounded-lg hover:bg-[var(--surface-sunken)]">
                <span className="grid place-items-center size-10 rounded-xl shrink-0 badge-solid-info">
                  <i className="icon-briefcase text-[16px]" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[12.5px] font-semibold truncate">Business Operating</span>
                  <span className="block text-[10.5px] text-tertiary">•••• 0043 · Castillo Studio LLC</span>
                </span>
                <span className="font-display font-bold text-[14px] shrink-0">$38,304.12</span>
              </li>
              <li className="flex items-center gap-3 px-1.5 py-2.5 rounded-lg hover:bg-[var(--surface-sunken)]">
                <span className="grid place-items-center size-10 rounded-xl shrink-0 badge-solid-warning">
                  <i className="icon-trending-up text-[16px]" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[12.5px] font-semibold truncate">Brokerage Cash Sweep</span>
                  <span className="block text-[10.5px] text-tertiary">•••• 5561 · Linked</span>
                </span>
                <span className="font-display font-bold text-[14px] shrink-0">$22.55</span>
              </li>
            </ul>
            <div className="flex items-center justify-between mt-3 pt-3 u-border-top-1px-solid-border-subtle">
              <span className="text-[11.5px] text-tertiary">Combined balance · 4 accounts</span>
              <span className="font-display font-bold text-[15px]">$182,946.12</span>
            </div>
          </div>
          {/* Card Limits */}
          <div className="surface-card is-interactive col-span-12 sm:col-span-6 lg:col-span-4 p-5 lg:p-6 animate-rise-in flex flex-col">
            <h2 className="font-display font-bold text-[15px] mb-4">Card Limits</h2>
            <div className="space-y-4">
              <div>
                <div className="flex items-center justify-between text-[11.5px] mb-1.5">
                  <span className="flex items-center gap-1.5 font-medium">
                    <i className="icon-credit-card text-[12px]" />
                    Platinum •••• 4721
                  </span>
                  <span className="text-tertiary">$4,120 / $8,000</span>
                </div>
                <div className="flex gap-1">
                  <div className="h-2 flex-1 rounded-sm u-background-color-primary-500" />
                  <div className="h-2 flex-1 rounded-sm u-background-color-primary-500" />
                  <div className="h-2 flex-1 rounded-sm u-background-color-primary-500" />
                  <div className="h-2 flex-1 rounded-sm u-background-color-primary-500" />
                  <div className="h-2 flex-1 rounded-sm u-background-color-primary-500" />
                  <div className="h-2 flex-1 rounded-sm bg-sunken" />
                  <div className="h-2 flex-1 rounded-sm bg-sunken" />
                  <div className="h-2 flex-1 rounded-sm bg-sunken" />
                  <div className="h-2 flex-1 rounded-sm bg-sunken" />
                  <div className="h-2 flex-1 rounded-sm bg-sunken" />
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between text-[11.5px] mb-1.5">
                  <span className="flex items-center gap-1.5 font-medium">
                    <i className="icon-credit-card text-[12px]" />
                    Business •••• 0043
                  </span>
                  <span className="text-tertiary">$2,860 / $5,000</span>
                </div>
                <div className="flex gap-1">
                  <div className="h-2 flex-1 rounded-sm u-background-color-info-500" />
                  <div className="h-2 flex-1 rounded-sm u-background-color-info-500" />
                  <div className="h-2 flex-1 rounded-sm u-background-color-info-500" />
                  <div className="h-2 flex-1 rounded-sm u-background-color-info-500" />
                  <div className="h-2 flex-1 rounded-sm u-background-color-info-500" />
                  <div className="h-2 flex-1 rounded-sm u-background-color-info-500" />
                  <div className="h-2 flex-1 rounded-sm bg-sunken" />
                  <div className="h-2 flex-1 rounded-sm bg-sunken" />
                  <div className="h-2 flex-1 rounded-sm bg-sunken" />
                  <div className="h-2 flex-1 rounded-sm bg-sunken" />
                </div>
              </div>
              <div className="rounded-xl p-2.5 -mx-2.5 u-background-color-mix-in-oklab-color-warning-500-8-transparen">
                <div className="flex items-center justify-between text-[11.5px] mb-1.5">
                  <span className="flex items-center gap-1.5 font-medium">
                    <i className="icon-credit-card text-[12px]" />
                    Travel Rewards •••• 9034
                  </span>
                  <span className="font-semibold text-warning-500">$3,780 / $4,000</span>
                </div>
                <div className="flex gap-1">
                  <div className="h-2 flex-1 rounded-sm u-background-color-warning-500" />
                  <div className="h-2 flex-1 rounded-sm u-background-color-warning-500" />
                  <div className="h-2 flex-1 rounded-sm u-background-color-warning-500" />
                  <div className="h-2 flex-1 rounded-sm u-background-color-warning-500" />
                  <div className="h-2 flex-1 rounded-sm u-background-color-warning-500" />
                  <div className="h-2 flex-1 rounded-sm u-background-color-warning-500" />
                  <div className="h-2 flex-1 rounded-sm u-background-color-warning-500" />
                  <div className="h-2 flex-1 rounded-sm u-background-color-warning-500" />
                  <div className="h-2 flex-1 rounded-sm u-background-color-danger-500" />
                  <div className="h-2 flex-1 rounded-sm bg-sunken" />
                </div>
                <p className="text-[10.5px] mt-1.5 text-warning-500 flex items-center gap-1">
                  <i className="icon-alert-triangle text-[11px]" />
                  Nearing limit — consider a payment
                </p>
              </div>
            </div>
            <div className="mt-4 pt-4 mt-auto u-border-top-1px-solid-border-subtle">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[10.5px] text-tertiary">Total across 3 cards</p>
                  <p className="font-display font-bold text-[16px] mt-0.5">
                    $10,760 <span className="text-tertiary font-normal text-[11.5px]">/ $17,000</span>
                  </p>
                </div>
                <Link to="#" className="text-[11.5px] font-semibold text-primary-600">
                  Manage Cards
                </Link>
              </div>
              <div className="h-1.5 rounded-full overflow-hidden bg-sunken mt-3">
                <div className="h-full rounded-full w-[63.3%] bg-[var(--color-primary-500)]" />
              </div>
              <p className="text-[10px] text-tertiary mt-1.5">63% of combined limit used this cycle</p>
            </div>
          </div>
          {/* Market Watch */}
          <div className="surface-card is-interactive col-span-12 sm:col-span-6 lg:col-span-3 p-5 lg:p-6 animate-rise-in">
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-display font-bold text-[15px]">رصد بازار</h2>
              <span className="size-1.5 rounded-full shrink-0 banking-dashboard-pulse-dot-success" />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div className="rounded-xl p-2.5 bg-sunken">
                <p className="text-[9.5px] text-tertiary truncate">Fed Funds Rate</p>
                <p className="font-display font-bold text-[13px] mt-0.5">5.33%</p>
                <span className="badge-soft badge-neutral text-[9px] mt-1 inline-block">Hold</span>
              </div>
              <div className="rounded-xl p-2.5 bg-sunken">
                <p className="text-[9.5px] text-tertiary truncate">SOFR (O/N)</p>
                <p className="font-display font-bold text-[13px] mt-0.5">5.31%</p>
                <span className="text-[9.5px] font-semibold text-danger-500 flex items-center gap-0.5 mt-1">
                  <i className="icon-arrow-down-right text-[9px]" />
                  0.02%
                </span>
              </div>
              <div className="rounded-xl p-2.5 bg-sunken">
                <p className="text-[9.5px] text-tertiary truncate">10Y Treasury</p>
                <p className="font-display font-bold text-[13px] mt-0.5">4.28%</p>
                <span className="text-[9.5px] font-semibold text-success-600 flex items-center gap-0.5 mt-1">
                  <i className="icon-arrow-up-right text-[9px]" />
                  0.06%
                </span>
              </div>
              <div className="rounded-xl p-2.5 bg-sunken">
                <p className="text-[9.5px] text-tertiary truncate">S&amp;P 500</p>
                <p className="font-display font-bold text-[13px] mt-0.5">5,624.1</p>
                <span className="text-[9.5px] font-semibold text-success-600 flex items-center gap-0.5 mt-1">
                  <i className="icon-arrow-up-right text-[9px]" />
                  0.41%
                </span>
              </div>
              <div className="rounded-xl p-2.5 bg-sunken">
                <p className="text-[9.5px] text-tertiary truncate">Gold (oz)</p>
                <p className="font-display font-bold text-[13px] mt-0.5">$2,412</p>
                <span className="text-[9.5px] font-semibold text-success-600 flex items-center gap-0.5 mt-1">
                  <i className="icon-arrow-up-right text-[9px]" />
                  0.18%
                </span>
              </div>
              <div className="rounded-xl p-2.5 bg-sunken">
                <p className="text-[9.5px] text-tertiary truncate">VIX</p>
                <p className="font-display font-bold text-[13px] mt-0.5">13.9</p>
                <span className="text-[9.5px] font-semibold text-danger-500 flex items-center gap-0.5 mt-1">
                  <i className="icon-arrow-down-right text-[9px]" />
                  1.2%
                </span>
              </div>
            </div>
            <p className="text-[10.5px] mt-3 text-tertiary">Updated 2 minutes ago · refreshes every 5 min</p>
          </div>
        </div>
        {/* ============ Recent Transactions + Transfers ============ */}
        <div className="bento-grid">
          {/* Recent Transactions */}
          <div className="surface-card is-interactive col-span-12 lg:col-span-7 p-5 lg:p-6 animate-rise-in">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display font-bold text-[15px]">تراکنش‌های اخیر</h2>
              <Link to={all_routes.transactionsList} className="text-[11.5px] font-semibold text-primary-600">
                مشاهده همه
              </Link>
            </div>
            <ul className="space-y-1 -mx-1.5">
              {recentTransactions.map((transaction) => (
                <li
                  key={transaction.id}
                  className="flex items-center gap-3 px-1.5 py-2.5 rounded-lg hover:bg-[var(--surface-sunken)] cursor-pointer"
                  tabIndex={0}
                  aria-label={`View transaction: ${transaction.merchant}`}
                  onClick={() => setSelectedTransaction(transaction)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      setSelectedTransaction(transaction);
                    }
                  }}
                >
                  <span className={`grid place-items-center size-9 rounded-xl shrink-0 ${transaction.iconClass}`}>
                    <i className={`${transaction.icon} text-[16px]`} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[12.5px] font-semibold truncate">{transaction.merchant}</span>
                    <span className="block text-[10.5px] text-tertiary">
                      {transaction.date} · {transaction.kind}
                    </span>
                  </span>
                  <span className={`font-semibold text-[13px] shrink-0 ${transaction.amountClass}`}>
                    {transaction.amount}
                  </span>
                </li>
              ))}
            </ul>
          </div>
          {/* Recent Transfers */}
          <div className="surface-card is-interactive col-span-12 lg:col-span-5 p-5 lg:p-6 animate-rise-in">
            <div className="flex items-center justify-between mb-1">
              <h2 className="font-display font-bold text-[15px]">Recent Transfers</h2>
              <Link to={all_routes.transferHistory} className="text-[11.5px] font-semibold text-primary-600">
                مشاهده همه
              </Link>
            </div>
            <p className="text-[11px] text-tertiary mb-3">$3,730.50 sent · 6 transfers this week</p>
            <ul>
              <li className="flex items-center gap-3 py-3 border-b u-border-color-border-subtle">
                <span className="relative shrink-0">
                  <ImageWithBasePath
                    src="assets/img/avatar/avatar-03.jpg"
                    alt="Jordan Mills profile photo"
                    className="size-10 rounded-full object-cover"
                  />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[12.5px] font-semibold truncate">Jordan Mills</span>
                  <span className="block text-[10.5px] text-tertiary">Zelle · Jul 21</span>
                </span>
                <span className="text-end shrink-0">
                  <span className="block font-semibold text-[13px]">$450.00</span>
                  <span className="block text-[9.5px] text-success-600">تکمیل‌شده</span>
                </span>
              </li>
              <li className="flex items-center gap-3 py-3 border-b u-border-color-border-subtle">
                <span className="relative shrink-0">
                  <ImageWithBasePath
                    src="assets/img/avatar/avatar-16.jpg"
                    alt="Priya Sharma profile photo"
                    className="size-10 rounded-full object-cover"
                  />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[12.5px] font-semibold truncate">Priya Sharma</span>
                  <span className="block text-[10.5px] text-tertiary">Wire · Jul 20</span>
                </span>
                <span className="text-end shrink-0">
                  <span className="block font-semibold text-[13px]">$2,100.00</span>
                  <span className="block text-[9.5px] text-warning-500">در حال پردازش</span>
                </span>
              </li>
              <li className="flex items-center gap-3 py-3 border-b u-border-color-border-subtle">
                <span className="relative shrink-0">
                  <ImageWithBasePath
                    src="assets/img/avatar/avatar-05.jpg"
                    alt="Derek Kim profile photo"
                    className="size-10 rounded-full object-cover"
                  />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[12.5px] font-semibold truncate">Derek Kim</span>
                  <span className="block text-[10.5px] text-tertiary">ACH · Jul 19</span>
                </span>
                <span className="text-end shrink-0">
                  <span className="block font-semibold text-[13px]">$180.50</span>
                  <span className="block text-[9.5px] text-success-600">تکمیل‌شده</span>
                </span>
              </li>
              <li className="flex items-center gap-3 py-3">
                <span className="relative shrink-0">
                  <ImageWithBasePath
                    src="assets/img/avatar/avatar-21.jpg"
                    alt="Rosa Castillo profile photo"
                    className="size-10 rounded-full object-cover"
                  />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[12.5px] font-semibold truncate">Rosa Castillo</span>
                  <span className="block text-[10.5px] text-tertiary">Internal · Jul 18</span>
                </span>
                <span className="text-end shrink-0">
                  <span className="block font-semibold text-[13px]">$1,000.00</span>
                  <span className="block text-[9.5px] text-success-600">تکمیل‌شده</span>
                </span>
              </li>
            </ul>
            <button
              type="button"
              className="btn btn-primary w-full !text-[12px] mt-4"
              onClick={() => setTransferOpen(true)}
            >
              <i className="icon-send text-[12px]" />
              Send New Transfer
            </button>
          </div>
        </div>
        {/* ============ Fraud Detection + Approval Queue ============ */}
        <div className="bento-grid">
          {/* Fraud Detection */}
          <div className="surface-card is-interactive col-span-12 lg:col-span-6 p-5 lg:p-6 animate-rise-in">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display font-bold text-[15px] flex items-center gap-2">
                <i className="icon-shield-alert text-[15px] text-danger-500" />
                Fraud Detection
              </h2>
              <span className="badge-soft badge-warning">2 flagged</span>
            </div>
            <ul className="space-y-2.5">
              <li className="flex items-start gap-3 p-3 rounded-xl u-background-color-mix-in-oklab-color-danger-500-6-surface-sun">
                <span className="grid place-items-center size-9 rounded-lg shrink-0 badge-solid-danger">
                  <i className="icon-alert-triangle text-[16px]" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-center gap-2">
                    <span className="block text-[12.5px] font-semibold truncate">Unusual login — Lagos, NG</span>
                    <span className="badge-soft badge-danger text-[9.5px] shrink-0">ریسک بالا</span>
                  </span>
                  <span className="block text-[10.5px] mt-0.5 text-tertiary">
                    Detected Jul 22, 3:14 AM · Card •••• 9034 blocked automatically
                  </span>
                </span>
                <button type="button" className="btn btn-outline !text-[10.5px] !py-1 !px-2 shrink-0">
                  بررسی
                </button>
              </li>
              <li className="flex items-start gap-3 p-3 rounded-xl u-background-color-mix-in-oklab-color-warning-500-6-surface-su">
                <span className="grid place-items-center size-9 rounded-lg shrink-0 badge-solid-warning">
                  <i className="icon-alert-circle text-[16px]" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-center gap-2">
                    <span className="block text-[12.5px] font-semibold truncate">Duplicate charge attempt</span>
                    <span className="badge-soft badge-warning text-[9.5px] shrink-0">Medium Risk</span>
                  </span>
                  <span className="block text-[10.5px] mt-0.5 text-tertiary">
                    Best Buy · $1,240.00 charged twice within 4 min
                  </span>
                </span>
                <button type="button" className="btn btn-outline !text-[10.5px] !py-1 !px-2 shrink-0">
                  بررسی
                </button>
              </li>
              <li className="flex items-start gap-3 p-3 rounded-xl bg-sunken">
                <span className="grid place-items-center size-9 rounded-lg shrink-0 badge-solid-neutral">
                  <i className="icon-shield-check text-[16px]" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-center gap-2">
                    <span className="block text-[12.5px] font-semibold truncate">New device verified</span>
                    <span className="badge-soft badge-success text-[9.5px] shrink-0">Low Risk</span>
                  </span>
                  <span className="block text-[10.5px] mt-0.5 text-tertiary">
                    iPhone 16 Pro approved via biometric · Jul 21
                  </span>
                </span>
              </li>
            </ul>
          </div>
          {/* Approval Queue */}
          <div className="surface-card is-interactive col-span-12 lg:col-span-6 p-5 lg:p-6 animate-rise-in">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display font-bold text-[15px]">Approval Queue</h2>
              <span className="badge-soft badge-info">4 pending</span>
            </div>
            <ul className="space-y-2.5">
              <li className="flex items-center gap-3 p-2.5 rounded-xl border-subtle mb-1">
                <span className="grid place-items-center size-9 rounded-lg shrink-0 badge-solid-primary">
                  <i className="icon-send text-[16px]" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[12.5px] font-semibold truncate">
                    Wire to Vendor — Studio Supplies Co.
                  </span>
                  <span className="block text-[10.5px] text-tertiary">Requested by Rosa Castillo · $6,200.00</span>
                </span>
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    className="grid place-items-center size-7 rounded-md badge-solid-success"
                    aria-label="تأیید"
                  >
                    <i className="icon-check text-[12px]" />
                  </button>
                  <button
                    type="button"
                    className="grid place-items-center size-7 rounded-md badge-solid-danger"
                    aria-label="رد"
                  >
                    <i className="icon-x text-[12px]" />
                  </button>
                </div>
              </li>
              <li className="flex items-center gap-3 p-2.5 rounded-xl border-subtle mb-1">
                <span className="grid place-items-center size-9 rounded-lg shrink-0 badge-solid-info">
                  <i className="icon-credit-card text-[16px]" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[12.5px] font-semibold truncate">
                    Card limit increase — Business •••• 0043
                  </span>
                  <span className="block text-[10.5px] text-tertiary">Requested Jul 20 · $5,000 → $10,000</span>
                </span>
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    className="grid place-items-center size-7 rounded-md badge-solid-success"
                    aria-label="تأیید"
                  >
                    <i className="icon-check text-[12px]" />
                  </button>
                  <button
                    type="button"
                    className="grid place-items-center size-7 rounded-md badge-solid-danger"
                    aria-label="رد"
                  >
                    <i className="icon-x text-[12px]" />
                  </button>
                </div>
              </li>
              <li className="flex items-center gap-3 p-2.5 rounded-xl border-subtle mb-1">
                <span className="grid place-items-center size-9 rounded-lg shrink-0 badge-solid-accent">
                  <i className="icon-user-plus text-[16px]" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[12.5px] font-semibold truncate">
                    New beneficiary — Studio Supplies Co.
                  </span>
                  <span className="block text-[10.5px] text-tertiary">Requested by Rosa Castillo · Jul 19</span>
                </span>
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    className="grid place-items-center size-7 rounded-md badge-solid-success"
                    aria-label="تأیید"
                  >
                    <i className="icon-check text-[12px]" />
                  </button>
                  <button
                    type="button"
                    className="grid place-items-center size-7 rounded-md badge-solid-danger"
                    aria-label="رد"
                  >
                    <i className="icon-x text-[12px]" />
                  </button>
                </div>
              </li>
              <li className="flex items-center gap-3 p-2.5 rounded-xl border-subtle">
                <span className="grid place-items-center size-9 rounded-lg shrink-0 badge-solid-warning">
                  <i className="icon-file-text text-[16px]" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[12.5px] font-semibold truncate">Statement export — Q2 tax filing</span>
                  <span className="block text-[10.5px] text-tertiary">Requested by Marcus Lee · Jul 18</span>
                </span>
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    className="grid place-items-center size-7 rounded-md badge-solid-success"
                    aria-label="تأیید"
                  >
                    <i className="icon-check text-[12px]" />
                  </button>
                  <button
                    type="button"
                    className="grid place-items-center size-7 rounded-md badge-solid-danger"
                    aria-label="رد"
                  >
                    <i className="icon-x text-[12px]" />
                  </button>
                </div>
              </li>
            </ul>
          </div>
        </div>
        {/* ============ Notifications + Savings Goals ============ */}
        <div className="bento-grid">
          {/* Notifications */}
          <div className="surface-card is-interactive col-span-12 lg:col-span-7 p-5 lg:p-6 animate-rise-in">
            <h2 className="font-display font-bold text-[15px] mb-4">اعلان‌ها</h2>
            <ul className="space-y-1 -mx-1.5">
              <li className="flex items-start gap-3 px-1.5 py-2.5 rounded-lg hover:bg-[var(--surface-sunken)]">
                <span className="grid place-items-center size-8 rounded-lg shrink-0 badge-solid-success mt-0.5">
                  <i className="icon-check text-[13px]" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[12.5px] font-medium">Your July statement is ready to download</span>
                  <span className="block text-[10.5px] mt-0.5 text-tertiary">2 hours ago</span>
                </span>
              </li>
              <li className="flex items-start gap-3 px-1.5 py-2.5 rounded-lg hover:bg-[var(--surface-sunken)]">
                <span className="grid place-items-center size-8 rounded-lg shrink-0 badge-solid-warning mt-0.5">
                  <i className="icon-alert-triangle text-[13px]" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[12.5px] font-medium">Travel Rewards card is at 94.5% of its limit</span>
                  <span className="block text-[10.5px] mt-0.5 text-tertiary">5 hours ago</span>
                </span>
              </li>
              <li className="flex items-start gap-3 px-1.5 py-2.5 rounded-lg hover:bg-[var(--surface-sunken)]">
                <span className="grid place-items-center size-8 rounded-lg shrink-0 badge-solid-info mt-0.5">
                  <i className="icon-loader text-[13px]" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-center gap-2">
                    <span className="block text-[12.5px] font-medium">
                      Wire transfer to Studio Supplies Co. is processing
                    </span>
                    <span className="size-1.5 rounded-full shrink-0 u-background-color-info-500_animation-pulse-1-8s-ease-in-out-i" />
                  </span>
                  <span className="block text-[10.5px] mt-0.5 text-tertiary">Yesterday, 4:52 PM</span>
                </span>
              </li>
              <li className="flex items-start gap-3 px-1.5 py-2.5 rounded-lg hover:bg-[var(--surface-sunken)]">
                <span className="grid place-items-center size-8 rounded-lg shrink-0 badge-solid-primary mt-0.5">
                  <i className="icon-piggy-bank text-[13px]" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[12.5px] font-medium">Savings goal “New Studio” reached 68%</span>
                  <span className="block text-[10.5px] mt-0.5 text-tertiary">2 days ago</span>
                </span>
              </li>
            </ul>
          </div>
          {/* Savings Goals */}
          <div className="surface-card is-interactive col-span-12 lg:col-span-5 p-5 lg:p-6 animate-rise-in">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display font-bold text-[15px]">Savings Goals</h2>
              <Link to="#" className="text-[11.5px] font-semibold text-primary-600">
                مدیریت
              </Link>
            </div>
            <div className="space-y-4">
              <div>
                <div className="flex items-center justify-between text-[11.5px] mb-1.5">
                  <span className="flex items-center gap-1.5 font-medium">
                    <i className="icon-home text-[12px]" />
                    New Studio
                  </span>
                  <span className="text-tertiary">$68,000 / $100,000</span>
                </div>
                <div className="h-1.5 rounded-full overflow-hidden bg-sunken">
                  <div className="h-full rounded-full w-[68%] bg-[linear-gradient(90deg,var(--color-primary-500),var(--color-primary-700))]" />
                </div>
                <p className="text-[10.5px] mt-1 text-tertiary">68% funded · On pace for November</p>
              </div>
              <div>
                <div className="flex items-center justify-between text-[11.5px] mb-1.5">
                  <span className="flex items-center gap-1.5 font-medium">
                    <i className="icon-plane text-[12px]" />
                    Japan Trip
                  </span>
                  <span className="text-tertiary">$3,120 / $6,000</span>
                </div>
                <div className="h-1.5 rounded-full overflow-hidden bg-sunken">
                  <div className="h-full rounded-full w-[52%] bg-[linear-gradient(90deg,var(--color-info-500),var(--color-info-700,var(--color-info-600)))]" />
                </div>
                <p className="text-[10.5px] mt-1 text-tertiary">52% funded · Target: Mar 2027</p>
              </div>
              <div>
                <div className="flex items-center justify-between text-[11.5px] mb-1.5">
                  <span className="flex items-center gap-1.5 font-medium">
                    <i className="icon-shield text-[12px]" />
                    Emergency Fund
                  </span>
                  <span className="text-tertiary">$18,900 / $20,000</span>
                </div>
                <div className="h-1.5 rounded-full overflow-hidden bg-sunken">
                  <div className="h-full rounded-full w-[94.5%] bg-[linear-gradient(90deg,var(--color-success-500),var(--color-success-700,var(--color-success-600)))]" />
                </div>
                <p className="text-[10.5px] mt-1 text-tertiary">94.5% funded · Almost there</p>
              </div>
            </div>
            <div className="ai-callout rounded-xl p-3 mt-4">
              <p className="text-[11px] leading-snug font-medium">
                Auto-transferring <strong>$300/week</strong> would push New Studio past goal three weeks early.
              </p>
            </div>
          </div>
        </div>
        {/* ============ Card Usage + Investment Portfolio ============ */}
        <div className="bento-grid">
          <div className="surface-card is-interactive col-span-12 lg:col-span-6 p-5 lg:p-6 animate-rise-in glass-panel">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display font-bold text-[15px]">Card Usage by Category</h2>
              <span className="badge-soft badge-neutral">Jul 2026</span>
            </div>
            <div className="space-y-3">
              <div>
                <div className="flex items-center justify-between text-[11.5px] mb-1">
                  <span className="flex items-center gap-1.5">
                    <i className="icon-shopping-bag text-[11px]" />
                    Groceries &amp; Dining
                  </span>
                  <span className="font-semibold">$1,240</span>
                </div>
                <div className="h-1.5 rounded-full overflow-hidden bg-sunken">
                  <div className="h-full rounded-full w-[30.1%] bg-[var(--color-primary-500)]" />
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between text-[11.5px] mb-1">
                  <span className="flex items-center gap-1.5">
                    <i className="icon-plane text-[11px]" />
                    سفر
                  </span>
                  <span className="font-semibold">$980</span>
                </div>
                <div className="h-1.5 rounded-full overflow-hidden bg-sunken">
                  <div className="h-full rounded-full w-[23.8%] bg-[var(--color-info-500)]" />
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between text-[11.5px] mb-1">
                  <span className="flex items-center gap-1.5">
                    <i className="icon-zap text-[11px]" />
                    Utilities &amp; Bills
                  </span>
                  <span className="font-semibold">$742</span>
                </div>
                <div className="h-1.5 rounded-full overflow-hidden bg-sunken">
                  <div className="h-full rounded-full u-width-18_background-color-warning-500" />
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between text-[11.5px] mb-1">
                  <span className="flex items-center gap-1.5">
                    <i className="icon-film text-[11px]" />
                    Entertainment
                  </span>
                  <span className="font-semibold">$418</span>
                </div>
                <div className="h-1.5 rounded-full overflow-hidden bg-sunken">
                  <div className="h-full rounded-full w-[10.1%] bg-[var(--color-accent-500)]" />
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between text-[11.5px] mb-1">
                  <span className="flex items-center gap-1.5">
                    <i className="icon-more-horizontal text-[11px]" />
                    سایر
                  </span>
                  <span className="font-semibold">$740</span>
                </div>
                <div className="h-1.5 rounded-full overflow-hidden bg-sunken">
                  <div className="h-full rounded-full w-[18%] bg-[var(--color-neutral-400)]" />
                </div>
              </div>
            </div>
          </div>
          {/* Investment Portfolio */}
          <div className="surface-card is-interactive col-span-12 lg:col-span-6 p-5 lg:p-6 animate-rise-in">
            <div className="flex items-center justify-between">
              <h2 className="font-display font-bold text-[15px]">Investment Portfolio</h2>
              <span className="badge-soft badge-success">
                <i className="icon-arrow-up-right text-[9px]" />
                7.2% YTD
              </span>
            </div>
            <p className="text-[10.5px] text-tertiary mt-0.5">Fidelity Brokerage · Total value</p>
            <h3 className="font-display font-extrabold text-[26px] leading-none mt-2 counter-up">$142,680.34</h3>
            <p className="text-[11.5px] font-semibold text-success-600 mt-1">+$9,610.20 YTD</p>
            <div className="mt-4">
              <div className="flex items-center justify-between py-2">
                <span className="flex items-center gap-2 text-[12px] font-medium">
                  <i className="icon-trending-up text-[12px] text-tertiary" />
                  Equities
                </span>
                <span className="text-[12px]">
                  $89.4K <span className="text-tertiary">· 63%</span>
                </span>
              </div>
              <div className="flex items-center justify-between py-2 border-t border-[var(--border-subtle)]">
                <span className="flex items-center gap-2 text-[12px] font-medium">
                  <i className="icon-file-text text-[12px] text-tertiary" />
                  Bonds
                </span>
                <span className="text-[12px]">
                  $34.1K <span className="text-tertiary">· 24%</span>
                </span>
              </div>
              <div className="flex items-center justify-between py-2 border-t border-[var(--border-subtle)]">
                <span className="flex items-center gap-2 text-[12px] font-medium">
                  <i className="icon-wallet text-[12px] text-tertiary" />
                  Cash
                </span>
                <span className="text-[12px]">
                  $19.2K <span className="text-tertiary">· 13%</span>
                </span>
              </div>
            </div>
          </div>
        </div>
        {/* ============================================================ */}
        {/* ============ Digital Banking Operations Center ============ */}
        {/* ============================================================ */}
        <div className="flex items-center gap-3 pt-2">
          <h2 className="font-display font-bold text-[16px] shrink-0">Enterprise Operations</h2>
          <div className="h-px flex-1 bg-border-subtle" />
          <span className="text-[11px] text-tertiary">Treasury · Payments · Risk · Branches · Compliance</span>
        </div>
        {/* ============ Payment Intelligence ============ */}
        <div className="bento-grid">
          <div className="surface-card is-interactive col-span-12 lg:col-span-8 p-5 lg:p-6 animate-rise-in">
            <div className="flex items-center justify-between mb-2">
              <h2 className="font-display font-bold text-[15px]">Payment Intelligence · Channel Volume</h2>
              <span className="badge-soft badge-success">98.6% success rate</span>
            </div>
            <Chart type="bar" height={230} options={paymentVolumeOptions} series={paymentVolumeSeries} />
          </div>
          <div className="surface-card is-interactive col-span-12 lg:col-span-4 p-5 lg:p-6 animate-rise-in">
            <h2 className="font-display font-bold text-[15px] mb-3">Real-Time Payment Queue</h2>
            <ul className="space-y-2 text-[12px]">
              <li className="flex items-center justify-between p-2 rounded-lg bg-sunken">
                <span className="flex items-center gap-2">
                  <span className="size-1.5 rounded-full u-background-color-info-500_animation-pulse-1-8s-ease-in-out-i" />
                  SWIFT · MT103
                </span>
                <span className="font-semibold">$482K</span>
              </li>
              <li className="flex items-center justify-between p-2 rounded-lg bg-sunken">
                <span className="flex items-center gap-2">
                  <span className="size-1.5 rounded-full bg-success-500" />
                  ACH Batch #4021
                </span>
                <span className="font-semibold">$1.2M</span>
              </li>
              <li className="flex items-center justify-between p-2 rounded-lg bg-sunken">
                <span className="flex items-center gap-2">
                  <span className="size-1.5 rounded-full bg-warning-500" />
                  Wire · Pending review
                </span>
                <span className="font-semibold">$96K</span>
              </li>
              <li className="flex items-center justify-between p-2 rounded-lg bg-sunken">
                <span className="flex items-center gap-2">
                  <span className="size-1.5 rounded-full bg-success-500" />
                  Mobile P2P Batch
                </span>
                <span className="font-semibold">$18.4K</span>
              </li>
            </ul>
            <div className="ai-callout rounded-xl p-3 mt-4">
              <p className="text-[11px] leading-snug font-medium">
                Payment success rate is <strong>98.6%</strong>, up 0.4 pts — SWIFT settlement times improved after
                routing optimization.
              </p>
            </div>
          </div>
        </div>
        {/* ============ Loan Portfolio Analytics ============ */}
        <div className="bento-grid">
          <div className="surface-card is-interactive col-span-12 p-5 lg:p-6 animate-rise-in">
            <div className="flex items-center justify-between mb-2">
              <h2 className="font-display font-bold text-[15px]">Loan Portfolio Analytics</h2>
              <span className="badge-soft badge-info">$3.16B outstanding</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 mt-4">
              <div className="rounded-xl p-3.5 bg-sunken flex items-center gap-3">
                <div className="relative size-12 shrink-0 grid place-items-center rounded-full banking-dashboard-donut-89-6">
                  <div className="absolute inset-[3px] rounded-full grid place-items-center badge-solid-primary">
                    <i className="icon-home text-[13px]" />
                  </div>
                </div>
                <div className="min-w-0">
                  <p className="text-[10px] text-tertiary">Mortgage</p>
                  <p className="font-display font-bold text-[15px] mt-0.5 leading-none counter-up">$912M</p>
                  <p className="text-[9.5px] mt-1 text-success-600">89.6% performing</p>
                </div>
              </div>
              <div className="rounded-xl p-3.5 bg-sunken flex items-center gap-3">
                <div className="relative size-12 shrink-0 grid place-items-center rounded-full banking-dashboard-donut-86-1">
                  <div className="absolute inset-[3px] rounded-full grid place-items-center badge-solid-info">
                    <i className="icon-briefcase text-[13px]" />
                  </div>
                </div>
                <div className="min-w-0">
                  <p className="text-[10px] text-tertiary">کسب‌وکار</p>
                  <p className="font-display font-bold text-[15px] mt-0.5 leading-none counter-up">$711M</p>
                  <p className="text-[9.5px] mt-1 text-success-600">86.1% performing</p>
                </div>
              </div>
              <div className="rounded-xl p-3.5 bg-sunken flex items-center gap-3">
                <div className="relative size-12 shrink-0 grid place-items-center rounded-full banking-dashboard-donut-78-8">
                  <div className="absolute inset-[3px] rounded-full grid place-items-center badge-solid-accent">
                    <i className="icon-user text-[13px]" />
                  </div>
                </div>
                <div className="min-w-0">
                  <p className="text-[10px] text-tertiary">Personal</p>
                  <p className="font-display font-bold text-[15px] mt-0.5 leading-none counter-up">$462M</p>
                  <p className="text-[9.5px] mt-1 text-warning-500">78.8% performing</p>
                </div>
              </div>
              <div className="rounded-xl p-3.5 bg-sunken flex items-center gap-3">
                <div className="relative size-12 shrink-0 grid place-items-center rounded-full banking-dashboard-donut-91-2">
                  <div className="absolute inset-[3px] rounded-full grid place-items-center badge-solid-warning">
                    <i className="icon-car text-[13px]" />
                  </div>
                </div>
                <div className="min-w-0">
                  <p className="text-[10px] text-tertiary">خودرو</p>
                  <p className="font-display font-bold text-[15px] mt-0.5 leading-none counter-up">$341M</p>
                  <p className="text-[9.5px] mt-1 text-success-600">91.2% performing</p>
                </div>
              </div>
              <div className="rounded-xl p-3.5 bg-sunken flex items-center gap-3">
                <div className="relative size-12 shrink-0 grid place-items-center rounded-full banking-dashboard-donut-93-7">
                  <div className="absolute inset-[3px] rounded-full grid place-items-center badge-solid-success">
                    <i className="icon-graduation-cap text-[13px]" />
                  </div>
                </div>
                <div className="min-w-0">
                  <p className="text-[10px] text-tertiary">آموزش</p>
                  <p className="font-display font-bold text-[15px] mt-0.5 leading-none counter-up">$158M</p>
                  <p className="text-[9.5px] mt-1 text-success-600">93.7% performing</p>
                </div>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 mt-4 pt-4 u-border-top-1px-solid-border-subtle">
              <p className="text-[11.5px] flex items-center gap-1.5">
                <i className="icon-trending-up text-[12px] text-tertiary" />
                Approval Rate <span className="font-display font-bold text-success-600">72.4%</span>
              </p>
              <p className="text-[11.5px] flex items-center gap-1.5">
                <i className="icon-alert-triangle text-[12px] text-tertiary" />
                Default Rate <span className="font-display font-bold text-danger-500">1.8%</span>
              </p>
              <p className="text-[11.5px] flex items-center gap-1.5">
                <i className="icon-dollar-sign text-[12px] text-tertiary" />
                Interest Income <span className="font-display font-bold">$142M</span>
              </p>
            </div>
          </div>
        </div>
        {/* ============ Branch Operations ============ */}
        <div className="bento-grid">
          <div className="surface-card is-interactive col-span-12 lg:col-span-5 p-5 lg:p-6 animate-rise-in">
            <h2 className="font-display font-bold text-[15px] mb-4 flex items-center gap-2">
              <i className="icon-building text-[14px]" />
              Branch Operations
            </h2>
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl p-3 bg-sunken">
                <span className="grid place-items-center size-8 rounded-lg u-background-color-primary-50_color-color-primary-600">
                  <i className="icon-map-pin text-[14px]" />
                </span>
                <p className="font-display font-extrabold text-[20px] leading-none mt-2.5 counter-up">128</p>
                <p className="text-[10.5px] text-tertiary mt-1">Active Branches</p>
              </div>
              <div className="rounded-xl p-3 bg-sunken">
                <span className="grid place-items-center size-8 rounded-lg u-background-color-accent-50_color-color-accent-600">
                  <i className="icon-users text-[14px]" />
                </span>
                <p className="font-display font-extrabold text-[20px] leading-none mt-2.5 counter-up">14,206</p>
                <p className="text-[10.5px] text-tertiary mt-1">Customer Visits Today</p>
              </div>
              <div className="rounded-xl p-3 bg-sunken">
                <span className="grid place-items-center size-8 rounded-lg u-background-color-success-50_color-color-success-600">
                  <i className="icon-activity text-[14px]" />
                </span>
                <p className="font-display font-extrabold text-[20px] leading-none mt-2.5 text-success-600 counter-up">
                  99.1%
                </p>
                <p className="text-[10.5px] text-tertiary mt-1">ATM Health</p>
              </div>
              <div className="rounded-xl p-3 bg-sunken">
                <span className="grid place-items-center size-8 rounded-lg u-background-color-info-50_color-color-info-600">
                  <i className="icon-timer text-[14px]" />
                </span>
                <p className="font-display font-extrabold text-[20px] leading-none mt-2.5 counter-up">4.2 min</p>
                <p className="text-[10.5px] text-tertiary mt-1">Avg. Queue Time</p>
              </div>
            </div>
          </div>
          <div className="surface-card is-interactive col-span-12 lg:col-span-7 p-5 lg:p-6 animate-rise-in">
            <h2 className="font-display font-bold text-[15px] mb-4">Branch Performance Ranking</h2>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <span className="grid place-items-center size-7 rounded-lg shrink-0 font-display font-bold text-[12px] bg-[color-mix(in_oklab,var(--color-gold-500)_18%,transparent)] text-[var(--color-gold-600)]">
                  1
                </span>
                <span className="flex-1 min-w-0 text-[12.5px] font-semibold truncate">Downtown Flagship</span>
                <span className="text-[12.5px] font-display font-bold">$18.4M</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="grid place-items-center size-7 rounded-lg shrink-0 font-display font-bold text-[12px] bg-sunken text-tertiary">
                  2
                </span>
                <span className="flex-1 min-w-0 text-[12.5px] font-semibold truncate">Harborview</span>
                <span className="text-[12.5px] font-display font-bold">$14.9M</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="grid place-items-center size-7 rounded-lg shrink-0 font-display font-bold text-[12px] bg-sunken text-tertiary">
                  3
                </span>
                <span className="flex-1 min-w-0 text-[12.5px] font-semibold truncate">Riverside</span>
                <span className="text-[12.5px] font-display font-bold">$11.2M</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="grid place-items-center size-7 rounded-lg shrink-0 font-display font-bold text-[12px] bg-sunken text-tertiary">
                  4
                </span>
                <span className="flex-1 min-w-0 text-[12.5px] font-semibold truncate">Northgate</span>
                <span className="text-[12.5px] font-display font-bold">$8.6M</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="grid place-items-center size-7 rounded-lg shrink-0 font-display font-bold text-[12px] bg-sunken text-tertiary">
                  5
                </span>
                <span className="flex-1 min-w-0 text-[12.5px] font-semibold truncate">Lakeside Commons</span>
                <span className="text-[12.5px] font-display font-bold">$6.3M</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="grid place-items-center size-7 rounded-lg shrink-0 font-display font-bold text-[12px] bg-sunken text-tertiary">
                  6
                </span>
                <span className="flex-1 min-w-0 text-[12.5px] font-semibold truncate">Westfield Corner</span>
                <span className="text-[12.5px] font-display font-bold">$5.1M</span>
              </div>
            </div>
          </div>
        </div>
        {/* ============ AI Banking Intelligence ============ */}
        <div className="navy-panel surface-card is-interactive p-5 lg:p-6 animate-rise-in relative overflow-hidden">
          <div className="absolute -top-24 -end-24 size-72 rounded-full pointer-events-none bg-[radial-gradient(circle,rgb(233_190_78_/_0.14),transparent_70%)]" />
          <div className="relative flex items-start gap-3">
            <span className="grid place-items-center size-10 rounded-xl shrink-0 bg-[linear-gradient(135deg,rgb(233_190_78_/_0.28),rgb(233_190_78_/_0.08))]">
              <i className="icon-sparkles text-[18px] u-color-e9be4e" />
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <div>
                  <h3 className="font-display font-bold text-[15px] text-white">AI Banking Intelligence</h3>
                  <p className="text-[10.5px] mt-0.5 text-[rgb(255_255_255_/_0.55)]">
                    Generated 6 minutes ago from live portfolio data
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold px-2.5 py-1 rounded-full bg-[rgb(233_190_78_/_0.16)] text-[#E9BE4E] border border-solid border-[rgb(233_190_78_/_0.3)]">
                  <i className="icon-target text-[11px]" />
                  92% AI confidence
                </span>
              </div>
              <p className="text-[12px] mt-3 leading-relaxed text-[rgb(255_255_255_/_0.82)]">
                Executive summary: liquidity is healthy at <strong className="text-white">142%</strong> of the
                regulatory floor, deposit growth (<strong className="text-white">+3.2% MoM</strong>) continues to
                outpace loan growth, and net interest margin expanded <strong className="text-white">12 bps</strong>{" "}
                this quarter. Fraud exposure remains contained with 2 active cases under review.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mt-4">
                <div className="flex items-start gap-2.5 rounded-lg p-3 border-s-2 bg-[rgb(255_255_255_/_0.05)] border-[#F87171]">
                  <i className="icon-shield-alert text-[13px] mt-0.5 shrink-0 text-[#F87171]" />
                  <p className="text-[11.5px] text-white/90">
                    <span className="inline-block text-[9px] font-bold uppercase tracking-wide me-1.5 px-1.5 py-0.5 rounded bg-[rgb(248_113_113_/_0.18)] text-[#F87171]">
                      ریسک
                    </span>
                    Fraud risk elevated in international logins — recommend step-up MFA for cross-border sessions.
                  </p>
                </div>
                <div className="flex items-start gap-2.5 rounded-lg p-3 border-s-2 u-background-rgb-255-255-255-0-05_border-color-7fa3e6">
                  <i className="icon-scale text-[13px] mt-0.5 shrink-0 u-color-7fa3e6" />
                  <p className="text-[11.5px] text-white/90">
                    <span className="inline-block text-[9px] font-bold uppercase tracking-wide me-1.5 px-1.5 py-0.5 rounded u-background-rgb-127-163-230-0-18_color-7fa3e6">
                      Treasury
                    </span>
                    Excess liquidity of $180M could be redeployed into short-term treasury bills for +40 bps yield.
                  </p>
                </div>
                <div className="flex items-start gap-2.5 rounded-lg p-3 border-s-2 u-background-rgb-255-255-255-0-05_border-color-6ee7b7">
                  <i className="icon-trending-up text-[13px] mt-0.5 shrink-0 u-color-6ee7b7" />
                  <p className="text-[11.5px] text-white/90">
                    <span className="inline-block text-[9px] font-bold uppercase tracking-wide me-1.5 px-1.5 py-0.5 rounded u-background-rgb-110-231-183-0-18_color-6ee7b7">
                      رشد
                    </span>
                    Personal loan segment shows the strongest risk-adjusted returns this quarter — consider expanding
                    origination.
                  </p>
                </div>
                <div className="flex items-start gap-2.5 rounded-lg p-3 border-s-2 bg-[rgb(255_255_255_/_0.05)] border-[#E9BE4E]">
                  <i className="icon-users text-[13px] mt-0.5 shrink-0 u-color-e9be4e" />
                  <p className="text-[11.5px] text-white/90">
                    <span className="inline-block text-[9px] font-bold uppercase tracking-wide me-1.5 px-1.5 py-0.5 rounded bg-[rgb(233_190_78_/_0.18)] text-[#E9BE4E]">
                      رشد
                    </span>
                    Premium customer segment grew 6.4% this quarter — cross-sell wealth management to 1,240 eligible
                    accounts.
                  </p>
                </div>
                <div className="flex items-start gap-2.5 rounded-lg p-3 border-s-2 u-background-rgb-255-255-255-0-05_border-color-7fa3e6">
                  <i className="icon-file-check text-[13px] mt-0.5 shrink-0 u-color-7fa3e6" />
                  <p className="text-[11.5px] text-white/90">
                    <span className="inline-block text-[9px] font-bold uppercase tracking-wide me-1.5 px-1.5 py-0.5 rounded u-background-rgb-127-163-230-0-18_color-7fa3e6">
                      Compliance
                    </span>
                    12 AML alerts remain unresolved past SLA — prioritize the compliance review queue this week.
                  </p>
                </div>
                <div className="flex items-start gap-2.5 rounded-lg p-3 border-s-2 u-background-rgb-255-255-255-0-05_border-color-6ee7b7">
                  <i className="icon-banknote text-[13px] mt-0.5 shrink-0 u-color-6ee7b7" />
                  <p className="text-[11.5px] text-white/90">
                    <span className="inline-block text-[9px] font-bold uppercase tracking-wide me-1.5 px-1.5 py-0.5 rounded u-background-rgb-110-231-183-0-18_color-6ee7b7">
                      Efficiency
                    </span>
                    Cash optimization: consolidating branch vault holdings could free up $22M in idle reserves.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* ============ Advanced Transactions Table + Right Sidebar ============ */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          <div className="lg:col-span-8 space-y-4">
            {/* Bulk Actions Bar */}
            <div
              className={`${selectedRows.length ? "" : "hidden "}surface-card !p-3 u-border-color-color-primary-300`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2.5">
                <p className="text-[12.5px] font-semibold">
                  <span>{selectedRows.length}</span> transactions selected
                </p>
                <div className="flex flex-wrap items-center gap-2">
                  <button type="button" className="btn btn-outline !text-[12px] !py-1.5">
                    <i className="icon-badge-check text-[12px]" />
                    Bulk Approve
                  </button>
                  <button type="button" className="btn btn-outline !text-[12px] !py-1.5">
                    <i className="icon-file-down text-[12px]" />
                    Export Selected
                  </button>
                </div>
              </div>
            </div>
            {/* Data Table */}
            <div className="surface-card !p-0 overflow-hidden">
              <div className="overflow-x-auto scroll-thin">
                <table className="data-table w-full min-w-[980px]">
                  <thead>
                    <tr>
                      <th className="w-10" scope="col">
                        <input
                          type="checkbox"
                          className="size-4 rounded accent-primary"
                          aria-label="Select all transactions"
                          checked={allRowsSelected}
                          onChange={() => setSelectedRows(allRowsSelected ? [] : tableTransactionIds)}
                        />
                      </th>
                      <th scope="col">شناسه تراکنش</th>
                      <th scope="col">مشتری</th>
                      <th scope="col">حساب کاربری</th>
                      <th scope="col">نوع</th>
                      <th scope="col">مبلغ</th>
                      <th scope="col">وضعیت</th>
                      <th scope="col">ریسک</th>
                      <th scope="col">Branch</th>
                      <th scope="col">تاریخ</th>
                      <th className="w-10" scope="col" />
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        <input
                          type="checkbox"
                          className="row-select size-4 rounded accent-primary"
                          aria-label="Select TXN-482910"
                          checked={selectedRows.includes("TXN-482910")}
                          onChange={() => toggleRow("TXN-482910")}
                        />
                      </td>
                      <td className="font-semibold">TXN-482910</td>
                      <td>Aiden R. Castillo</td>
                      <td className="text-tertiary">•••• 2290</td>
                      <td className="text-tertiary">Wire Transfer</td>
                      <td className="font-semibold">$6,200.00</td>
                      <td>
                        <span className="badge-soft badge-warning">در انتظار</span>
                      </td>
                      <td>
                        <span className="badge-soft badge-neutral">کم</span>
                      </td>
                      <td className="text-tertiary">Downtown Flagship</td>
                      <td className="text-tertiary">Jul 22, 2026</td>
                      <td>
                        <button type="button" className="header-icon-btn !size-8" aria-label="گزینه‌های بیشتر">
                          <i className="icon-more-vertical text-[15px]" />
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <input
                          type="checkbox"
                          className="row-select size-4 rounded accent-primary"
                          aria-label="Select TXN-482887"
                          checked={selectedRows.includes("TXN-482887")}
                          onChange={() => toggleRow("TXN-482887")}
                        />
                      </td>
                      <td className="font-semibold">TXN-482887</td>
                      <td>Priya Sharma</td>
                      <td className="text-tertiary">•••• 4402</td>
                      <td className="text-tertiary">SWIFT Transfer</td>
                      <td className="font-semibold">$2,100.00</td>
                      <td>
                        <span className="badge-soft badge-success">تکمیل‌شده</span>
                      </td>
                      <td>
                        <span className="badge-soft badge-neutral">کم</span>
                      </td>
                      <td className="text-tertiary">Harborview</td>
                      <td className="text-tertiary">Jul 20, 2026</td>
                      <td>
                        <button type="button" className="header-icon-btn !size-8" aria-label="گزینه‌های بیشتر">
                          <i className="icon-more-vertical text-[15px]" />
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <input
                          type="checkbox"
                          className="row-select size-4 rounded accent-primary"
                          aria-label="Select TXN-482863"
                          checked={selectedRows.includes("TXN-482863")}
                          onChange={() => toggleRow("TXN-482863")}
                        />
                      </td>
                      <td className="font-semibold">TXN-482863</td>
                      <td>Unknown · New Device</td>
                      <td className="text-tertiary">•••• 9034</td>
                      <td className="text-tertiary">Card Login</td>
                      <td className="font-semibold">—</td>
                      <td>
                        <span className="badge-soft badge-danger">Blocked</span>
                      </td>
                      <td>
                        <span className="badge-soft badge-danger">زیاد</span>
                      </td>
                      <td className="text-tertiary">Digital Channel</td>
                      <td className="text-tertiary">Jul 22, 2026</td>
                      <td>
                        <button type="button" className="header-icon-btn !size-8" aria-label="گزینه‌های بیشتر">
                          <i className="icon-more-vertical text-[15px]" />
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <input
                          type="checkbox"
                          className="row-select size-4 rounded accent-primary"
                          aria-label="Select TXN-482811"
                          checked={selectedRows.includes("TXN-482811")}
                          onChange={() => toggleRow("TXN-482811")}
                        />
                      </td>
                      <td className="font-semibold">TXN-482811</td>
                      <td>Derek Kim</td>
                      <td className="text-tertiary">•••• 7719</td>
                      <td className="text-tertiary">ACH Transfer</td>
                      <td className="font-semibold">$180.50</td>
                      <td>
                        <span className="badge-soft badge-success">تکمیل‌شده</span>
                      </td>
                      <td>
                        <span className="badge-soft badge-neutral">کم</span>
                      </td>
                      <td className="text-tertiary">Riverside</td>
                      <td className="text-tertiary">Jul 19, 2026</td>
                      <td>
                        <button type="button" className="header-icon-btn !size-8" aria-label="گزینه‌های بیشتر">
                          <i className="icon-more-vertical text-[15px]" />
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <input
                          type="checkbox"
                          className="row-select size-4 rounded accent-primary"
                          aria-label="Select TXN-482780"
                          checked={selectedRows.includes("TXN-482780")}
                          onChange={() => toggleRow("TXN-482780")}
                        />
                      </td>
                      <td className="font-semibold">TXN-482780</td>
                      <td>Studio Supplies Co.</td>
                      <td className="text-tertiary">•••• 0043</td>
                      <td className="text-tertiary">Vendor Payment</td>
                      <td className="font-semibold">$1,240.00</td>
                      <td>
                        <span className="badge-soft badge-warning">Duplicate flagged</span>
                      </td>
                      <td>
                        <span className="badge-soft badge-warning">متوسط</span>
                      </td>
                      <td className="text-tertiary">Downtown Flagship</td>
                      <td className="text-tertiary">Jul 20, 2026</td>
                      <td>
                        <button type="button" className="header-icon-btn !size-8" aria-label="گزینه‌های بیشتر">
                          <i className="icon-more-vertical text-[15px]" />
                        </button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
          {/* Right Sidebar Widgets */}
          <div className="lg:col-span-4 space-y-4">
            <div className="surface-card is-interactive p-4">
              <h3 className="font-display font-bold text-[13px] mb-2.5">Today's Treasury Position</h3>
              <p className="font-display font-extrabold text-[20px] counter-up">$612.4M</p>
              <p className="text-[10.5px] text-success-600">+$8.2M vs. yesterday</p>
            </div>
            <div className="surface-card is-interactive p-4">
              <h3 className="font-display font-bold text-[13px] mb-2.5">High Priority Alerts</h3>
              <ul className="space-y-2 text-[11.5px]">
                <li className="flex items-center gap-2">
                  <i className="icon-alert-triangle text-[12px] text-danger-500" />
                  Unusual login — Lagos, NG
                </li>
                <li className="flex items-center gap-2">
                  <i className="icon-alert-circle text-[12px] text-warning-500" />
                  Duplicate charge attempt
                </li>
              </ul>
            </div>
            <div className="surface-card is-interactive p-4">
              <h3 className="font-display font-bold text-[13px] mb-2.5">Branch Status</h3>
              <ul className="space-y-1.5 text-[11.5px]">
                <li className="flex items-center justify-between">
                  <span>Downtown Flagship</span>
                  <span className="badge-soft badge-success">باز</span>
                </li>
                <li className="flex items-center justify-between">
                  <span>Riverside</span>
                  <span className="badge-soft badge-warning">Closing soon</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </main>
      <BankingDashboardModal
        transaction={selectedTransaction}
        onTransactionClose={() => setSelectedTransaction(null)}
        transferOpen={transferOpen}
        onTransferClose={() => setTransferOpen(false)}
      />
    </>
  );
};

export default BankingDashboard;
