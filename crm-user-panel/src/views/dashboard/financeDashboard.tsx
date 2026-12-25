import { useState } from "react";
import { Link } from "react-router-dom";
import Breadcrumb from "../../components/breadcrumb/breadcrumb";
import ImageWithBasePath from "../../components/image-with-base-path";
import type { SuccessNotice } from "../../components/modal/SuccessModal";
import { all_routes } from "../../routes/all_routes";
import FinanceDashboardModal, { type ApprovalRequest } from "./modal/financeDashboardModal";

const approvalRequests: ApprovalRequest[] = [
  {
    id: "apr-1",
    type: "Wire",
    typeClass: "badge-info",
    description: "Meridian Logistics",
    requestedBy: "A. Ferreira",
    avatar: "assets/img/avatar/avatar-19.jpg",
    amount: 84200,
    method: "Wire — ACH",
  },
  {
    id: "apr-2",
    type: "Capex",
    typeClass: "u-background-color-mix-in-oklab-color-accent-500-14-transparen",
    description: "Server Refresh",
    requestedBy: "D. Okafor",
    avatar: "assets/img/avatar/avatar-22.jpg",
    amount: 212000,
    method: "Purchase Order",
  },
  {
    id: "apr-3",
    type: "Vendor",
    typeClass: "badge-primary",
    description: "Nimbus Cloud",
    requestedBy: "S. Whitfield",
    avatar: "assets/img/avatar/avatar-06.jpg",
    amount: 38940,
    method: "ACH Transfer",
  },
  {
    id: "apr-4",
    type: "Reimbursement",
    typeClass: "badge-warning",
    description: "Travel",
    requestedBy: "M. Larsen",
    avatar: "assets/img/avatar/avatar-25.jpg",
    amount: 4280,
    method: "Expense Claim",
  },
  {
    id: "apr-5",
    type: "Payroll",
    typeClass: "badge-success",
    description: "Off-Cycle — APAC",
    requestedBy: "R. Tanaka",
    avatar: "assets/img/avatar/avatar-13.jpg",
    amount: 61750,
    method: "Payroll Run",
  },
];

const decisionNotice = (approved: boolean): SuccessNotice =>
  approved
    ? { title: "Request approved", message: "This request has been approved and moved to processing." }
    : { title: "Request rejected", message: "This request has been rejected and the requester notified." };

const wholeRial = new Intl.NumberFormat("fa-IR", { style: "currency", currency: "IRR", maximumFractionDigits: 0 });

const FinanceDashboard = () => {
  const [selectedRequest, setSelectedRequest] = useState<ApprovalRequest | null>(null);
  const [notice, setNotice] = useState<SuccessNotice | null>(null);

  const decide = (approved: boolean) => {
    setSelectedRequest(null);
    setNotice(decisionNotice(approved));
  };

  return (
    <>
      <Breadcrumb title="مالی" />
      <main className="p-4 lg:p-6 space-y-6 max-w-full mx-auto w-full">
        {/* ============ Hero: Page Title ============ */}
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-[11px] font-semibold tracking-wide uppercase u-color-color-primary-600">
              CFO Command Center
            </p>
            <h1 className="font-display font-bold text-[22px] mt-0.5">Financial Intelligence Center</h1>
            <p className="text-[11.5px] mt-1.5 flex items-center gap-1.5 u-color-text-tertiary">
              <span className="relative flex size-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-60 u-background-color-success-500" />
                <span className="relative inline-flex rounded-full size-2 u-background-color-success-500" />
              </span>
              Last updated · Today 10:15 AM
            </p>
          </div>
        </div>
        {/* ============ Executive Financial Health (Premium Command Panel) ============ */}
        <div className="rounded-2xl p-[1.5px] animate-rise-in fin-hero-glow-border">
          <div className="rounded-2xl p-5 lg:p-6 relative overflow-hidden fin-hero-panel-surface">
            <div className="absolute inset-0 pointer-events-none fin-hero-panel-texture" />
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 relative">
              {/* Hero score panel */}
              <div className="lg:col-span-4 rounded-2xl p-5 flex flex-col justify-between relative overflow-hidden min-h-[260px] fin-score-panel-bg">
                <div className="absolute -right-10 -top-14 size-48 rounded-full opacity-20 bg-[radial-gradient(circle,#6EE7B7,transparent_70%)]" />
                <div className="absolute inset-0 opacity-[0.06] fin-score-panel-dots" />
                <div className="relative">
                  <div className="flex items-center justify-between">
                    <p className="text-[10.5px] font-semibold uppercase text-[rgba(255,255,255,0.65)] [letter-spacing:0.08em]">
                      Financial Health
                    </p>
                    <span className="inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[rgba(255,255,255,0.14)] text-[#6EE7B7]">
                      <i className="icon-arrow-up-right text-[9px]" />
                      +3 pts
                    </span>
                  </div>
                  <div className="flex items-end gap-2 mt-2">
                    <span className="font-display font-extrabold text-[56px] leading-none text-white counter-up [letter-spacing:-0.02em]">
                      94
                    </span>
                    <span className="text-[13px] font-semibold mb-1.5 u-color-rgba-255-255-255-0-55">/ 100</span>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold px-2.5 py-1 rounded-full mt-3 bg-[rgba(110,231,183,0.16)] text-[#6EE7B7] border-[1px_solid_rgba(110,231,183,0.3)]">
                    <i className="icon-shield-check text-[11px]" />
                    Excellent Stability
                  </span>
                </div>
                <div className="relative">
                  <p className="text-[11.5px] leading-relaxed u-color-rgba-255-255-255-0-65">
                    Revenue outperforms forecast while opex trends below budget.
                  </p>
                  <div className="flex items-center justify-between mt-4 pt-3 border-t-[1px_solid_rgba(255,255,255,0.12)]">
                    <div>
                      <p className="text-[9.5px] u-color-rgba-255-255-255-0-5">Industry Benchmark</p>
                      <p className="text-[13px] font-bold text-white mt-0.5">
                        76 <span className="text-[10px] font-semibold u-color-6ee7b7">· you're +18 above</span>
                      </p>
                    </div>
                  </div>
                  {/* 6-month score trend */}
                  <div className="flex items-end gap-1 h-8 mt-3">
                    <div className="w-[100%] h-[55%] bg-[rgba(110,231,183,0.35)] [border-radius:2px]" />
                    <div className="w-[100%] h-[62%] bg-[rgba(110,231,183,0.45)] [border-radius:2px]" />
                    <div className="w-[100%] h-[70%] bg-[rgba(110,231,183,0.55)] [border-radius:2px]" />
                    <div className="w-[100%] h-[78%] bg-[rgba(110,231,183,0.7)] [border-radius:2px]" />
                    <div className="w-[100%] h-[88%] bg-[rgba(110,231,183,0.85)] [border-radius:2px]" />
                    <div className="w-[100%] h-[100%] bg-[#6EE7B7] [border-radius:2px]" />
                  </div>
                  <p className="text-[9px] mt-1.5 u-color-rgba-255-255-255-0-4">Feb · Mar · Apr · May · Jun · Jul</p>
                </div>
              </div>
              {/* Metric detail cards */}
              <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="rounded-xl p-3.5 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md u-background-surface-raised_border-1px-solid-border-subtle">
                  <div className="flex items-center justify-between">
                    <span className="grid place-items-center size-8 rounded-lg u-background-linear-gradient-150deg-color-success-500-color-su">
                      <i className="icon-target text-[14px]" />
                    </span>
                    <span className="badge-soft badge-success !text-[9.5px]">
                      <i className="icon-arrow-up-right text-[8px]" />
                      +5
                    </span>
                  </div>
                  <p className="font-display font-extrabold text-[24px] leading-none mt-2.5 counter-up">96</p>
                  <p className="text-[11px] font-semibold mt-1">Forecast Accuracy</p>
                  <p className="text-[9.5px] u-color-text-tertiary">96.4% of plan · all units</p>
                  <div className="flex items-end gap-[2px] h-3.5 mt-2.5">
                    <div className="w-[100%] h-[60%] bg-[var(--color-success-300)] [border-radius:1px]" />
                    <div className="w-[100%] h-[70%] bg-[var(--color-success-300)] [border-radius:1px]" />
                    <div className="w-[100%] h-[80%] bg-[var(--color-success-400)] [border-radius:1px]" />
                    <div className="w-[100%] h-[88%] bg-[var(--color-success-500)] [border-radius:1px]" />
                    <div className="u-width-100_height-96_background-color-success-500_border-radi" />
                  </div>
                </div>
                <div className="rounded-xl p-3.5 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md u-background-surface-raised_border-1px-solid-border-subtle">
                  <div className="flex items-center justify-between">
                    <span className="grid place-items-center size-8 rounded-lg u-background-linear-gradient-150deg-color-success-500-color-su">
                      <i className="icon-trending-up text-[14px]" />
                    </span>
                    <span className="badge-soft badge-success !text-[9.5px]">
                      <i className="icon-arrow-up-right text-[8px]" />
                      +2
                    </span>
                  </div>
                  <p className="font-display font-extrabold text-[24px] leading-none mt-2.5 counter-up">96</p>
                  <p className="text-[11px] font-semibold mt-1">Profitability</p>
                  <p className="text-[9.5px] u-color-text-tertiary">Net Profit $8.6M</p>
                  <div className="flex items-end gap-[2px] h-3.5 mt-2.5">
                    <div className="w-[100%] h-[50%] bg-[var(--color-success-300)] [border-radius:1px]" />
                    <div className="w-[100%] h-[65%] bg-[var(--color-success-300)] [border-radius:1px]" />
                    <div className="w-[100%] h-[75%] bg-[var(--color-success-400)] [border-radius:1px]" />
                    <div className="w-[100%] h-[85%] bg-[var(--color-success-500)] [border-radius:1px]" />
                    <div className="u-width-100_height-96_background-color-success-500_border-radi" />
                  </div>
                </div>
                <div className="rounded-xl p-3.5 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md u-background-surface-raised_border-1px-solid-border-subtle">
                  <div className="flex items-center justify-between">
                    <span className="grid place-items-center size-8 rounded-lg u-background-linear-gradient-150deg-color-info-500-color-info">
                      <i className="icon-droplet text-[14px]" />
                    </span>
                    <span className="badge-soft badge-success !text-[9.5px]">
                      <i className="icon-arrow-up-right text-[8px]" />
                      +1
                    </span>
                  </div>
                  <p className="font-display font-extrabold text-[24px] leading-none mt-2.5 counter-up">92</p>
                  <p className="text-[11px] font-semibold mt-1">Liquidity</p>
                  <p className="text-[9.5px] u-color-text-tertiary">Current Ratio 2.34x</p>
                  <div className="flex items-end gap-[2px] h-3.5 mt-2.5">
                    <div className="w-[100%] h-[58%] bg-[var(--color-info-300)] [border-radius:1px]" />
                    <div className="w-[100%] h-[64%] bg-[var(--color-info-300)] [border-radius:1px]" />
                    <div className="w-[100%] h-[72%] bg-[var(--color-info-400)] [border-radius:1px]" />
                    <div className="u-width-100_height-82_background-color-info-500_border-radius" />
                    <div className="w-[100%] h-[92%] bg-[var(--color-info-500)] [border-radius:1px]" />
                  </div>
                </div>
                <div className="rounded-xl p-3.5 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md u-background-surface-raised_border-1px-solid-border-subtle">
                  <div className="flex items-center justify-between">
                    <span className="grid place-items-center size-8 rounded-lg u-background-linear-gradient-150deg-color-success-500-color-su">
                      <i className="icon-gauge text-[14px]" />
                    </span>
                    <span className="badge-soft badge-success !text-[9.5px]">
                      <i className="icon-arrow-up-right text-[8px]" />
                      +3
                    </span>
                  </div>
                  <p className="font-display font-extrabold text-[24px] leading-none mt-2.5 counter-up">90</p>
                  <p className="text-[11px] font-semibold mt-1">Operating Efficiency</p>
                  <p className="text-[9.5px] u-color-text-tertiary">+9.2% profit margin</p>
                  <div className="flex items-end gap-[2px] h-3.5 mt-2.5">
                    <div className="w-[100%] h-[55%] bg-[var(--color-success-300)] [border-radius:1px]" />
                    <div className="w-[100%] h-[62%] bg-[var(--color-success-300)] [border-radius:1px]" />
                    <div className="w-[100%] h-[74%] bg-[var(--color-success-400)] [border-radius:1px]" />
                    <div className="w-[100%] h-[80%] bg-[var(--color-success-500)] [border-radius:1px]" />
                    <div className="w-[100%] h-[90%] bg-[var(--color-success-500)] [border-radius:1px]" />
                  </div>
                </div>
                <div className="rounded-xl p-3.5 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md u-background-surface-raised_border-1px-solid-border-subtle">
                  <div className="flex items-center justify-between">
                    <span className="grid place-items-center size-8 rounded-lg u-background-linear-gradient-150deg-color-info-500-color-info">
                      <i className="icon-shield-check text-[14px]" />
                    </span>
                    <span className="badge-soft badge-neutral !text-[9.5px]">
                      <i className="icon-minus text-[8px]" />0
                    </span>
                  </div>
                  <p className="font-display font-extrabold text-[24px] leading-none mt-2.5 counter-up">88</p>
                  <p className="text-[11px] font-semibold mt-1">Credit Standing</p>
                  <p className="text-[9.5px] u-color-text-tertiary">Rated AA− · stable outlook</p>
                  <div className="flex items-end gap-[2px] h-3.5 mt-2.5">
                    <div className="w-[100%] h-[80%] bg-[var(--color-info-400)] [border-radius:1px]" />
                    <div className="w-[100%] h-[78%] bg-[var(--color-info-400)] [border-radius:1px]" />
                    <div className="u-width-100_height-82_background-color-info-500_border-radius" />
                    <div className="w-[100%] h-[80%] bg-[var(--color-info-500)] [border-radius:1px]" />
                    <div className="w-[100%] h-[88%] bg-[var(--color-info-500)] [border-radius:1px]" />
                  </div>
                </div>
                <div className="rounded-xl p-3.5 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md u-background-surface-raised_border-1px-solid-border-subtle">
                  <div className="flex items-center justify-between">
                    <span className="grid place-items-center size-8 rounded-lg bg-[linear-gradient(150deg,_var(--color-warning-500),_var(--color-warning-600))] text-[#fff]">
                      <i className="icon-flame text-[14px]" />
                    </span>
                    <span className="badge-soft badge-danger !text-[9.5px]">
                      <i className="icon-arrow-down-right text-[8px]" />
                      −4
                    </span>
                  </div>
                  <p className="font-display font-extrabold text-[24px] leading-none mt-2.5 counter-up">78</p>
                  <p className="text-[11px] font-semibold mt-1">Burn Efficiency</p>
                  <p className="text-[9.5px] u-color-text-tertiary">14.2 mo runway remaining</p>
                  <div className="flex items-end gap-[2px] h-3.5 mt-2.5">
                    <div className="w-[100%] h-[95%] bg-[var(--color-warning-300)] [border-radius:1px]" />
                    <div className="w-[100%] h-[88%] bg-[var(--color-warning-400)] [border-radius:1px]" />
                    <div className="w-[100%] h-[80%] bg-[var(--color-warning-400)] [border-radius:1px]" />
                    <div className="w-[100%] h-[70%] bg-[var(--color-warning-500)] [border-radius:1px]" />
                    <div className="w-[100%] h-[78%] bg-[var(--color-warning-500)] [border-radius:1px]" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* ============ AI Financial Advisor ============ */}
        <div className="rounded-2xl p-[1.5px] animate-rise-in u-background-linear-gradient-135deg-color-primary-500-color-ac">
          <div className="rounded-2xl p-5 lg:p-6 u-background-surface-raised">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-8">
                <div className="flex items-center gap-2 mb-1">
                  <span className="grid place-items-center size-9 rounded-xl badge-solid-primary">
                    <i className="icon-sparkles text-[15px]" />
                  </span>
                  <div>
                    <h2 className="font-display font-bold text-[15px]">AI Financial Advisor</h2>
                    <p className="text-[10.5px] u-color-text-tertiary">Generated Today 10:15 AM · Confidence 94%</p>
                  </div>
                </div>
                <p className="text-[12.5px] mt-3 leading-relaxed u-color-text-secondary">
                  Revenue continues to outperform forecasts while operational costs remain below budget. Cash reserves
                  are expected to increase 14% next quarter, driven by strong enterprise contract renewals and
                  disciplined vendor spend.
                </p>
                <ul className="space-y-2 mt-4 text-[12px]">
                  <li className="flex items-start gap-2">
                    <i className="icon-lightbulb text-[12px] mt-0.5 u-color-color-accent-500" />
                    Reduce software licensing costs — 12 unused seats identified across Nimbus Cloud &amp; Datastream.
                  </li>
                  <li className="flex items-start gap-2">
                    <i className="icon-lightbulb text-[12px] mt-0.5 u-color-color-accent-500" />
                    Increase investment allocation to money market instruments given current rate environment.
                  </li>
                  <li className="flex items-start gap-2">
                    <i className="icon-lightbulb text-[12px] mt-0.5 u-color-color-accent-500" />
                    Refinancing opportunity detected on term loan — potential $84K annual savings.
                  </li>
                </ul>
              </div>
              <div className="lg:col-span-4 grid grid-cols-2 gap-3 content-start">
                <div className="rounded-xl p-3 u-background-surface-sunken">
                  <p className="text-[10px] u-color-text-tertiary">Budget Optimization</p>
                  <p className="font-display font-bold text-[15px] mt-0.5 u-color-color-success-600">+$186K</p>
                </div>
                <div className="rounded-xl p-3 u-background-surface-sunken">
                  <p className="text-[10px] u-color-text-tertiary">Expense Alerts</p>
                  <p className="font-display font-bold text-[15px] mt-0.5 u-color-color-warning-600-var-color-warning-500">
                    3 flagged
                  </p>
                </div>
                <div className="rounded-xl p-3 col-span-2 u-background-surface-sunken">
                  <p className="text-[10px] u-color-text-tertiary">Cash Reserve Prediction</p>
                  <p className="font-display font-bold text-[15px] mt-0.5">
                    $21.1M{" "}
                    <span className="text-[10.5px] font-semibold u-color-color-success-600">next quarter (+14%)</span>
                  </p>
                </div>
                <button type="button" className="btn btn-primary !text-[12px] col-span-2 justify-center">
                  <i className="icon-message-square text-[13px]" />
                  Ask AI Advisor
                </button>
              </div>
            </div>
          </div>
        </div>
        {/* ============ Cash Flow Intelligence ============ */}
        <div className="bento-grid">
          <div className="surface-card is-interactive col-span-12 lg:col-span-8 p-5 lg:p-6 animate-rise-in">
            <div className="flex items-center justify-between mb-1">
              <h2 className="font-display font-bold text-[15px]">Cash Flow Intelligence</h2>
              <span className="badge-soft badge-info">Rolling 12-mo</span>
            </div>
            <p className="text-[11.5px] mb-3 u-color-text-tertiary">
              Operating, investing &amp; financing cash flow, monthly
            </p>
            {/* Quarterly cash flow ledger: stacked composition bars (typographic, non-chart) */}
            <div className="flex items-center gap-4 text-[10.5px] mb-3 u-color-text-tertiary">
              <span className="flex items-center gap-1.5">
                <span className="size-2 rounded-[3px] u-background-color-success-500" />
                Operating
              </span>
              <span className="flex items-center gap-1.5">
                <span className="size-2 rounded-[3px] u-background-color-danger-500" />
                Investing
              </span>
              <span className="flex items-center gap-1.5">
                <span className="size-2 rounded-[3px] u-background-color-warning-500" />
                Financing
              </span>
            </div>
            <div className="space-y-2.5">
              <div className="flex items-center gap-4 rounded-xl px-3.5 py-3 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md u-background-surface-raised_border-1px-solid-border-subtle">
                <span className="text-[12px] font-bold w-6 shrink-0">Q1</span>
                <div
                  className="flex-1 flex h-3.5 rounded-full overflow-hidden u-background-surface-sunken"
                  title="Operating +$1.97M · Investing -$0.56M · Financing -$0.19M"
                >
                  <span className="u-width-72_background-color-success-500" />
                  <span className="w-[20%] bg-[var(--color-danger-500)]" />
                  <span className="u-width-8_background-color-warning-500" />
                </div>
                <span className="text-[10.5px] shrink-0 hidden sm:inline u-color-text-tertiary">
                  +$1.97M · −$0.56M · −$0.19M
                </span>
                <span className="font-display font-bold text-[14px] w-16 text-right shrink-0 u-color-color-success-600">
                  $1.22M
                </span>
              </div>
              <div className="flex items-center gap-4 rounded-xl px-3.5 py-3 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md u-background-surface-raised_border-1px-solid-border-subtle">
                <span className="text-[12px] font-bold w-6 shrink-0">Q2</span>
                <div
                  className="flex-1 flex h-3.5 rounded-full overflow-hidden u-background-surface-sunken"
                  title="Operating +$2.29M · Investing -$0.69M · Financing -$0.23M"
                >
                  <span className="u-width-71_background-color-success-500" />
                  <span className="u-width-21_background-color-danger-500" />
                  <span className="u-width-8_background-color-warning-500" />
                </div>
                <span className="text-[10.5px] shrink-0 hidden sm:inline u-color-text-tertiary">
                  +$2.29M · −$0.69M · −$0.23M
                </span>
                <span className="font-display font-bold text-[14px] w-16 text-right shrink-0 u-color-color-success-600">
                  $1.37M
                </span>
              </div>
              <div className="flex items-center gap-4 rounded-xl px-3.5 py-3 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md u-background-surface-raised_border-1px-solid-border-subtle">
                <span className="text-[12px] font-bold w-6 shrink-0">Q3</span>
                <div
                  className="flex-1 flex h-3.5 rounded-full overflow-hidden u-background-surface-sunken"
                  title="Operating +$2.39M · Investing -$0.72M · Financing -$0.25M"
                >
                  <span className="u-width-71_background-color-success-500" />
                  <span className="u-width-21_background-color-danger-500" />
                  <span className="u-width-8_background-color-warning-500" />
                </div>
                <span className="text-[10.5px] shrink-0 hidden sm:inline u-color-text-tertiary">
                  +$2.39M · −$0.72M · −$0.25M
                </span>
                <span className="font-display font-bold text-[14px] w-16 text-right shrink-0 u-color-color-success-600">
                  $1.42M
                </span>
              </div>
              <div className="flex items-center gap-4 rounded-xl px-3.5 py-3 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md u-background-surface-raised_border-1px-solid-border-subtle">
                <span className="text-[12px] font-bold w-6 shrink-0">Q4</span>
                <div
                  className="flex-1 flex h-3.5 rounded-full overflow-hidden u-background-surface-sunken"
                  title="Operating +$2.74M · Investing -$0.88M · Financing -$0.30M"
                >
                  <span className="u-width-70_background-color-success-500" />
                  <span className="u-width-22_background-color-danger-500" />
                  <span className="u-width-8_background-color-warning-500" />
                </div>
                <span className="text-[10.5px] shrink-0 hidden sm:inline u-color-text-tertiary">
                  +$2.74M · −$0.88M · −$0.30M
                </span>
                <span className="font-display font-bold text-[14px] w-16 text-right shrink-0 u-color-color-success-600">
                  $1.56M
                </span>
              </div>
            </div>
            <div className="grid grid-cols-4 gap-3 mt-3">
              <div className="rounded-lg p-2.5 u-background-surface-sunken">
                <p className="text-[10px] u-color-text-tertiary">Operating CF</p>
                <p className="font-display font-bold text-[14px] mt-0.5">$9.8M</p>
              </div>
              <div className="rounded-lg p-2.5 u-background-surface-sunken">
                <p className="text-[10px] u-color-text-tertiary">Investing CF</p>
                <p className="font-display font-bold text-[14px] mt-0.5">−$3.2M</p>
              </div>
              <div className="rounded-lg p-2.5 u-background-surface-sunken">
                <p className="text-[10px] u-color-text-tertiary">Financing CF</p>
                <p className="font-display font-bold text-[14px] mt-0.5">−$1.1M</p>
              </div>
              <div className="rounded-lg p-2.5 u-background-color-mix-in-oklab-color-success-500-10-transpare">
                <p className="text-[10px] u-color-text-tertiary">Net Cash Flow</p>
                <p className="font-display font-bold text-[14px] mt-0.5 u-color-color-success-600">+$5.5M</p>
              </div>
            </div>
          </div>
          {/* Sales value and quotation conversion widget */}
          <div className="surface-card is-interactive col-span-12 lg:col-span-4 p-5 lg:p-6 animate-rise-in flex flex-col">
            <div className="flex items-center justify-between mb-1"><h2 className="font-display font-bold text-[14px]">ارزش فروش</h2><span className="badge-soft badge-success">داده آزمایشی</span></div>
            <p className="text-[11.5px] mb-4 u-color-text-tertiary">وضعیت تبدیل پیش‌فاکتور به فروش نهایی</p>
            <div className="flex items-end justify-center gap-4 my-2"><span className="grid place-items-center size-14 rounded-2xl shrink-0 u-background-color-mix-in-oklab-color-success-500-16-transpare"><i className="icon-trending-up text-[22px]" /></span><div className="text-left"><p className="font-display font-extrabold text-[30px] leading-none">۶۸<span className="text-[14px] font-semibold u-color-text-tertiary">٪</span></p><p className="text-[11px] mt-1 u-color-text-tertiary">نرخ تبدیل</p></div></div>
            <div className="flex items-center gap-[3px] mt-4" title="68 درصد تبدیل"><span className="h-6 flex-[0.68] rounded-[3px] u-background-linear-gradient-180deg-color-success-500-color-su" /><span className="h-6 flex-[0.32] rounded-[3px] u-background-border-subtle" /></div>
            <div className="flex items-center justify-between mt-1 text-[9.5px] u-color-text-tertiary"><span>پیش‌فاکتور</span><span>فروش نهایی</span></div>
            <div className="flex items-center gap-4 mt-4 pt-4 text-[12px] u-border-top-1px-dashed-border-subtle"><div className="flex-1"><p className="u-color-text-tertiary">فروش نهایی</p><p className="font-display font-bold text-[15px]">۲۴۰٬۰۰۰٬۰۰۰ ریال</p><p className="text-[10px] u-color-text-tertiary mt-0.5">متراژ: ۱٬۰۰۰ متر</p></div><div className="w-px h-12 u-background-border-subtle" /><div className="flex-1"><p className="u-color-text-tertiary">پیش‌فاکتور شده</p><p className="font-display font-bold text-[15px]">۳۵۰٬۰۰۰٬۰۰۰ ریال</p><p className="text-[10px] u-color-text-tertiary mt-0.5">متراژ: ۱٬۴۵۰ متر</p></div></div>
            <p className="text-[11px] mt-3 leading-relaxed u-color-text-tertiary"><i className="icon-sparkles text-[11px] u-color-color-accent-500" /> وضعیت تبدیل پیش‌فاکتور به فروش نهایی در محدوده مطلوب قرار دارد.</p>
          </div>        </div>
        {/* ============ Financial Forecast Center ============ */}
        <div className="surface-card is-interactive p-5 lg:p-6 animate-rise-in">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
            <h2 className="font-display font-bold text-[15px]">Financial Forecast Center</h2>
            <span className="badge-soft badge-info">Forecast accuracy 96.4%</span>
          </div>
          <p className="text-[11.5px] mb-3 u-color-text-tertiary">
            Revenue, expense &amp; profit projection — best / expected / worst case
          </p>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div className="lg:col-span-8">
              {/* Quarterly scenario spread (typographic, non-chart) */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                <div className="rounded-xl p-3.5 text-center u-background-surface-raised_border-1px-solid-border-subtle">
                  <span className="badge-soft badge-neutral !text-[9.5px]">Q1</span>
                  <p className="font-display font-extrabold text-[22px] leading-none mt-2.5">$32.5M</p>
                  <p className="text-[10px] mt-1 u-color-text-tertiary">مورد انتظار</p>
                  <div className="flex items-center justify-center gap-1.5 mt-3">
                    <span className="inline-flex items-center gap-1 text-[10.5px] font-semibold px-2 py-1 rounded-full u-background-color-mix-in-oklab-color-success-500-14-transpare">
                      <i className="icon-arrow-up-right text-[9px]" />
                      +4.6%
                    </span>
                    <span className="inline-flex items-center gap-1 text-[10.5px] font-semibold px-2 py-1 rounded-full u-background-color-mix-in-oklab-color-danger-500-14-transparen">
                      <i className="icon-arrow-down-right text-[9px]" />
                      -6.2%
                    </span>
                  </div>
                </div>
                <div className="rounded-xl p-3.5 text-center u-background-surface-raised_border-1px-solid-border-subtle">
                  <span className="badge-soft badge-neutral !text-[9.5px]">Q2</span>
                  <p className="font-display font-extrabold text-[22px] leading-none mt-2.5">$34.5M</p>
                  <p className="text-[10px] mt-1 u-color-text-tertiary">مورد انتظار</p>
                  <div className="flex items-center justify-center gap-1.5 mt-3">
                    <span className="inline-flex items-center gap-1 text-[10.5px] font-semibold px-2 py-1 rounded-full u-background-color-mix-in-oklab-color-success-500-14-transpare">
                      <i className="icon-arrow-up-right text-[9px]" />
                      +6.4%
                    </span>
                    <span className="inline-flex items-center gap-1 text-[10.5px] font-semibold px-2 py-1 rounded-full u-background-color-mix-in-oklab-color-danger-500-14-transparen">
                      <i className="icon-arrow-down-right text-[9px]" />
                      -8.7%
                    </span>
                  </div>
                </div>
                <div className="rounded-xl p-3.5 text-center u-background-surface-raised_border-1px-solid-border-subtle">
                  <span className="badge-soft badge-neutral !text-[9.5px]">Q3</span>
                  <p className="font-display font-extrabold text-[22px] leading-none mt-2.5">$37.5M</p>
                  <p className="text-[10px] mt-1 u-color-text-tertiary">مورد انتظار</p>
                  <div className="flex items-center justify-center gap-1.5 mt-3">
                    <span className="inline-flex items-center gap-1 text-[10.5px] font-semibold px-2 py-1 rounded-full u-background-color-mix-in-oklab-color-success-500-14-transpare">
                      <i className="icon-arrow-up-right text-[9px]" />
                      +8.0%
                    </span>
                    <span className="inline-flex items-center gap-1 text-[10.5px] font-semibold px-2 py-1 rounded-full u-background-color-mix-in-oklab-color-danger-500-14-transparen">
                      <i className="icon-arrow-down-right text-[9px]" />
                      -10.7%
                    </span>
                  </div>
                </div>
                <div className="rounded-xl p-3.5 text-center u-background-surface-raised_border-1px-solid-border-subtle">
                  <span className="badge-soft badge-neutral !text-[9.5px]">Q4</span>
                  <p className="font-display font-extrabold text-[22px] leading-none mt-2.5">$41.0M</p>
                  <p className="text-[10px] mt-1 u-color-text-tertiary">مورد انتظار</p>
                  <div className="flex items-center justify-center gap-1.5 mt-3">
                    <span className="inline-flex items-center gap-1 text-[10.5px] font-semibold px-2 py-1 rounded-full u-background-color-mix-in-oklab-color-success-500-14-transpare">
                      <i className="icon-arrow-up-right text-[9px]" />
                      +7.8%
                    </span>
                    <span className="inline-flex items-center gap-1 text-[10.5px] font-semibold px-2 py-1 rounded-full u-background-color-mix-in-oklab-color-danger-500-14-transparen">
                      <i className="icon-arrow-down-right text-[9px]" />
                      -10.2%
                    </span>
                  </div>
                </div>
              </div>
              <p className="text-[10.5px] mt-3 u-color-text-tertiary">
                Percentages show swing from Expected to Best (green) and Worst (red) case.
              </p>
            </div>
            <div className="lg:col-span-4 space-y-2.5">
              <div className="rounded-lg p-3 flex items-center justify-between u-background-color-mix-in-oklab-color-success-500-8-transparen">
                <span className="text-[12px] font-medium">Best Case</span>
                <span className="font-display font-bold text-[14px] u-color-color-success-600">$44.2M</span>
              </div>
              <div className="rounded-lg p-3 flex items-center justify-between u-background-surface-sunken">
                <span className="text-[12px] font-medium">Expected Case</span>
                <span className="font-display font-bold text-[14px]">$41.0M</span>
              </div>
              <div className="rounded-lg p-3 flex items-center justify-between u-background-color-mix-in-oklab-color-danger-500-8-transparent">
                <span className="text-[12px] font-medium">Worst Case</span>
                <span className="font-display font-bold text-[14px] u-color-color-danger-600">$36.8M</span>
              </div>
            </div>
          </div>
        </div>
        {/* ============ Investment Portfolio + Treasury Dashboard ============ */}
        <div className="bento-grid">
          <div className="surface-card is-interactive col-span-12 lg:col-span-7 p-5 lg:p-6 animate-rise-in">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h2 className="font-display font-bold text-[15px]">Investment Portfolio</h2>
              <span className="badge-soft badge-success">YTD +11.8%</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-3">
              <div>
                <p className="text-[10.5px] u-color-text-tertiary">Portfolio Value</p>
                <p className="font-display font-bold text-[18px] mt-0.5 counter-up">$24.6M</p>
              </div>
              <div>
                <p className="text-[10.5px] u-color-text-tertiary">Today's Gain</p>
                <p className="font-display font-bold text-[18px] mt-0.5 u-color-color-success-600 counter-up">+$142K</p>
              </div>
              <div>
                <p className="text-[10.5px] u-color-text-tertiary">YTD Return</p>
                <p className="font-display font-bold text-[18px] mt-0.5 u-color-color-success-600 counter-up">+11.8%</p>
              </div>
            </div>
            {/* Asset allocation bar (non-chart) */}
            <div className="flex h-5 rounded-full overflow-hidden">
              <div className="w-[38%] bg-[var(--color-primary-600)]" title="Stocks 38%" />
              <div title="Bonds 24%" className="u-width-24_background-color-info-500" />
              <div title="Real Estate 18%" className="u-width-18_background-color-accent-500" />
              <div className="w-[13%] bg-[var(--color-warning-500)]" title="Mutual Funds 13%" />
              <div className="w-[7%] bg-[var(--color-neutral-400)]" title="Crypto 7%" />
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 mt-4">
              <div className="rounded-lg p-2.5 u-background-surface-sunken">
                <span className="flex items-center gap-1.5 text-[10px] u-color-text-tertiary">
                  <span className="size-2 rounded-full shrink-0 u-background-color-primary-600" />
                  Stocks
                </span>
                <p className="font-display font-bold text-[13.5px] mt-1">38%</p>
              </div>
              <div className="rounded-lg p-2.5 u-background-surface-sunken">
                <span className="flex items-center gap-1.5 text-[10px] u-color-text-tertiary">
                  <span className="size-2 rounded-full shrink-0 u-background-color-info-500" />
                  Bonds
                </span>
                <p className="font-display font-bold text-[13.5px] mt-1">24%</p>
              </div>
              <div className="rounded-lg p-2.5 u-background-surface-sunken">
                <span className="flex items-center gap-1.5 text-[10px] u-color-text-tertiary">
                  <span className="size-2 rounded-full shrink-0 u-background-color-accent-500" />
                  Real Estate
                </span>
                <p className="font-display font-bold text-[13.5px] mt-1">18%</p>
              </div>
              <div className="rounded-lg p-2.5 u-background-surface-sunken">
                <span className="flex items-center gap-1.5 text-[10px] u-color-text-tertiary">
                  <span className="size-2 rounded-full shrink-0 u-background-color-warning-500" />
                  Mutual Funds
                </span>
                <p className="font-display font-bold text-[13.5px] mt-1">13%</p>
              </div>
              <div className="rounded-lg p-2.5 u-background-surface-sunken">
                <span className="flex items-center gap-1.5 text-[10px] u-color-text-tertiary">
                  <span className="size-2 rounded-full shrink-0 u-background-color-neutral-400" />
                  Crypto
                </span>
                <p className="font-display font-bold text-[13.5px] mt-1">7%</p>
              </div>
            </div>
            <div className="flex items-center gap-4 mt-4 pt-4 border-t text-[12px] u-border-color-border-subtle">
              <div className="flex-1">
                <p className="u-color-text-tertiary">Best Performer</p>
                <p className="font-display font-bold text-[14px] mt-0.5">
                  Stocks <span className="font-semibold u-color-color-success-600">+16.2%</span>
                </p>
              </div>
              <div className="w-px h-8 u-background-border-subtle" />
              <div className="flex-1">
                <p className="u-color-text-tertiary">Risk Rating</p>
                <p className="font-display font-bold text-[14px] mt-0.5">متوسط</p>
              </div>
              <div className="w-px h-8 u-background-border-subtle" />
              <div className="flex-1">
                <p className="u-color-text-tertiary">Rebalance Due</p>
                <p className="font-display font-bold text-[14px] mt-0.5">Sep 2026</p>
              </div>
            </div>
          </div>
          <div className="surface-card is-interactive col-span-12 lg:col-span-5 p-5 lg:p-6 animate-rise-in">
            <h2 className="font-display font-bold text-[15px] mb-1">Treasury Dashboard</h2>
            <p className="text-[11.5px] mb-3 u-color-text-tertiary">Liquidity, debt &amp; capital structure</p>
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-lg p-3 u-background-surface-sunken">
                <p className="text-[10px] u-color-text-tertiary">Available Capital</p>
                <p className="font-display font-bold text-[15px] mt-0.5">$18.5M</p>
              </div>
              <div className="rounded-lg p-3 u-background-surface-sunken">
                <p className="text-[10px] u-color-text-tertiary">Total Debt</p>
                <p className="font-display font-bold text-[15px] mt-0.5">$12.2M</p>
              </div>
              <div className="rounded-lg p-3 u-background-surface-sunken">
                <p className="text-[10px] u-color-text-tertiary">Credit Lines</p>
                <p className="font-display font-bold text-[15px] mt-0.5">$8.0M avail.</p>
              </div>
              <div className="rounded-lg p-3 u-background-surface-sunken">
                <p className="text-[10px] u-color-text-tertiary">Interest Expense</p>
                <p className="font-display font-bold text-[15px] mt-0.5">$412K / qtr</p>
              </div>
            </div>
            <div className="mt-3">
              <div className="flex items-center justify-between text-[10.5px] mb-1 u-color-text-tertiary">
                <span>Debt-to-EBITDA</span>
                <span className="font-semibold u-color-text-secondary">2.8x of 3.0x cap</span>
              </div>
              <div className="h-2 rounded-full overflow-hidden u-background-surface-sunken">
                <div className="h-full rounded-full w-[93%] bg-[var(--color-warning-500)]" />
              </div>
            </div>
          </div>
        </div>
        {/* ============ Cash Position Hero ============ */}
        <div className="glass-panel rounded-2xl p-5 lg:p-7 relative overflow-hidden animate-rise-in [background-image:radial-gradient(circle_at_85%_15%,_color-mix(in_oklab,_var(--color-primary-500)_16%,_transparent),_transparent_60%)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center relative">
            <div className="lg:col-span-5">
              <p className="text-[11.5px] font-semibold uppercase tracking-wide flex items-center gap-1.5 u-color-text-tertiary">
                <i className="icon-vault text-[13px]" />
                Consolidated Cash Position
              </p>
              <h2 className="font-display font-extrabold text-[40px] lg:text-[46px] leading-none mt-2 counter-up">
                $18,462,940
              </h2>
              <div className="flex items-center gap-2 mt-2.5">
                <span className="badge-soft badge-success">
                  <i className="icon-arrow-up-right text-[9px]" />
                  4.8% vs last week
                </span>
                <span className="text-[11.5px] u-color-text-tertiary">Across 6 entities · 11 accounts</span>
              </div>
              <div className="flex items-center gap-4 mt-5 text-[12px]">
                <div>
                  <p className="u-color-text-tertiary">Runway</p>
                  <p className="font-display font-bold text-[16px] mt-0.5">14.2 months</p>
                </div>
                <div className="w-px h-8 u-background-border-subtle" />
                <div>
                  <p className="u-color-text-tertiary">Burn Rate</p>
                  <p className="font-display font-bold text-[16px] mt-0.5">$1.30M / mo</p>
                </div>
                <div className="w-px h-8 u-background-border-subtle" />
                <div>
                  <p className="u-color-text-tertiary">Liquidity Ratio</p>
                  <p className="font-display font-bold text-[16px] mt-0.5">2.34x</p>
                </div>
              </div>
            </div>
            <div className="lg:col-span-7">
              <p className="text-[11px] font-semibold uppercase tracking-wide mb-2 u-color-text-tertiary">
                14-Day Cash Trajectory
              </p>
              <div className="flex items-end gap-1.5 h-24">
                <div className="flex-1 rounded-t-md h-[58%] bg-[var(--color-primary-300)]" />
                <div className="flex-1 rounded-t-md h-[64%] bg-[var(--color-primary-300)]" />
                <div className="flex-1 rounded-t-md h-[61%] bg-[var(--color-primary-400)]" />
                <div className="flex-1 rounded-t-md u-height-70_background-color-primary-400" />
                <div className="flex-1 rounded-t-md u-height-66_background-color-primary-400" />
                <div className="flex-1 rounded-t-md h-[74%] bg-[var(--color-primary-500)]" />
                <div className="flex-1 rounded-t-md h-[69%] bg-[var(--color-primary-500)]" />
                <div className="flex-1 rounded-t-md u-height-78_background-color-primary-500" />
                <div className="flex-1 rounded-t-md h-[72%] bg-[var(--color-primary-600)]" />
                <div className="flex-1 rounded-t-md h-[82%] bg-[var(--color-primary-600)]" />
                <div className="flex-1 rounded-t-md h-[88%] bg-[var(--color-primary-600)]" />
                <div className="flex-1 rounded-t-md h-[85%] bg-[var(--color-primary-700)]" />
                <div className="flex-1 rounded-t-md h-[94%] bg-[var(--color-primary-700)]" />
                <div className="flex-1 rounded-t-md h-[100%] bg-[linear-gradient(180deg,_var(--color-primary-500),_var(--color-primary-700))]" />
              </div>
              <div className="flex items-center justify-between text-[10.5px] mt-2 u-color-text-tertiary">
                <span>Jul 8</span>
                <span>Jul 12</span>
                <span>Jul 16</span>
                <span>Jul 20</span>
              </div>
              <div className="grid grid-cols-3 gap-3 mt-4">
                <div className="rounded-lg p-2.5 u-background-surface-sunken">
                  <p className="text-[10.5px] u-color-text-tertiary">Operating</p>
                  <p className="font-display font-bold text-[15px] mt-0.5">$11.28M</p>
                </div>
                <div className="rounded-lg p-2.5 u-background-surface-sunken">
                  <p className="text-[10.5px] u-color-text-tertiary">Reserve</p>
                  <p className="font-display font-bold text-[15px] mt-0.5">$5.10M</p>
                </div>
                <div className="rounded-lg p-2.5 u-background-surface-sunken">
                  <p className="text-[10.5px] u-color-text-tertiary">Restricted</p>
                  <p className="font-display font-bold text-[15px] mt-0.5">$2.08M</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* ============ Section: Flow Panels + Treasury ============ */}
        <div className="bento-grid">
          {/* Income Flow */}
          <div className="col-span-12 lg:col-span-6 rounded-2xl p-[1.5px] animate-rise-in bg-[linear-gradient(135deg,_var(--color-success-500),_color-mix(in_oklab,_var(--color-success-500)_40%,_var(--color-primary-500)))]">
            <div className="rounded-2xl p-5 lg:p-6 relative overflow-hidden bg-[var(--surface-raised)] [background-image:radial-gradient(circle_at_100%_0%,_color-mix(in_oklab,_var(--color-success-500)_10%,_transparent),_transparent_60%)]">
              <div className="flex items-center gap-2.5 mb-4 relative">
                <span className="grid place-items-center size-9 rounded-xl shrink-0 u-background-linear-gradient-135deg-color-success-500-color-su">
                  <i className="icon-trending-up text-[16px] u-color-fff" />
                </span>
                <div className="min-w-0 flex-1">
                  <h2 className="font-display font-bold text-[15px]">Income Flow</h2>
                  <p className="text-[11px] u-color-text-tertiary">Revenue streams into consolidated cash</p>
                </div>
                <span className="badge-soft badge-success shrink-0">
                  <i className="icon-arrow-up-right text-[9px]" />
                  12.4%
                </span>
              </div>
              <p className="font-display font-extrabold text-[28px] leading-none relative">
                <span className="counter-up">$4,394,000</span>
                <span className="text-[12px] font-semibold ml-1.5 u-color-text-tertiary">total inflow</span>
              </p>
              <ul className="space-y-2 mt-4 -mx-1.5 relative">
                <li className="flex items-center gap-3 px-2 py-2.5 rounded-xl transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md u-background-surface-raised_border-1px-solid-border-subtle">
                  <span className="grid place-items-center size-9 rounded-full shrink-0 u-background-linear-gradient-135deg-color-success-500-color-su">
                    <i className="icon-refresh-cw text-[16px] u-color-fff" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[12.5px] font-semibold truncate">Product Subscriptions</span>
                    <span className="block text-[10.5px] u-color-text-tertiary">49.7% of total inflow</span>
                  </span>
                  <span className="font-display font-bold text-[13.5px] shrink-0">$2,184,600</span>
                </li>
                <li className="flex items-center gap-3 px-2 py-2.5 rounded-xl transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md u-background-surface-raised_border-1px-solid-border-subtle">
                  <span className="grid place-items-center size-9 rounded-full shrink-0 u-background-linear-gradient-135deg-color-success-500-color-su">
                    <i className="icon-briefcase text-[16px] u-color-fff" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[12.5px] font-semibold truncate">Enterprise Contracts</span>
                    <span className="block text-[10.5px] u-color-text-tertiary">32.0% of total inflow</span>
                  </span>
                  <span className="font-display font-bold text-[13.5px] shrink-0">$1,406,900</span>
                </li>
                <li className="flex items-center gap-3 px-2 py-2.5 rounded-xl transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md u-background-surface-raised_border-1px-solid-border-subtle">
                  <span className="grid place-items-center size-9 rounded-full shrink-0 u-background-linear-gradient-135deg-color-success-500-color-su">
                    <i className="icon-toolbox text-[16px] u-color-fff" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[12.5px] font-semibold truncate">Professional Services</span>
                    <span className="block text-[10.5px] u-color-text-tertiary">13.4% of total inflow</span>
                  </span>
                  <span className="font-display font-bold text-[13.5px] shrink-0">$588,200</span>
                </li>
                <li className="flex items-center gap-3 px-2 py-2.5 rounded-xl transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md u-background-surface-raised_border-1px-solid-border-subtle">
                  <span className="grid place-items-center size-9 rounded-full shrink-0 u-background-linear-gradient-135deg-color-success-500-color-su">
                    <i className="icon-percent text-[16px] u-color-fff" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[12.5px] font-semibold truncate">Interest &amp; Investments</span>
                    <span className="block text-[10.5px] u-color-text-tertiary">4.9% of total inflow</span>
                  </span>
                  <span className="font-display font-bold text-[13.5px] shrink-0">$214,300</span>
                </li>
              </ul>
            </div>
          </div>
          {/* Expense Flow */}
          <div className="col-span-12 lg:col-span-6 rounded-2xl p-[1.5px] animate-rise-in bg-[linear-gradient(135deg,_var(--color-danger-500),_color-mix(in_oklab,_var(--color-danger-500)_40%,_var(--color-warning-500)))]">
            <div className="rounded-2xl p-5 lg:p-6 relative overflow-hidden bg-[var(--surface-raised)] [background-image:radial-gradient(circle_at_100%_0%,_color-mix(in_oklab,_var(--color-danger-500)_10%,_transparent),_transparent_60%)]">
              <div className="flex items-center gap-2.5 mb-4 relative">
                <span className="grid place-items-center size-9 rounded-xl shrink-0 u-background-linear-gradient-135deg-color-danger-500-color-dan">
                  <i className="icon-trending-down text-[16px] u-color-fff" />
                </span>
                <div className="min-w-0 flex-1">
                  <h2 className="font-display font-bold text-[15px]">Expense Flow</h2>
                  <p className="text-[11px] u-color-text-tertiary">Cash outflows by function</p>
                </div>
                <span className="badge-soft badge-danger shrink-0">
                  <i className="icon-arrow-down-right text-[9px]" />
                  6.1%
                </span>
              </div>
              <p className="font-display font-extrabold text-[28px] leading-none relative">
                <span className="counter-up">$3,077,950</span>
                <span className="text-[12px] font-semibold ml-1.5 u-color-text-tertiary">total outflow</span>
              </p>
              <ul className="space-y-2 mt-4 -mx-1.5 relative">
                <li className="flex items-center gap-3 px-2 py-2.5 rounded-xl transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md u-background-surface-raised_border-1px-solid-border-subtle">
                  <span className="grid place-items-center size-9 rounded-full shrink-0 u-background-linear-gradient-135deg-color-danger-500-color-dan">
                    <i className="icon-users text-[16px] u-color-fff" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[12.5px] font-semibold truncate">Payroll &amp; Benefits</span>
                    <span className="block text-[10.5px] u-color-text-tertiary">59.9% of total outflow</span>
                  </span>
                  <span className="font-display font-bold text-[13.5px] shrink-0">$1,842,400</span>
                </li>
                <li className="flex items-center gap-3 px-2 py-2.5 rounded-xl transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md u-background-surface-raised_border-1px-solid-border-subtle">
                  <span className="grid place-items-center size-9 rounded-full shrink-0 u-background-linear-gradient-135deg-color-danger-500-color-dan">
                    <i className="icon-truck text-[16px] u-color-fff" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[12.5px] font-semibold truncate">Vendor &amp; Supplier</span>
                    <span className="block text-[10.5px] u-color-text-tertiary">23.2% of total outflow</span>
                  </span>
                  <span className="font-display font-bold text-[13.5px] shrink-0">$712,850</span>
                </li>
                <li className="flex items-center gap-3 px-2 py-2.5 rounded-xl transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md u-background-surface-raised_border-1px-solid-border-subtle">
                  <span className="grid place-items-center size-9 rounded-full shrink-0 u-background-linear-gradient-135deg-color-danger-500-color-dan">
                    <i className="icon-cloud text-[16px] u-color-fff" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[12.5px] font-semibold truncate">Infrastructure &amp; SaaS</span>
                    <span className="block text-[10.5px] u-color-text-tertiary">10.4% of total outflow</span>
                  </span>
                  <span className="font-display font-bold text-[13.5px] shrink-0">$318,600</span>
                </li>
                <li className="flex items-center gap-3 px-2 py-2.5 rounded-xl transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md u-background-surface-raised_border-1px-solid-border-subtle">
                  <span className="grid place-items-center size-9 rounded-full shrink-0 u-background-linear-gradient-135deg-color-danger-500-color-dan">
                    <i className="icon-megaphone text-[16px] u-color-fff" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[12.5px] font-semibold truncate">Marketing &amp; Travel</span>
                    <span className="block text-[10.5px] u-color-text-tertiary">6.6% of total outflow</span>
                  </span>
                  <span className="font-display font-bold text-[13.5px] shrink-0">$204,100</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
        {/* ============ Section: Budget Forecast (gradient border) + Recent Payments + Expense Categories ============ */}
        <div className="bento-grid">
          {/* Budget Forecast - gradient border focal card */}
          <div className="col-span-12 lg:col-span-4 rounded-2xl p-[1.5px] animate-rise-in u-background-linear-gradient-135deg-color-primary-500-color-ac">
            <div className="rounded-2xl h-full p-5 lg:p-6 u-background-surface-raised">
              <div className="flex items-center gap-2 mb-1">
                <span className="grid place-items-center size-8 rounded-lg badge-solid-primary">
                  <i className="icon-target text-[14px]" />
                </span>
                <h2 className="font-display font-bold text-[15px]">Budget Forecast</h2>
              </div>
              <p className="text-[11.5px] mb-4 u-color-text-tertiary">Projected year-end position at current pace</p>
              <h3 className="font-display font-extrabold text-[26px] leading-none">
                <span className="counter-up">$1.94M</span>{" "}
                <span className="text-[13px] font-semibold u-color-color-success-600">under budget</span>
              </h3>
              <div className="mt-3">
                <div className="flex items-center justify-between text-[10.5px] mb-1 u-color-text-tertiary">
                  <span>Spent to date</span>
                  <span className="font-semibold u-color-text-secondary">$7.66M of $9.6M</span>
                </div>
                <div className="h-2 rounded-full overflow-hidden u-background-surface-sunken">
                  <div className="h-full rounded-full w-[80%] bg-[linear-gradient(90deg,_var(--color-primary-500),_var(--color-accent-500))]" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2.5 mt-4 pt-4 border-t u-border-color-border-subtle">
                <div className="rounded-lg p-2.5 u-background-surface-sunken">
                  <p className="text-[10px] u-color-text-tertiary">Remaining Budget</p>
                  <p className="font-display font-bold text-[14px] mt-0.5">$1.94M</p>
                </div>
                <div className="rounded-lg p-2.5 u-background-surface-sunken">
                  <p className="text-[10px] u-color-text-tertiary">Months Left</p>
                  <p className="font-display font-bold text-[14px] mt-0.5">5.4 mo</p>
                </div>
              </div>
            </div>
          </div>
          {/* Recent Payments */}
          <div className="surface-card is-interactive col-span-12 lg:col-span-4 p-5 lg:p-6 animate-rise-in">
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-display font-bold text-[15px]">Recent Payments</h2>
              <Link to={all_routes.paymentCenter} className="text-[11.5px] font-semibold u-color-color-primary-600">
                مشاهده همه
              </Link>
            </div>
            <ul className="space-y-1 -mx-1.5">
              <li className="flex items-center gap-3 px-1.5 py-2 rounded-lg hover:bg-[var(--surface-sunken)]">
                <span className="grid place-items-center size-8 rounded-lg shrink-0 badge-solid-success">
                  <i className="icon-arrow-down-left text-[13px]" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[12.5px] font-semibold truncate">Northwind Retail</span>
                  <span className="block text-[10.5px] u-color-text-tertiary">Jul 21, 9:14 AM</span>
                </span>
                <span className="font-semibold text-[12.5px] shrink-0 u-color-color-success-600">+$62,100</span>
              </li>
              <li className="flex items-center gap-3 px-1.5 py-2 rounded-lg hover:bg-[var(--surface-sunken)]">
                <span className="grid place-items-center size-8 rounded-lg shrink-0 badge-solid-danger">
                  <i className="icon-arrow-up-right text-[13px]" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[12.5px] font-semibold truncate">Payroll Batch #0729</span>
                  <span className="block text-[10.5px] u-color-text-tertiary">Jul 20, 6:00 PM</span>
                </span>
                <span className="font-semibold text-[12.5px] shrink-0">−$612,400</span>
              </li>
              <li className="flex items-center gap-3 px-1.5 py-2 rounded-lg hover:bg-[var(--surface-sunken)]">
                <span className="grid place-items-center size-8 rounded-lg shrink-0 badge-solid-success">
                  <i className="icon-arrow-down-left text-[13px]" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[12.5px] font-semibold truncate">Solace Media (partial)</span>
                  <span className="block text-[10.5px] u-color-text-tertiary">Jul 20, 2:37 PM</span>
                </span>
                <span className="font-semibold text-[12.5px] shrink-0 u-color-color-success-600">+$9,200</span>
              </li>
              <li className="flex items-center gap-3 px-1.5 py-2 rounded-lg hover:bg-[var(--surface-sunken)]">
                <span className="grid place-items-center size-8 rounded-lg shrink-0 badge-solid-danger">
                  <i className="icon-arrow-up-right text-[13px]" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[12.5px] font-semibold truncate">Nimbus Cloud Invoice</span>
                  <span className="block text-[10.5px] u-color-text-tertiary">Jul 19, 11:02 AM</span>
                </span>
                <span className="font-semibold text-[12.5px] shrink-0">−$38,940</span>
              </li>
            </ul>
          </div>
          {/* Expense Categories tag grid */}
          <div className="surface-card is-interactive col-span-12 lg:col-span-4 p-5 lg:p-6 animate-rise-in">
            <h2 className="font-display font-bold text-[15px] mb-1">Expense Categories</h2>
            <p className="text-[11.5px] mb-3 u-color-text-tertiary">Tagged spend, current quarter</p>
            <div className="flex flex-wrap gap-2">
              <span className="badge-soft badge-primary">Payroll · $5.52M</span>
              <span className="badge-soft badge-info">SaaS · $954K</span>
              <span className="badge-soft badge-accent">Travel · $312K</span>
              <span className="badge-soft badge-success">Facilities · $486K</span>
              <span className="badge-soft badge-warning">Legal · $198K</span>
              <span className="badge-soft badge-danger">Consulting · $274K</span>
              <span className="badge-soft badge-neutral">Insurance · $121K</span>
              <span className="badge-soft badge-info">Marketing · $612K</span>
              <span className="badge-soft badge-neutral">Office Supplies · $64K</span>
              <span className="badge-soft badge-accent">R&amp;D Equipment · $340K</span>
            </div>
          </div>
        </div>
        {/* ============ Bottom Section: Scenario Modeling + Vendor Exposure ============ */}
        <div className="bento-grid">
          {/* Scenario Modeling */}
          <div className="surface-card is-interactive col-span-12 lg:col-span-6 p-5 lg:p-6 animate-rise-in">
            <div className="flex items-center justify-between mb-1">
              <h2 className="font-display font-bold text-[15px]">Scenario Modeling</h2>
              <span className="badge-soft badge-info">12-mo runway stress test</span>
            </div>
            <p className="text-[11.5px] mb-4 u-color-text-tertiary">
              Projected cash runway under downside / base / upside assumptions
            </p>
            <div className="flex items-end gap-1.5 h-24">
              <div className="flex-1 rounded-t-md h-[38%] bg-[var(--color-danger-400)]" />
              <div className="flex-1 rounded-t-md h-[44%] bg-[var(--color-danger-400)]" />
              <div className="flex-1 rounded-t-md h-[52%] bg-[var(--color-warning-400)]" />
              <div className="flex-1 rounded-t-md u-height-58_background-color-warning-400" />
              <div className="flex-1 rounded-t-md u-height-66_background-color-primary-400" />
              <div className="flex-1 rounded-t-md h-[71%] bg-[var(--color-primary-500)]" />
              <div className="flex-1 rounded-t-md u-height-78_background-color-primary-500" />
              <div className="flex-1 rounded-t-md h-[84%] bg-[var(--color-primary-600)]" />
              <div className="flex-1 rounded-t-md u-height-90_background-color-success-500" />
              <div className="flex-1 rounded-t-md h-[96%] bg-[var(--color-success-500)]" />
              <div className="flex-1 rounded-t-md h-[100%] bg-[linear-gradient(180deg,_var(--color-success-400),_var(--color-success-600))]" />
            </div>
            <div className="flex items-center justify-between text-[10.5px] mt-2 u-color-text-tertiary">
              <span>Now</span>
              <span>+6 mo</span>
              <span>+12 mo</span>
            </div>
            <div className="grid grid-cols-3 gap-3 mt-4">
              <div className="rounded-lg p-2.5 u-background-color-mix-in-oklab-color-danger-500-8-transparent">
                <p className="text-[10.5px] u-color-text-tertiary">Downside</p>
                <p className="font-display font-bold text-[15px] mt-0.5">8.1 mo</p>
                <p className="text-[10px] u-color-color-danger-600">Demand -18%</p>
              </div>
              <div className="rounded-lg p-2.5 u-background-surface-sunken">
                <p className="text-[10.5px] u-color-text-tertiary">Base Case</p>
                <p className="font-display font-bold text-[15px] mt-0.5">14.2 mo</p>
                <p className="text-[10px] u-color-text-tertiary">Current pace</p>
              </div>
              <div className="rounded-lg p-2.5 u-background-color-mix-in-oklab-color-success-500-8-transparen">
                <p className="text-[10.5px] u-color-text-tertiary">Upside</p>
                <p className="font-display font-bold text-[15px] mt-0.5">19.6 mo</p>
                <p className="text-[10px] u-color-color-success-600">Demand +15%</p>
              </div>
            </div>
            <div className="flex items-center justify-between mt-4 pt-3 border-t u-border-color-border-subtle">
              <span className="text-[12px] u-color-text-tertiary">Model confidence</span>
              <span className="font-semibold text-[12.5px] u-color-color-success-600">High · 87%</span>
            </div>
          </div>
          {/* Vendor Payment Terms */}
          <div className="surface-card is-interactive col-span-12 lg:col-span-6 p-5 lg:p-6 animate-rise-in">
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-display font-bold text-[15px]">Top Vendor Exposure</h2>
              <Link to="#" className="text-[11.5px] font-semibold u-color-color-primary-600">
                Manage vendors
              </Link>
            </div>
            <div className="overflow-x-auto scroll-thin -mx-1">
              <table className="data-table w-full min-w-[520px]">
                <thead>
                  <tr>
                    <th scope="col">فروشنده</th>
                    <th scope="col">Terms</th>
                    <th scope="col">Open Balance</th>
                    <th scope="col">وضعیت</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="font-medium">Meridian Logistics</td>
                    <td className="u-color-text-tertiary">Net 30</td>
                    <td className="font-semibold">$84,200</td>
                    <td>
                      <span className="badge-soft badge-warning">Awaiting Approval</span>
                    </td>
                  </tr>
                  <tr>
                    <td className="font-medium">Nimbus Cloud</td>
                    <td className="u-color-text-tertiary">Net 15</td>
                    <td className="font-semibold">$38,940</td>
                    <td>
                      <span className="badge-soft badge-info">زمان‌بندی‌شده</span>
                    </td>
                  </tr>
                  <tr>
                    <td className="font-medium">Beacon Office Leasing</td>
                    <td className="u-color-text-tertiary">Net 10</td>
                    <td className="font-semibold">$48,000</td>
                    <td>
                      <span className="badge-soft badge-danger">Due Tomorrow</span>
                    </td>
                  </tr>
                  <tr>
                    <td className="font-medium">Pinnacle Legal Group</td>
                    <td className="u-color-text-tertiary">Net 30</td>
                    <td className="font-semibold">$9,450</td>
                    <td>
                      <span className="badge-soft badge-success">طبق برنامه</span>
                    </td>
                  </tr>
                  <tr>
                    <td className="font-medium">Summit Retail Group</td>
                    <td className="u-color-text-tertiary">Net 15</td>
                    <td className="font-semibold">$14,780</td>
                    <td>
                      <span className="badge-soft badge-warning">Due in 3 days</span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
        {/* ============ Section: Approvals Queue ============ */}
        <div className="bento-grid">
          {/* Approvals queue */}
          <div className="surface-card is-interactive col-span-12 p-5 lg:p-6 animate-rise-in">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="font-display font-bold text-[15px]">Approvals Queue</h2>
                <p className="text-[11.5px] mt-0.5 u-color-text-tertiary">$401,170 total awaiting sign-off</p>
              </div>
              <span className="badge-soft badge-warning">7 pending</span>
            </div>
            <div className="overflow-x-auto -mx-1.5">
              <table className="w-full text-[12.5px] border-collapse">
                <thead>
                  <tr className="text-[10.5px] uppercase tracking-wide u-color-text-tertiary">
                    <th className="text-left font-semibold px-1.5 pb-2" scope="col">
                      نوع
                    </th>
                    <th className="text-left font-semibold px-1.5 pb-2" scope="col">
                      توضیحات
                    </th>
                    <th className="text-left font-semibold px-1.5 pb-2" scope="col">
                      Requested By
                    </th>
                    <th className="text-right font-semibold px-1.5 pb-2" scope="col">
                      مبلغ
                    </th>
                    <th className="text-right font-semibold px-1.5 pb-2" scope="col">
                      عملیات
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {approvalRequests.map((request) => (
                    <tr
                      key={request.id}
                      className="border-t u-border-color-border-subtle cursor-pointer"
                      tabIndex={0}
                      aria-label={`View request: ${request.description}`}
                      onClick={() => setSelectedRequest(request)}
                      onKeyDown={(event) => {
                        if (event.target !== event.currentTarget) return;
                        if (event.key === "Enter" || event.key === " ") {
                          event.preventDefault();
                          setSelectedRequest(request);
                        }
                      }}
                    >
                      <td className="px-1.5 py-2.5">
                        <span className={`badge-soft !text-[9.5px] ${request.typeClass}`}>{request.type}</span>
                      </td>
                      <td className="px-1.5 py-2.5 font-semibold">{request.description}</td>
                      <td className="px-1.5 py-2.5">
                        <span className="flex items-center gap-1.5 u-color-text-tertiary">
                          <ImageWithBasePath
                            src={request.avatar}
                            alt={request.requestedBy}
                            className="size-5 rounded-full shrink-0 object-cover"
                          />
                          {request.requestedBy}
                        </span>
                      </td>
                      <td className="px-1.5 py-2.5 text-right font-display font-bold">
                        {wholeRial.format(request.amount)}
                      </td>
                      <td className="px-1.5 py-2.5">
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            type="button"
                            className="grid place-items-center size-6 rounded-md u-background-color-mix-in-oklab-color-success-500-14-transpare hover:bg-[var(--color-success-500)] hover:text-white"
                            aria-label={`Approve request: ${request.description}`}
                            onClick={(event) => {
                              event.stopPropagation();
                              decide(true);
                            }}
                          >
                            <i className="icon-check text-[11px]" />
                          </button>
                          <button
                            type="button"
                            className="grid place-items-center size-6 rounded-md u-background-color-mix-in-oklab-color-danger-500-14-transparen hover:bg-[var(--color-danger-500)] hover:text-white"
                            aria-label={`Reject request: ${request.description}`}
                            onClick={(event) => {
                              event.stopPropagation();
                              decide(false);
                            }}
                          >
                            <i className="icon-x text-[11px]" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <Link to={all_routes.workflowApprovals} className="btn btn-outline !text-[12px] w-full justify-center mt-4">
              View All 7 Requests
            </Link>
          </div>
        </div>
      </main>
      <FinanceDashboardModal
        request={selectedRequest}
        onRequestClose={() => setSelectedRequest(null)}
        onDecision={decide}
        notice={notice}
        onNoticeClose={() => setNotice(null)}
      />
    </>
  );
};

export default FinanceDashboard;


