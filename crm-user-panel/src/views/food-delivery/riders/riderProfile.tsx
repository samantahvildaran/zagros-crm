import { useState } from "react";
import { Link } from "react-router-dom";
import ImageWithBasePath from "../../../components/image-with-base-path";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import { all_routes } from "../../../routes/all_routes";
import {
  DocumentsModal,
  EarningsModal,
  RatingsModal,
  WalletModal,
} from "./riderProfileModal";
import RiderWeeklyEarningsChart from "./riderWeeklyEarningsChart";

const RiderProfile = () => {
  const [walletOpen, setWalletOpen] = useState(false);
  const [documentsOpen, setDocumentsOpen] = useState(false);
  const [earningsOpen, setEarningsOpen] = useState(false);
  const [ratingsOpen, setRatingsOpen] = useState(false);

  return (
    <>
      <Breadcrumb title="پیک‌ها" />
      <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
        {/* ============ Hero ============ */}
        <div className="surface-card !p-0 overflow-hidden">
          <div className="p-5 lg:p-6 relative overflow-hidden rider-profile-hero-gradient">
            <div className="absolute -top-24 -end-10 size-72 rounded-full u-background-rgb-255-255-255-0-08" />
            <div className="absolute -bottom-16 start-1/3 size-48 rounded-full u-background-rgb-255-255-255-0-06" />
            <div className="relative flex flex-wrap items-start justify-between gap-4">
              <div className="flex items-center gap-4">
                <span className="relative shrink-0">
                  <span className="absolute -inset-1 rounded-2xl u-background-linear-gradient-135deg-color-warning-300-color-pr opacity-70 blur-[2px]" />
                  <ImageWithBasePath
                    src="assets/img/avatar/avatar-22.jpg"
                    className="relative size-[68px] rounded-xl object-cover ring-2 ring-white/40"
                    alt="Carlos Mendez, rider profile photo"
                  />
                  <span className="absolute -bottom-1.5 -end-1.5 grid place-items-center size-6 rounded-full ring-2 ring-[var(--color-primary-700)] u-background-color-success-500">
                    <i className="icon-check text-[11px] text-white" />
                  </span>
                </span>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h1 className="font-display font-bold text-[21px] u-color-fff">
                      Carlos Mendez
                    </h1>
                    <span className="badge-soft badge-success !bg-white/15 !text-white">
                      <span className="size-1.5 rounded-full animate-pulse u-background-color-success-400" />
                      Online
                    </span>
                    <span className="badge-soft badge-neutral !bg-white/12 !text-white !text-[10.5px]">
                      <i className="icon-bike text-[10px]" />
                      En Route · #8821
                    </span>
                    <span className="badge-soft !bg-white/12 !text-white !text-[10.5px]">
                      <i className="icon-flame text-[10px] u-color-color-warning-300" />
                      7-day streak
                    </span>
                  </div>
                  <p className="text-[12.5px] mt-1.5 u-color-rgb-255-255-255-0-7 flex items-center gap-1.5 flex-wrap">
                    Rider since Mar 2024 ·{" "}
                    <span className="flex items-center gap-1">
                      <i className="icon-star text-[11px] text-[var(--color-warning-300)]" />
                      4.9 (842)
                    </span>{" "}
                    · Downtown Metro Zone
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <Link
                  to={all_routes.voiceCall}
                  className="grid place-items-center size-9 rounded-lg u-background-rgb-255-255-255-0-14 hover:u-background-rgb-255-255-255-0-2"
                  aria-label="تماس"
                >
                  <i className="icon-phone text-[14px] u-color-fff" />
                </Link>
                <Link
                  to={all_routes.chat}
                  className="grid place-items-center size-9 rounded-lg u-background-rgb-255-255-255-0-14 hover:u-background-rgb-255-255-255-0-2"
                  aria-label="پیام"
                >
                  <i className="icon-message-circle text-[14px] u-color-fff" />
                </Link>
                <button
                  type="button"
                  className="btn btn-glass !text-[12.5px]"
                  onClick={() => setEarningsOpen(true)}
                >
                  <i className="icon-banknote text-[13px]" />
                  Earnings
                </button>
                <button
                  type="button"
                  className="btn !text-[12.5px] u-background-fff_color-color-primary-700"
                  onClick={() => setRatingsOpen(true)}
                >
                  <i className="icon-star text-[13px]" />
                  Ratings
                </button>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-y lg:divide-y-0 divide-[var(--border-subtle)]">
            <div className="p-4 lg:p-5 group hover:bg-[var(--surface-sunken)] transition-colors">
              <div className="flex items-center gap-2">
                <span className="icon-chip is-primary size-8 shrink-0">
                  <i className="icon-truck text-[14px]" />
                </span>
                <p className="text-[11px] u-color-text-tertiary">
                  Deliveries Today
                </p>
              </div>
              <p className="text-[20px] font-display font-bold mt-2">
                14{" "}
                <span className="badge-soft badge-success !text-[10px] align-middle">
                  <i className="icon-trending-up text-[9px]" />
                  +3
                </span>
              </p>
            </div>
            <div className="p-4 lg:p-5 group hover:bg-[var(--surface-sunken)] transition-colors">
              <div className="flex items-center gap-2">
                <span className="icon-chip is-success size-8 shrink-0">
                  <i className="icon-timer text-[14px]" />
                </span>
                <p className="text-[11px] u-color-text-tertiary">
                  On-time Rate
                </p>
              </div>
              <p className="text-[20px] font-display font-bold mt-2 u-color-color-success-600">
                96%{" "}
                <span className="badge-soft badge-success !text-[10px] align-middle">
                  <i className="icon-trending-up text-[9px]" />
                  +2%
                </span>
              </p>
            </div>
            <div className="p-4 lg:p-5 group hover:bg-[var(--surface-sunken)] transition-colors">
              <div className="flex items-center gap-2">
                <span className="icon-chip is-info size-8 shrink-0">
                  <i className="icon-route text-[14px]" />
                </span>
                <p className="text-[11px] u-color-text-tertiary">
                  Distance Today
                </p>
              </div>
              <p className="text-[20px] font-display font-bold mt-2">
                42 mi{" "}
                <span className="text-[11px] font-normal u-color-text-tertiary">
                  +6mi
                </span>
              </p>
            </div>
            <div className="p-4 lg:p-5 group hover:bg-[var(--surface-sunken)] transition-colors">
              <div className="flex items-center gap-2">
                <span className="icon-chip is-warning size-8 shrink-0">
                  <i className="icon-bike text-[14px]" />
                </span>
                <p className="text-[11px] u-color-text-tertiary">خودرو</p>
              </div>
              <p className="text-[20px] font-display font-bold mt-2">
                Scooter{" "}
                <span className="badge-soft badge-info !text-[10px] align-middle">
                  فعال
                </span>
              </p>
            </div>
          </div>
        </div>
        {/* ============ Quick Links & Badges ============ */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <button
            type="button"
            className="surface-card p-4 text-start block hover:shadow-md transition-shadow"
            onClick={() => setWalletOpen(true)}
          >
            <span className="icon-chip is-primary size-9">
              <i className="icon-wallet text-[16px]" />
            </span>
            <span className="block text-[13px] font-semibold mt-3">Wallet</span>
            <span className="block text-[11.5px] mt-1 u-color-text-tertiary">
              $284.60 balance
            </span>
          </button>
          <button
            type="button"
            className="surface-card p-4 text-start block hover:shadow-md transition-shadow"
            onClick={() => setDocumentsOpen(true)}
          >
            <span className="icon-chip is-info size-9">
              <i className="icon-folder text-[16px]" />
            </span>
            <span className="block text-[13px] font-semibold mt-3">
              اسناد
            </span>
            <span className="block text-[11.5px] mt-1 u-color-text-tertiary">
              License &amp; insurance on file
            </span>
          </button>
          <div className="surface-card p-4">
            <span className="icon-chip is-warning size-9">
              <i className="icon-award text-[16px]" />
            </span>
            <p className="text-[13px] font-semibold mt-3">Top Rated</p>
            <p className="text-[11.5px] mt-1 u-color-text-tertiary">
              Top 5% this month
            </p>
          </div>
          <div className="surface-card p-4">
            <span className="icon-chip is-success size-9">
              <i className="icon-package-check text-[16px]" />
            </span>
            <p className="text-[13px] font-semibold mt-3">1,240 Deliveries</p>
            <p className="text-[11.5px] mt-1 u-color-text-tertiary">
              Since Mar 2024
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-start">
          <div className="xl:col-span-8 space-y-4">
            {/* ============ Performance Metrics ============ */}
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-4">
                Performance Metrics
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4">
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-[12px] font-medium flex items-center gap-1.5">
                      <i className="icon-timer text-[12px] u-color-text-tertiary" />
                      On-time Delivery
                    </span>
                    <span className="text-[12px] font-semibold u-color-color-success-600">
                      96%
                    </span>
                  </div>
                  <div className="h-1.5 rounded-full overflow-hidden u-background-color-neutral-200">
                    <div className="h-full rounded-full u-background-color-success-500 w-[96%]" />
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-[12px] font-medium flex items-center gap-1.5">
                      <i className="icon-check-check text-[12px] u-color-text-tertiary" />
                      Acceptance Rate
                    </span>
                    <span className="text-[12px] font-semibold">91%</span>
                  </div>
                  <div className="h-1.5 rounded-full overflow-hidden u-background-color-neutral-200">
                    <div className="h-full rounded-full u-background-color-primary-500 w-[91%]" />
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-[12px] font-medium flex items-center gap-1.5">
                      <i className="icon-x-circle text-[12px] u-color-text-tertiary" />
                      Cancellation Rate
                    </span>
                    <span className="text-[12px] font-semibold u-color-color-warning-600">
                      3.2%
                    </span>
                  </div>
                  <div className="h-1.5 rounded-full overflow-hidden u-background-color-neutral-200">
                    <div className="h-full rounded-full u-background-color-warning-500 w-[3.2%]" />
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-[12px] font-medium flex items-center gap-1.5">
                      <i className="icon-star text-[12px] u-color-text-tertiary" />
                      رضایت مشتری
                    </span>
                    <span className="text-[12px] font-semibold">4.9 / 5</span>
                  </div>
                  <div className="h-1.5 rounded-full overflow-hidden u-background-color-neutral-200">
                    <div className="h-full rounded-full u-background-color-success-500 w-[98%]" />
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-5 pt-4 border-t u-border-color-border-subtle">
                <div className="text-center">
                  <p className="font-display font-bold text-[16px]">6.1</p>
                  <p className="text-[10.5px] u-color-text-tertiary">
                    Avg min/mi
                  </p>
                </div>
                <div className="text-center">
                  <p className="font-display font-bold text-[16px]">18 min</p>
                  <p className="text-[10.5px] u-color-text-tertiary">
                    Avg delivery time
                  </p>
                </div>
                <div className="text-center">
                  <p className="font-display font-bold text-[16px]">2</p>
                  <p className="text-[10.5px] u-color-text-tertiary">
                    Complaints (90d)
                  </p>
                </div>
                <div className="text-center">
                  <p className="font-display font-bold text-[16px]">1,240</p>
                  <p className="text-[10.5px] u-color-text-tertiary">
                    Total deliveries
                  </p>
                </div>
              </div>
            </div>
            {/* ============ Recent Deliveries ============ */}
            <div className="surface-card !p-0 overflow-hidden">
              <div className="p-4 border-b flex items-center justify-between u-border-color-border-subtle">
                <h2 className="font-display font-bold text-[14px]">
                  Recent Deliveries
                </h2>
                <span className="text-[11.5px] u-color-text-tertiary">
                  Today · 14 total
                </span>
              </div>
              <div className="divide-y divide-[var(--border-subtle)]">
                <div className="flex items-center gap-3 p-3.5">
                  <span className="icon-chip is-success size-9 shrink-0">
                    <i className="icon-utensils text-[14px]" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[12.5px] font-semibold truncate">
                      Order #FD-8842 · Green Bowl Kitchen
                    </p>
                    <p className="text-[11px] u-color-text-tertiary">
                      2.4 mi · 12 min · 248 Harborview Ln
                    </p>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <span className="font-semibold text-[12.5px]">$8.40</span>
                    <span className="badge-soft badge-success">تحویل‌شده</span>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3.5">
                  <span className="icon-chip is-success size-9 shrink-0">
                    <i className="icon-utensils text-[14px]" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[12.5px] font-semibold truncate">
                      Order #FD-8839 · Spice Route
                    </p>
                    <p className="text-[11px] u-color-text-tertiary">
                      1.8 mi · 9 min · 12 Maple Ct
                    </p>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <span className="font-semibold text-[12.5px]">$6.90</span>
                    <span className="badge-soft badge-success">تحویل‌شده</span>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3.5">
                  <span className="icon-chip is-success size-9 shrink-0">
                    <i className="icon-utensils text-[14px]" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[12.5px] font-semibold truncate">
                      Order #FD-8831 · Corner Bakery
                    </p>
                    <p className="text-[11px] u-color-text-tertiary">
                      3.1 mi · 15 min · 902 Bridge St
                    </p>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <span className="font-semibold text-[12.5px]">$9.20</span>
                    <span className="badge-soft badge-success">تحویل‌شده</span>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3.5 u-border-inline-start-3px-solid-color-warning-500">
                  <span className="icon-chip is-warning size-9 shrink-0">
                    <i className="icon-utensils text-[14px]" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[12.5px] font-semibold truncate">
                      Order #FD-8825 · Sushi House
                    </p>
                    <p className="text-[11px] u-color-text-tertiary">
                      4.2 mi · 21 min · 55 Elm Ave
                    </p>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <span className="font-semibold text-[12.5px]">$11.60</span>
                    <span className="badge-soft badge-warning">دیرکرد</span>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3.5">
                  <span className="icon-chip is-success size-9 shrink-0">
                    <i className="icon-utensils text-[14px]" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[12.5px] font-semibold truncate">
                      Order #FD-8819 · Corner Bakery
                    </p>
                    <p className="text-[11px] u-color-text-tertiary">
                      2.0 mi · 11 min · 340 Aster Way
                    </p>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <span className="font-semibold text-[12.5px]">$7.10</span>
                    <span className="badge-soft badge-success">تحویل‌شده</span>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3.5">
                  <span className="icon-chip is-danger size-9 shrink-0">
                    <i className="icon-x text-[14px]" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[12.5px] font-semibold truncate">
                      Order #FD-8804 · Green Bowl Kitchen
                    </p>
                    <p className="text-[11px] u-color-text-tertiary">
                      Customer cancelled before pickup
                    </p>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <span className="font-semibold text-[12.5px] u-color-text-tertiary">
                      —
                    </span>
                    <span className="badge-soft badge-danger">لغوشده</span>
                  </div>
                </div>
              </div>
              <div className="p-3.5 border-t text-center u-border-color-border-subtle">
                <Link
                  to={all_routes.bookingHistory}
                  className="text-[12px] font-semibold u-color-color-primary-600"
                >
                  View Full Delivery History
                </Link>
              </div>
            </div>
            {/* ============ Vehicle & Documents ============ */}
            <div className="surface-card p-5">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-display font-bold text-[14px]">
                  Vehicle &amp; Documents
                </h2>
                <button
                  type="button"
                  className="text-[11.5px] font-semibold u-color-color-primary-600"
                  onClick={() => setDocumentsOpen(true)}
                >
                  Manage Documents
                </button>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-lg mb-3 u-background-surface-sunken">
                <span className="icon-chip is-warning size-10 shrink-0">
                  <i className="icon-bike text-[16px]" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-[12.5px] font-semibold">
                    Electric Scooter · Vespa Elettrica
                  </p>
                  <p className="text-[11px] mt-0.5 u-color-text-tertiary">
                    Plate: RC-4471-SC · Registered Feb 2024
                  </p>
                </div>
                <span className="badge-soft badge-success shrink-0">
                  فعال
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                <div className="flex items-center gap-2.5 p-2.5 rounded-lg u-background-surface-sunken">
                  <span className="icon-chip is-success size-8 shrink-0">
                    <i className="icon-id-card text-[13px]" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[11.5px] font-semibold truncate">
                      License
                    </p>
                    <p className="text-[10px] u-color-text-tertiary">
                      تأییدشده
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2.5 p-2.5 rounded-lg u-background-surface-sunken">
                  <span className="icon-chip is-success size-8 shrink-0">
                    <i className="icon-shield-check text-[13px]" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[11.5px] font-semibold truncate">
                      بیمه
                    </p>
                    <p className="text-[10px] u-color-text-tertiary">
                      تأییدشده
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2.5 p-2.5 rounded-lg u-background-surface-sunken">
                  <span className="icon-chip is-warning size-8 shrink-0">
                    <i className="icon-file-text text-[13px]" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[11.5px] font-semibold truncate">
                      Background Check
                    </p>
                    <p className="text-[10px] u-color-text-tertiary">
                      Due in 12 days
                    </p>
                  </div>
                </div>
              </div>
            </div>
            {/* ============ Reviews & Feedback ============ */}
            <div className="surface-card p-5">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-display font-bold text-[14px]">
                  Reviews &amp; Feedback
                </h2>
                <button
                  type="button"
                  className="text-[11.5px] font-semibold u-color-color-primary-600"
                  onClick={() => setRatingsOpen(true)}
                >
                  مشاهده همه
                </button>
              </div>
              <div className="space-y-2.5">
                <div className="p-2.5 rounded-lg u-background-surface-sunken">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-0.5">
                      <i className="icon-star text-[11px] u-color-color-warning-500" />
                      <i className="icon-star text-[11px] u-color-color-warning-500" />
                      <i className="icon-star text-[11px] u-color-color-warning-500" />
                      <i className="icon-star text-[11px] u-color-color-warning-500" />
                      <i className="icon-star text-[11px] u-color-color-warning-500" />
                    </div>
                    <span className="text-[10.5px] u-color-text-tertiary">
                      Jul 20, 2026
                    </span>
                  </div>
                  <p className="text-[12px] mt-1.5">
                    "Super fast delivery, order was still hot!"
                  </p>
                  <p className="text-[10.5px] mt-1 u-color-text-tertiary">
                    Renee Foster
                  </p>
                </div>
                <div className="p-2.5 rounded-lg u-background-surface-sunken">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-0.5">
                      <i className="icon-star text-[11px] u-color-color-warning-500" />
                      <i className="icon-star text-[11px] u-color-color-warning-500" />
                      <i className="icon-star text-[11px] u-color-color-warning-500" />
                      <i className="icon-star text-[11px] u-color-color-warning-500" />
                      <i className="icon-star text-[11px] u-color-text-tertiary" />
                    </div>
                    <span className="text-[10.5px] u-color-text-tertiary">
                      Jul 18, 2026
                    </span>
                  </div>
                  <p className="text-[12px] mt-1.5">
                    "Friendly and quick, kept me updated the whole time."
                  </p>
                  <p className="text-[10.5px] mt-1 u-color-text-tertiary">
                    Marcus Lee
                  </p>
                </div>
              </div>
            </div>
            {/* ============ Internal Notes ============ */}
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-3">
                Internal Notes
              </h2>
              <div className="space-y-3 mb-3">
                <div className="flex items-start gap-2.5">
                  <ImageWithBasePath
                    src="assets/img/avatar/avatar-12.jpg"
                    className="size-7 rounded-full object-cover shrink-0 mt-0.5"
                    alt="Amelia Hart, note author"
                  />
                  <div className="min-w-0 flex-1 p-2.5 rounded-lg u-background-surface-sunken">
                    <p className="text-[12px]">
                      <span className="font-semibold">Amelia Hart</span>{" "}
                      <span className="u-color-text-tertiary">
                        · 2 hours ago
                      </span>
                    </p>
                    <p className="text-[12.5px] mt-0.5">
                      Reminded Carlos to renew background check before it
                      expires Aug 13.
                    </p>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  placeholder="افزودن یادداشت داخلی…"
                  className="flex-1 py-2 px-2.5 rounded-lg text-[12.5px] outline-none u-background-surface-sunken_border-1px-solid-border-subtle"
                />
                <button type="button" className="btn btn-primary !text-[12px]">
                  افزودن
                </button>
              </div>
            </div>
          </div>
          {/* ============ Right Rail ============ */}
          <div className="xl:col-span-4 space-y-4">
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[13px] mb-3">
                Contact Information
              </h2>
              <div className="space-y-1.5 text-[12px]">
                <p className="flex items-center gap-2 u-color-text-tertiary">
                  <i className="icon-phone text-[12px]" />
                  +1 (503) 555-0172
                </p>
                <p className="flex items-center gap-2 u-color-text-tertiary">
                  <i className="icon-mail text-[12px]" />
                  carlos.mendez@rider.dreams.io
                </p>
                <p className="flex items-center gap-2 u-color-text-tertiary">
                  <i className="icon-map-pin text-[12px]" />
                  Downtown Metro Zone
                </p>
                <p className="flex items-center gap-2 u-color-text-tertiary">
                  <i className="icon-calendar text-[12px]" />
                  Rider since Mar 2024
                </p>
              </div>
              <div className="flex items-center gap-2 mt-3">
                <button
                  type="button"
                  className="btn btn-outline !text-[11.5px] flex-1"
                >
                  <i className="icon-phone text-[12px]" />
                  Call
                </button>
                <button
                  type="button"
                  className="btn btn-outline !text-[11.5px] flex-1"
                >
                  <i className="icon-message-circle text-[12px]" />
                  پیام
                </button>
              </div>
            </div>
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[13px] mb-3">
                Availability &amp; Schedule
              </h2>
              <div className="space-y-2">
                <div className="flex items-center justify-between text-[12px]">
                  <span className="u-color-text-tertiary">Mon – Fri</span>
                  <span className="font-semibold">8:00 AM – 4:00 PM</span>
                </div>
                <div className="flex items-center justify-between text-[12px]">
                  <span className="u-color-text-tertiary">Saturday</span>
                  <span className="font-semibold">10:00 AM – 6:00 PM</span>
                </div>
                <div className="flex items-center justify-between text-[12px]">
                  <span className="u-color-text-tertiary">Sunday</span>
                  <span className="u-color-text-tertiary">Off</span>
                </div>
              </div>
              <div className="flex items-center justify-between pt-3 mt-3 border-t u-border-color-border-subtle">
                <span className="text-[11.5px] font-semibold">
                  Next scheduled shift
                </span>
                <span className="text-[11.5px] u-color-text-tertiary">
                  Tomorrow, 8:00 AM
                </span>
              </div>
            </div>
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[13px] mb-3">
                Coverage Zone
              </h2>
              <div className="flex items-center gap-2.5 p-2.5 rounded-lg u-background-surface-sunken">
                <span className="icon-chip is-info size-9 shrink-0">
                  <i className="icon-map-pin text-[15px]" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-[12.5px] font-semibold">
                    Downtown Metro Zone
                  </p>
                  <p className="text-[11px] u-color-text-tertiary">
                    Radius: 6 mi · 4 sub-zones
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap gap-1.5 mt-3">
                <span className="badge-soft badge-neutral">Uptown</span>
                <span className="badge-soft badge-neutral">Harborview</span>
                <span className="badge-soft badge-neutral">
                  Old Mill District
                </span>
                <span className="badge-soft badge-neutral">Riverside</span>
              </div>
            </div>
            <div className="surface-card p-5">
              <div className="flex items-center justify-between mb-3">
                <h2 className="font-display font-bold text-[13px]">
                  Weekly Earnings
                </h2>
                <span className="badge-soft badge-success !text-[10.5px]">
                  <i className="icon-arrow-up-right text-[9px]" />
                  9.4%
                </span>
              </div>
              <p className="text-[19px] font-display font-bold">$412.80</p>
              <div id="riderWeeklyEarningsChart" className="mt-2">
                <RiderWeeklyEarningsChart/>
              </div>
            </div>
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[13px] mb-3">
                Badges &amp; Achievements
              </h2>
              <div className="grid grid-cols-2 gap-2.5">
                <div className="flex flex-col items-center text-center p-2.5 rounded-lg u-background-surface-sunken">
                  <span className="icon-chip is-warning size-9 shrink-0">
                    <i className="icon-award text-[15px]" />
                  </span>
                  <p className="text-[11px] font-semibold mt-1.5">Top 5%</p>
                  <p className="text-[10px] u-color-text-tertiary">
                    This month
                  </p>
                </div>
                <div className="flex flex-col items-center text-center p-2.5 rounded-lg u-background-surface-sunken">
                  <span className="icon-chip is-success size-9 shrink-0">
                    <i className="icon-flame text-[15px]" />
                  </span>
                  <p className="text-[11px] font-semibold mt-1.5">
                    7-day streak
                  </p>
                  <p className="text-[10px] u-color-text-tertiary">فعال</p>
                </div>
                <div className="flex flex-col items-center text-center p-2.5 rounded-lg u-background-surface-sunken">
                  <span className="icon-chip is-info size-9 shrink-0">
                    <i className="icon-package-check text-[15px]" />
                  </span>
                  <p className="text-[11px] font-semibold mt-1.5">1,240</p>
                  <p className="text-[10px] u-color-text-tertiary">
                    Deliveries
                  </p>
                </div>
                <div className="flex flex-col items-center text-center p-2.5 rounded-lg u-background-surface-sunken">
                  <span className="icon-chip is-primary size-9 shrink-0">
                    <i className="icon-shield-check text-[15px]" />
                  </span>
                  <p className="text-[11px] font-semibold mt-1.5">
                    Verified Pro
                  </p>
                  <p className="text-[10px] u-color-text-tertiary">
                    Since 2024
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <WalletModal open={walletOpen} onClose={() => setWalletOpen(false)} />
      <DocumentsModal
        open={documentsOpen}
        onClose={() => setDocumentsOpen(false)}
      />
      <EarningsModal
        open={earningsOpen}
        onClose={() => setEarningsOpen(false)}
      />
      <RatingsModal
        open={ratingsOpen}
        onClose={() => setRatingsOpen(false)}
      />
    </>
  );
};

export default RiderProfile;
