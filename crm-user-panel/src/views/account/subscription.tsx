import { useState } from "react";
import { Link } from "react-router-dom";
import { all_routes } from "../../routes/all_routes";

const ACTIVE_STYLE = { color: "#fff", background: "var(--color-primary-600)" };
const IDLE_STYLE = { color: "var(--text-tertiary)", background: "transparent" };

const Subscription = () => {
  const [cycle, setCycle] = useState<"monthly" | "annual">("annual");

  return (
    <>
      <main className="p-4 lg:p-6 space-y-6 max-w-full mx-auto w-full">
        {/* ============ Page Title ============ */}
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="font-display font-bold text-[21px]">
              Subscription & Billing
            </h1>
            <p className="text-[12.5px] mt-1 u-color-text-tertiary">
              Manage your plan, payment method and invoice history
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Link
              to={all_routes.invoicesList}
              className="btn btn-outline !text-[12.5px]"
            >
              <i className="icon-receipt text-[13px]" />
              View Invoices
            </Link>
          </div>
        </div>
        {/* ============ Current Plan ============ */}
        <div className="surface-card !p-0 overflow-hidden">
          <div className="flex flex-wrap items-start justify-between gap-5 p-5 lg:p-6 border-b border-[var(--border-subtle)]">
            <div className="flex items-start gap-4 min-w-0">
              <span className="grid place-items-center size-12 rounded-2xl shrink-0 bg-[color-mix(in_oklab,var(--color-primary-500)_14%,transparent)] text-[var(--color-primary-600)]">
                <i className="icon-crown text-[20px]" />
              </span>
              <div className="min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <h2 className="font-display font-extrabold text-[22px] leading-tight">
                    سازمانی
                  </h2>
                  <span className="badge-soft badge-primary !text-[10px]">
                    <i className="icon-check text-[9px]" />
                    Current Plan
                  </span>
                </div>
                <p className="text-[12.5px] mt-1 u-color-text-tertiary">
                  {"Billed annually · Next renewal on "}
                  <strong className="u-color-text-secondary">
                    15 Sep 2026
                  </strong>
                  {" · $4,788/yr"}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                className="text-[11.5px] font-semibold u-color-text-tertiary hover:!u-color-color-danger-600"
              >
                Cancel subscription
              </button>{" "}
              <button type="button" className="btn btn-primary !text-[12.5px]">
                Manage Plan
              </button>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[var(--border-subtle)]">
            <div className="p-5 lg:p-6">
              <div className="flex items-center gap-2">
                <span className="icon-chip is-primary size-7 shrink-0">
                  <i className="icon-users text-[13px]" />
                </span>
                <p className="text-[11px] font-semibold uppercase tracking-wide u-color-text-tertiary">
                  Team Seats
                </p>
              </div>
              <p className="font-display font-bold text-[19px] mt-2.5">
                {"42 "}
                <span className="text-[13px] font-normal u-color-text-tertiary">
                  / 50
                </span>
              </p>
              <div className="h-1.5 rounded-full overflow-hidden mt-2 u-background-surface-sunken">
                <div className="h-full rounded-full u-width-84_background-color-primary-500" />
              </div>
            </div>
            <div className="p-5 lg:p-6">
              <div className="flex items-center gap-2">
                <span className="icon-chip is-info size-7 shrink-0">
                  <i className="icon-database text-[13px]" />
                </span>
                <p className="text-[11px] font-semibold uppercase tracking-wide u-color-text-tertiary">
                  Storage Used
                </p>
              </div>
              <p className="font-display font-bold text-[19px] mt-2.5">
                {"68.4 "}
                <span className="text-[13px] font-normal u-color-text-tertiary">
                  / 100 GB
                </span>
              </p>
              <div className="h-1.5 rounded-full overflow-hidden mt-2 u-background-surface-sunken">
                <div className="h-full rounded-full w-[68%] bg-[var(--color-info-500)]" />
              </div>
            </div>
            <div className="p-5 lg:p-6">
              <div className="flex items-center gap-2">
                <span className="icon-chip is-warning size-7 shrink-0">
                  <i className="icon-zap text-[13px]" />
                </span>
                <p className="text-[11px] font-semibold uppercase tracking-wide u-color-text-tertiary">
                  API Calls
                </p>
              </div>
              <p className="font-display font-bold text-[19px] mt-2.5">
                {"1.2M "}
                <span className="text-[13px] font-normal u-color-text-tertiary">
                  / 5M
                </span>
              </p>
              <div className="h-1.5 rounded-full overflow-hidden mt-2 u-background-surface-sunken">
                <div className="h-full rounded-full w-[24%] bg-[var(--color-warning-500)]" />
              </div>
            </div>
          </div>
        </div>
        {/* ============ Plan Comparison ============ */}
        <div>
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div>
              <h2 className="font-display font-bold text-[16px]">
                Available Plans
              </h2>
              <p className="text-[12px] mt-0.5 u-color-text-tertiary">
                Choose the plan that scales with your team
              </p>
            </div>
            {/* Billing cycle toggle */}
            <div className="inline-flex items-center gap-1 p-1 rounded-full bg-[var(--surface-sunken)] border border-[var(--border-subtle)]">
              <button
                type="button"
                className={`billing-cycle-btn${cycle === "monthly" ? " is-active" : ""} px-3.5 py-1.5 rounded-full text-[12px] font-semibold transition-colors text-[var(--text-tertiary)]`}
                style={cycle === "monthly" ? ACTIVE_STYLE : IDLE_STYLE}
                onClick={() => setCycle("monthly")}
              >
                ماهانه
              </button>{" "}
              <button
                type="button"
                className={`billing-cycle-btn${cycle === "annual" ? " is-active" : ""} px-3.5 py-1.5 rounded-full text-[12px] font-semibold transition-colors text-[var(--text-tertiary)]`}
                style={cycle === "annual" ? ACTIVE_STYLE : IDLE_STYLE}
                onClick={() => setCycle("annual")}
              >
                Annual
              </button>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Starter */}
            <div className="surface-card p-5 flex flex-col">
              <span className="grid place-items-center size-10 rounded-xl shrink-0 bg-[color-mix(in_oklab,var(--text-tertiary)_14%,transparent)] text-[var(--text-secondary)]">
                <i className="icon-rocket text-[18px]" />
              </span>
              <p className="font-display font-bold text-[15px] mt-3.5">
                Starter
              </p>
              <p className="text-[11.5px] mt-1 u-color-text-tertiary">
                For small teams getting started
              </p>
              <p className="mt-4 flex items-end gap-1">
                <span className="plan-price font-display font-extrabold text-[30px] leading-none">
                  {cycle === "annual" ? "$23" : "$29"}
                </span>
                <span className="plan-cycle-label text-[12px] u-color-text-tertiary mb-0.5">
                  {cycle === "annual" ? "/mo, billed annually" : "/mo"}
                </span>
              </p>
              <div className="my-1 h-px bg-[var(--border-subtle)]" />
              <ul className="space-y-2.5 mt-3 text-[12.5px] flex-1">
                <li className="flex items-center gap-2">
                  <i className="icon-check text-[13px] text-[var(--color-success-600)]" />
                  Up to 10 team seats
                </li>
                <li className="flex items-center gap-2">
                  <i className="icon-check text-[13px] text-[var(--color-success-600)]" />
                  10 GB storage
                </li>
                <li className="flex items-center gap-2">
                  <i className="icon-check text-[13px] text-[var(--color-success-600)]" />
                  Standard analytics
                </li>
                <li className="flex items-center gap-2">
                  <i className="icon-check text-[13px] text-[var(--color-success-600)]" />
                  Community support
                </li>
                <li className="flex items-center gap-2 u-color-text-tertiary">
                  <i className="icon-x text-[13px]" />
                  API access
                </li>
                <li className="flex items-center gap-2 u-color-text-tertiary">
                  <i className="icon-x text-[13px]" />
                  Priority support
                </li>
              </ul>
              <button
                type="button"
                className="btn btn-outline !text-[12.5px] w-full mt-5"
              >
                Downgrade
              </button>
            </div>
            {/* Pro (most popular) */}
            <div className="surface-card p-5 flex flex-col relative border-[1.5px] border-[var(--color-accent-500)]">
              <span className="absolute inset-0 rounded-[inherit] overflow-hidden pointer-events-none">
                <span className="absolute -top-8 -end-8 size-24 rounded-full bg-[color-mix(in_oklab,var(--color-accent-500)_12%,transparent)] blur-[2px]" />
              </span>{" "}
              <span className="absolute -top-2.5 start-4 px-2.5 py-0.5 rounded-full text-[9.5px] font-bold uppercase tracking-wide text-white bg-[linear-gradient(135deg,var(--color-accent-500),var(--color-accent-700))]">
                <i className="icon-flame text-[9px] me-1" />
                Most Popular
              </span>{" "}
              <span className="relative grid place-items-center size-10 rounded-xl shrink-0 bg-[color-mix(in_oklab,var(--color-accent-500)_16%,transparent)] text-[var(--color-accent-600)]">
                <i className="icon-zap text-[18px]" />
              </span>
              <p className="relative font-display font-bold text-[15px] mt-3.5">
                Pro
              </p>
              <p className="relative text-[11.5px] mt-1 u-color-text-tertiary">
                For growing businesses
              </p>
              <p className="relative mt-4 flex items-end gap-1">
                <span className="plan-price font-display font-extrabold text-[30px] leading-none">
                  {cycle === "annual" ? "$79" : "$99"}
                </span>
                <span className="plan-cycle-label text-[12px] u-color-text-tertiary mb-0.5">
                  {cycle === "annual" ? "/mo, billed annually" : "/mo"}
                </span>
              </p>
              <div className="relative my-1 h-px bg-[var(--border-subtle)]" />
              <ul className="relative space-y-2.5 mt-3 text-[12.5px] flex-1">
                <li className="flex items-center gap-2">
                  <i className="icon-check text-[13px] text-[var(--color-success-600)]" />
                  Up to 25 team seats
                </li>
                <li className="flex items-center gap-2">
                  <i className="icon-check text-[13px] text-[var(--color-success-600)]" />
                  50 GB storage
                </li>
                <li className="flex items-center gap-2">
                  <i className="icon-check text-[13px] text-[var(--color-success-600)]" />
                  Advanced analytics
                </li>
                <li className="flex items-center gap-2">
                  <i className="icon-check text-[13px] text-[var(--color-success-600)]" />
                  API access (1M calls/mo)
                </li>
                <li className="flex items-center gap-2">
                  <i className="icon-check text-[13px] text-[var(--color-success-600)]" />
                  Email & chat support
                </li>
                <li className="flex items-center gap-2 u-color-text-tertiary">
                  <i className="icon-x text-[13px]" />
                  24/7 priority support
                </li>
              </ul>
              <button
                type="button"
                className="relative btn !text-[12.5px] w-full mt-5 !border-0 text-white bg-[linear-gradient(135deg,var(--color-accent-500),var(--color-accent-700))]"
              >
                Switch to Pro
              </button>
            </div>
            {/* Enterprise (current) */}
            <div className="surface-card p-5 flex flex-col relative border-[1.5px] border-[var(--color-primary-500)] shadow-[0_10px_24px_-10px_color-mix(in_oklab,var(--color-primary-600)_40%,transparent)]">
              <span className="absolute -top-2.5 start-4 px-2.5 py-0.5 rounded-full text-[9.5px] font-bold uppercase tracking-wide text-white flex items-center gap-1 bg-[var(--color-primary-600)]">
                <i className="icon-check-circle text-[9px]" />
                Current Plan
              </span>{" "}
              <span className="grid place-items-center size-10 rounded-xl shrink-0 bg-[color-mix(in_oklab,var(--color-primary-500)_16%,transparent)] text-[var(--color-primary-600)]">
                <i className="icon-crown text-[18px]" />
              </span>
              <p className="font-display font-bold text-[15px] mt-3.5">
                سازمانی
              </p>
              <p className="text-[11.5px] mt-1 u-color-text-tertiary">
                For scaling organizations
              </p>
              <p className="mt-4 flex items-end gap-1">
                <span className="plan-price font-display font-extrabold text-[30px] leading-none">
                  {cycle === "annual" ? "$319" : "$399"}
                </span>
                <span className="plan-cycle-label text-[12px] u-color-text-tertiary mb-0.5">
                  {cycle === "annual" ? "/mo, billed annually" : "/mo"}
                </span>
              </p>
              <div className="my-1 h-px bg-[var(--border-subtle)]" />
              <ul className="space-y-2.5 mt-3 text-[12.5px] flex-1">
                <li className="flex items-center gap-2">
                  <i className="icon-check text-[13px] text-[var(--color-success-600)]" />
                  Up to 50 team seats
                </li>
                <li className="flex items-center gap-2">
                  <i className="icon-check text-[13px] text-[var(--color-success-600)]" />
                  100 GB storage
                </li>
                <li className="flex items-center gap-2">
                  <i className="icon-check text-[13px] text-[var(--color-success-600)]" />
                  Custom analytics & reports
                </li>
                <li className="flex items-center gap-2">
                  <i className="icon-check text-[13px] text-[var(--color-success-600)]" />
                  API access (5M calls/mo)
                </li>
                <li className="flex items-center gap-2">
                  <i className="icon-check text-[13px] text-[var(--color-success-600)]" />
                  Dedicated account manager
                </li>
                <li className="flex items-center gap-2">
                  <i className="icon-check text-[13px] text-[var(--color-success-600)]" />
                  24/7 priority support
                </li>
              </ul>
              <button
                type="button"
                className="btn btn-primary !text-[12.5px] w-full mt-5"
                disabled
              >
                Active Plan
              </button>
            </div>
          </div>
          {/* Trust row */}
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 mt-6 py-4 rounded-xl bg-[var(--surface-sunken)] border border-[var(--border-subtle)]">
            <span className="flex items-center gap-2 text-[12px] font-medium u-color-text-secondary">
              <i className="icon-shield-check text-[15px] text-[var(--color-success-600)]" />
              Secure payments via Stripe
            </span>{" "}
            <span className="flex items-center gap-2 text-[12px] font-medium u-color-text-secondary">
              <i className="icon-rotate-ccw text-[15px] text-[var(--color-info-600)]" />
              Cancel anytime, no lock-in
            </span>{" "}
            <span className="flex items-center gap-2 text-[12px] font-medium u-color-text-secondary">
              <i className="icon-badge-check text-[15px] text-[var(--color-primary-600)]" />
              30-day money-back guarantee
            </span>{" "}
            <span className="flex items-center gap-2 text-[12px] font-medium u-color-text-secondary">
              <i className="icon-headset text-[15px] text-[var(--color-accent-600)]" />
              Talk to sales for custom pricing
            </span>
          </div>
        </div>
      </main>
    </>
  );
};

export default Subscription;
