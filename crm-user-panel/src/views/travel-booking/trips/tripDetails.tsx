import { useState } from "react";
import { Link } from "react-router-dom";
import {
  TripActivityLogModal,
  TripSettingsModal,
} from "./tripDetailsModal";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import { all_routes } from "../../../routes/all_routes";
import ImageWithBasePath from "../../../components/image-with-base-path";

const TripDetails = () => {
  const [activityOpen, setActivityOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);

  return (
    <>
      <Breadcrumb title="Trip Details" />
      <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
        {/* ============ Hero ============ */}
        <div className="surface-card !p-0 overflow-hidden relative animate-rise-in">
          <span className="absolute -top-20 -end-14 size-56 rounded-full pointer-events-none bg-[var(--color-primary-500)] opacity-[.14] blur-[56px]" />
          <span className="absolute -bottom-16 -start-8 size-44 rounded-full pointer-events-none bg-[var(--color-accent-500)] opacity-[.12] blur-[48px]" />
          <div className="relative flex flex-wrap items-start justify-between gap-4 p-5 lg:p-6">
            <div className="flex items-start gap-3.5">
              <Link
                to={all_routes.tripsList}
                className="header-icon-btn shrink-0"
                aria-label="بازگشت"
              >
                <i className="icon-arrow-left text-[16px]" />
              </Link>
              <span className="grid place-items-center size-12 rounded-2xl shrink-0 bg-[linear-gradient(135deg,var(--color-primary-500),var(--color-primary-700))]">
                <i className="icon-landmark text-[20px] leading-none u-color-fff" />
              </span>
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="badge-soft badge-info">
                    <i className="icon-landmark text-[9px]" />
                    Business Trip
                  </span>
                  <span className="badge-soft badge-info">
                    <i className="icon-clock text-[9px]" />
                    پیش‌رو
                  </span>
                  <span className="badge-soft badge-success">
                    <i className="icon-check text-[9px]" />
                    تأییدشده
                  </span>
                </div>
                <h1 className="font-display font-bold text-[19px] leading-tight mt-2">
                  London Business Trip
                </h1>
                <p className="text-[12px] mt-1.5 flex items-center gap-1.5 u-color-text-tertiary">
                  <i className="icon-map-pin text-[12px]" />
                  London, UK<span className="opacity-50">·</span>
                  <i className="icon-calendar text-[12px]" />
                  Jul 22–26, 2026<span className="opacity-50">·</span>Client
                  meetings &amp; conference
                </p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                className="btn btn-outline !text-[12.5px]"
                onClick={() => setActivityOpen(true)}
              >
                <i className="icon-history text-[13px]" />
                فعالیت
              </button>
              <button
                type="button"
                className="btn btn-outline !text-[12.5px]"
                onClick={() => setSettingsOpen(true)}
              >
                <i className="icon-settings-2 text-[13px]" />
                تنظیمات
              </button>
              <button
                type="button"
                className="btn btn-outline !text-[12.5px]"
                data-print-page=""
              >
                <i className="icon-printer text-[13px]" />
                Print Itinerary
              </button>
              <Link
                to={all_routes.tripEdit}
                className="btn btn-primary !text-[12.5px]"
              >
                <i className="icon-edit text-[13px]" />
                ویرایش
              </Link>
            </div>
          </div>
          <div className="relative grid grid-cols-2 lg:grid-cols-5">
            <div className="relative p-4 lg:p-5 border-t u-border-color-border-subtle lg:border-e last:lg:border-e-0 group">
              <span className="absolute inset-x-0 top-0 h-0.5 scale-x-0 group-hover:scale-x-100 transition-transform origin-center u-background-color-primary-600" />
              <span className="grid place-items-center size-8 rounded-lg mb-2 u-background-color-primary-50_color-color-primary-600">
                <i className="icon-wallet text-[14px] leading-none" />
              </span>
              <p className="text-[17px] font-display font-bold leading-none">
                $4,200.00
              </p>
              <p className="text-[11px] mt-1.5 u-color-text-tertiary">بودجه</p>
            </div>
            <div className="relative p-4 lg:p-5 border-t u-border-color-border-subtle lg:border-e last:lg:border-e-0 group">
              <span className="absolute inset-x-0 top-0 h-0.5 scale-x-0 group-hover:scale-x-100 transition-transform origin-center u-background-color-info-600" />
              <span className="grid place-items-center size-8 rounded-lg mb-2 u-background-color-info-50_color-color-info-600">
                <i className="icon-credit-card text-[14px] leading-none" />
              </span>
              <p className="text-[17px] font-display font-bold leading-none">
                $2,846.50
              </p>
              <p className="text-[11px] mt-1.5 u-color-text-tertiary">
                Spent to Date
              </p>
            </div>
            <div className="relative p-4 lg:p-5 border-t u-border-color-border-subtle lg:border-e last:lg:border-e-0 group">
              <span className="absolute inset-x-0 top-0 h-0.5 scale-x-0 group-hover:scale-x-100 transition-transform origin-center u-background-color-success-600" />
              <span className="grid place-items-center size-8 rounded-lg mb-2 u-background-color-success-50_color-color-success-600">
                <i className="icon-piggy-bank text-[14px] leading-none" />
              </span>
              <p className="text-[17px] font-display font-bold leading-none u-color-color-success-600">
                $1,353.50
              </p>
              <p className="text-[11px] mt-1.5 u-color-text-tertiary">
                Remaining
              </p>
            </div>
            <div className="relative p-4 lg:p-5 border-t u-border-color-border-subtle lg:border-e last:lg:border-e-0 group">
              <span className="absolute inset-x-0 top-0 h-0.5 scale-x-0 group-hover:scale-x-100 transition-transform origin-center u-background-color-warning-600" />
              <span className="grid place-items-center size-8 rounded-lg mb-2 u-background-color-warning-50_color-color-warning-600">
                <i className="icon-moon text-[14px] leading-none" />
              </span>
              <p className="text-[17px] font-display font-bold leading-none">
                4 nights
              </p>
              <p className="text-[11px] mt-1.5 u-color-text-tertiary">
                مدت
              </p>
            </div>
            <div className="relative p-4 lg:p-5 border-t u-border-color-border-subtle group col-span-2 lg:col-span-1">
              <span className="absolute inset-x-0 top-0 h-0.5 scale-x-0 group-hover:scale-x-100 transition-transform origin-center u-background-color-primary-600" />
              <span className="grid place-items-center size-8 rounded-lg mb-2 u-background-color-primary-50_color-color-primary-600">
                <i className="icon-users text-[14px] leading-none" />
              </span>
              <p className="text-[17px] font-display font-bold leading-none">
                1
              </p>
              <p className="text-[11px] mt-1.5 u-color-text-tertiary">
                مسافران
              </p>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-start">
          <div className="xl:col-span-8 space-y-4">
            {/* ============ Trip Overview ============ */}
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-4">
                Trip Overview
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div>
                  <p className="text-[11px] u-color-text-tertiary">نوع</p>
                  <p className="text-[14px] font-semibold mt-0.5">کسب‌وکار</p>
                </div>
                <div>
                  <p className="text-[11px] u-color-text-tertiary">بودجه</p>
                  <p className="text-[14px] font-semibold mt-0.5">$4,200</p>
                </div>
                <div>
                  <p className="text-[11px] u-color-text-tertiary">مسافران</p>
                  <p className="text-[14px] font-semibold mt-0.5">1</p>
                </div>
                <div>
                  <p className="text-[11px] u-color-text-tertiary">مدت</p>
                  <p className="text-[14px] font-semibold mt-0.5">4 nights</p>
                </div>
                <div>
                  <p className="text-[11px] u-color-text-tertiary">
                    Cost Center
                  </p>
                  <p className="text-[14px] font-semibold mt-0.5">
                    Sales · EMEA
                  </p>
                </div>
                <div>
                  <p className="text-[11px] u-color-text-tertiary">Purpose</p>
                  <p className="text-[14px] font-semibold mt-0.5">
                    Client Meeting
                  </p>
                </div>
                <div>
                  <p className="text-[11px] u-color-text-tertiary">
                    Booking Ref
                  </p>
                  <p className="text-[14px] font-semibold mt-0.5 font-mono">
                    TR-8842
                  </p>
                </div>
                <div>
                  <p className="text-[11px] u-color-text-tertiary">Approver</p>
                  <p className="text-[14px] font-semibold mt-0.5">David Chen</p>
                </div>
              </div>
            </div>
            {/* ============ Itinerary ============ */}
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-4">
                Itinerary
              </h2>
              <div className="step-rail">
                <div className="flex items-start gap-3 pb-4">
                  <span className="icon-chip is-primary size-8 shrink-0">
                    <i className="icon-plane-takeoff text-[14px]" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[12.5px] font-semibold">
                      Flight DL 1842 · JFK → LHR
                    </p>
                    <p className="text-[11px] mt-0.5 u-color-text-tertiary">
                      Jul 22, 8:10 PM – Jul 23, 8:05 AM · Delta Airlines ·
                      Business Class
                    </p>
                  </div>
                  <span className="badge-soft badge-success shrink-0">
                    تأییدشده
                  </span>
                </div>
                <div className="flex items-start gap-3 pb-4">
                  <span className="icon-chip is-neutral size-8 shrink-0">
                    <i className="icon-car text-[14px]" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[12.5px] font-semibold">
                      Airport Transfer · LHR → The Savoy
                    </p>
                    <p className="text-[11px] mt-0.5 u-color-text-tertiary">
                      Jul 23, 9:00 AM · Blacklane Chauffeur
                    </p>
                  </div>
                  <span className="badge-soft badge-success shrink-0">
                    تأییدشده
                  </span>
                </div>
                <div className="flex items-start gap-3 pb-4">
                  <span className="icon-chip is-info size-8 shrink-0">
                    <i className="icon-bed text-[14px]" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[12.5px] font-semibold">
                      Hotel Stay · The Savoy, London
                    </p>
                    <p className="text-[11px] mt-0.5 u-color-text-tertiary">
                      Jul 23 – Jul 26 · 3 nights · Deluxe King Room
                    </p>
                  </div>
                  <span className="badge-soft badge-success shrink-0">
                    تأییدشده
                  </span>
                </div>
                <div className="flex items-start gap-3 pb-4">
                  <span className="icon-chip is-warning size-8 shrink-0">
                    <i className="icon-briefcase text-[14px]" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[12.5px] font-semibold">
                      Client Meeting · Northwind Ltd HQ
                    </p>
                    <p className="text-[11px] mt-0.5 u-color-text-tertiary">
                      Jul 24, 10:00 AM – 1:00 PM · Canary Wharf office
                    </p>
                  </div>
                  <span className="badge-soft badge-info shrink-0">
                    زمان‌بندی‌شده
                  </span>
                </div>
                <div className="flex items-start gap-3">
                  <span className="icon-chip is-primary size-8 shrink-0">
                    <i className="icon-plane-landing text-[14px]" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[12.5px] font-semibold">
                      Flight DL 1849 · LHR → JFK
                    </p>
                    <p className="text-[11px] mt-0.5 u-color-text-tertiary">
                      Jul 26, 11:20 AM – 2:35 PM · Delta Airlines · Business
                      Class
                    </p>
                  </div>
                  <span className="badge-soft badge-success shrink-0">
                    تأییدشده
                  </span>
                </div>
              </div>
            </div>
            {/* ============ Expense Breakdown ============ */}
            <div className="surface-card !p-0 overflow-hidden">
              <div className="p-5 pb-3">
                <h2 className="font-display font-bold text-[14px]">
                  Expense Breakdown
                </h2>
              </div>
              <div className="divide-y divide-[var(--border-subtle)]">
                <div className="flex items-center gap-3 px-5 py-3.5">
                  <span className="icon-chip is-primary size-10 shrink-0">
                    <i className="icon-plane text-[16px]" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[13px] font-semibold">پروازها</p>
                    <p className="text-[11px] u-color-text-tertiary">
                      Delta Airlines · Round trip business class
                    </p>
                  </div>
                  <p className="text-[13px] font-semibold shrink-0 w-24 text-end">
                    $1,840.00
                  </p>
                </div>
                <div className="flex items-center gap-3 px-5 py-3.5">
                  <span className="icon-chip is-info size-10 shrink-0">
                    <i className="icon-bed text-[16px]" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[13px] font-semibold">Lodging</p>
                    <p className="text-[11px] u-color-text-tertiary">
                      The Savoy · 3 nights · $290/night
                    </p>
                  </div>
                  <p className="text-[13px] font-semibold shrink-0 w-24 text-end">
                    $870.00
                  </p>
                </div>
                <div className="flex items-center gap-3 px-5 py-3.5">
                  <span className="icon-chip is-neutral size-10 shrink-0">
                    <i className="icon-car text-[16px]" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[13px] font-semibold">
                      Ground Transport
                    </p>
                    <p className="text-[11px] u-color-text-tertiary">
                      Airport transfers &amp; local taxis
                    </p>
                  </div>
                  <p className="text-[13px] font-semibold shrink-0 w-24 text-end">
                    $186.50
                  </p>
                </div>
                <div className="flex items-center gap-3 px-5 py-3.5">
                  <span className="icon-chip is-success size-10 shrink-0">
                    <i className="icon-utensils text-[16px]" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[13px] font-semibold">
                      Meals &amp; Per Diem
                    </p>
                    <p className="text-[11px] u-color-text-tertiary">
                      4 days · $37.50/day average
                    </p>
                  </div>
                  <p className="text-[13px] font-semibold shrink-0 w-24 text-end">
                    $150.00
                  </p>
                </div>
              </div>
              <div className="p-5 pt-3 space-y-2 text-[12.5px] u-border-top-1px-solid-border-subtle">
                <div className="flex items-center justify-between">
                  <span className="u-color-text-tertiary">جمع جزء</span>
                  <span className="font-semibold">$3,046.50</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="u-color-text-tertiary">
                    Corporate discount
                  </span>
                  <span className="font-semibold u-color-color-success-600">
                    –$200.00
                  </span>
                </div>
                <div className="flex items-center justify-between pt-2 border-t text-[14px] font-bold u-border-color-border-subtle">
                  <span>Total Spent</span>
                  <span>$2,846.50</span>
                </div>
              </div>
            </div>
            {/* ============ Receipts ============ */}
            <div className="surface-card !p-0 overflow-hidden">
              <div className="p-5 pb-3">
                <h2 className="font-display font-bold text-[14px]">Receipts</h2>
              </div>
              <div className="divide-y divide-[var(--border-subtle)]">
                <div className="flex items-center gap-3 px-5 py-3">
                  <i className="icon-file-text text-[15px] u-color-text-tertiary" />
                  <span className="text-[12.5px] flex-1">
                    Delta_Flight_Receipt.pdf · $1,840.00
                  </span>
                  <span className="badge-soft badge-success !text-[10.5px] shrink-0">
                    Matched
                  </span>
                  <button
                    type="button"
                    className="header-icon-btn !size-7"
                    aria-label="دانلود"
                  >
                    <i className="icon-download text-[12px]" />
                  </button>
                </div>
                <div className="flex items-center gap-3 px-5 py-3">
                  <i className="icon-file-text text-[15px] u-color-text-tertiary" />
                  <span className="text-[12.5px] flex-1">
                    Savoy_Hotel_Invoice.pdf · $870.00
                  </span>
                  <span className="badge-soft badge-success !text-[10.5px] shrink-0">
                    Matched
                  </span>
                  <button
                    type="button"
                    className="header-icon-btn !size-7"
                    aria-label="دانلود"
                  >
                    <i className="icon-download text-[12px]" />
                  </button>
                </div>
                <div className="flex items-center gap-3 px-5 py-3">
                  <i className="icon-file-text text-[15px] u-color-text-tertiary" />
                  <span className="text-[12.5px] flex-1">
                    Blacklane_Transfer_Receipt.pdf · $86.50
                  </span>
                  <span className="badge-soft badge-warning !text-[10.5px] shrink-0">
                    Pending Review
                  </span>
                  <button
                    type="button"
                    className="header-icon-btn !size-7"
                    aria-label="دانلود"
                  >
                    <i className="icon-download text-[12px]" />
                  </button>
                </div>
              </div>
            </div>
            {/* ============ Timeline ============ */}
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-4">
                Timeline
              </h2>
              <div className="timeline-rail">
                <div className="relative ps-4 pb-4">
                  <span className="timeline-dot badge-solid-success" />
                  <p className="text-[12.5px] font-semibold">
                    Budget confirmed by finance
                  </p>
                  <p className="text-[11px] u-color-text-tertiary">
                    Jul 10, 2026
                  </p>
                </div>
                <div className="relative ps-4 pb-4">
                  <span className="timeline-dot badge-solid-success" />
                  <p className="text-[12.5px] font-semibold">
                    Trip approved by David Chen
                  </p>
                  <p className="text-[11px] u-color-text-tertiary">
                    Jul 9, 2026
                  </p>
                </div>
                <div className="relative ps-4 pb-4">
                  <span className="timeline-dot badge-solid-success" />
                  <p className="text-[12.5px] font-semibold">
                    Flight DL 1842 booked
                  </p>
                  <p className="text-[11px] u-color-text-tertiary">
                    Jul 15, 2026
                  </p>
                </div>
                <div className="relative ps-4">
                  <span className="timeline-dot badge-solid-primary" />
                  <p className="text-[12.5px] font-semibold">Trip created</p>
                  <p className="text-[11px] u-color-text-tertiary">
                    Jul 8, 2026
                  </p>
                </div>
              </div>
            </div>
            {/* ============ Notes ============ */}
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-3">یادداشت‌ها</h2>
              <div className="space-y-3 mb-3">
                <div className="flex items-start gap-2.5">
                  <ImageWithBasePath
                    src="assets/img/avatar/avatar-04.jpg"
                    className="size-7 rounded-full object-cover shrink-0 mt-0.5"
                    alt="Renee Foster profile photo"
                  />
                  <div className="min-w-0 flex-1 p-2.5 rounded-lg u-background-surface-sunken">
                    <p className="text-[12px]">
                      <span className="font-semibold">Renee Foster</span>{" "}
                      <span className="u-color-text-tertiary">· Jul 18</span>
                    </p>
                    <p className="text-[12.5px] mt-0.5">
                      Client meeting scheduled for Jul 24 at 10 AM at the London
                      office.
                    </p>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  placeholder="Add a note…"
                  className="flex-1 py-2 px-2.5 rounded-lg text-[12.5px] outline-none u-background-surface-sunken_border-1px-solid-border-subtle"
                />
                <button type="button" className="btn btn-primary !text-[12px]">
                  افزودن
                </button>
              </div>
            </div>
          </div>
          <div className="xl:col-span-4 space-y-4">
            {/* ============ Travelers ============ */}
            <div className="surface-card p-5">
              <div className="flex items-center justify-between mb-3">
                <h2 className="font-display font-bold text-[13px]">
                  مسافران
                </h2>
                <Link
                  to={all_routes.customerProfile}
                  className="text-[11px] font-semibold u-color-color-primary-600"
                >
                  View Profile
                </Link>
              </div>
              <div className="flex items-center gap-2.5">
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-04.jpg"
                  className="size-10 rounded-full object-cover"
                  alt="Renee Foster profile photo"
                />
                <span className="min-w-0">
                  <span className="block text-[13px] font-semibold truncate">
                    Renee Foster
                  </span>
                  <span className="block text-[11.5px] truncate u-color-text-tertiary">
                    renee@northwind.com
                  </span>
                </span>
              </div>
              <div className="mt-3 pt-3 space-y-1.5 text-[12px] u-border-top-1px-solid-border-subtle">
                <p className="flex items-center gap-2 u-color-text-tertiary">
                  <i className="icon-briefcase text-[12px]" />
                  Senior Account Executive
                </p>
                <p className="flex items-center gap-2 u-color-text-tertiary">
                  <i className="icon-plane text-[12px]" />6 business trips this
                  year
                </p>
                <p className="flex items-center gap-2 u-color-text-tertiary">
                  <i className="icon-award text-[12px]" />
                  Frequent flyer · Delta Gold
                </p>
              </div>
              <div className="flex items-center gap-2 mt-3">
                <Link
                  to={all_routes.email}
                  className="btn btn-outline !text-[11.5px] flex-1"
                >
                  <i className="icon-mail text-[12px]" />
                  ایمیل
                </Link>
                <Link
                  to={all_routes.voiceCall}
                  className="btn btn-outline !text-[11.5px] flex-1"
                >
                  <i className="icon-phone text-[12px]" />
                  Call
                </Link>
              </div>
            </div>
            {/* ============ Approvals ============ */}
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[13px] mb-3">
                Approvals
              </h2>
              <div className="space-y-2.5">
                <div className="flex items-center gap-2.5">
                  <ImageWithBasePath
                    src="assets/img/avatar/avatar-09.jpg"
                    className="size-8 rounded-full object-cover shrink-0"
                    alt="David Chen profile photo"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="text-[12.5px] font-semibold truncate">
                      David Chen
                    </p>
                    <p className="text-[11px] u-color-text-tertiary">
                      Manager · Jul 9, 2026
                    </p>
                  </div>
                  <span className="badge-soft badge-success shrink-0">
                    تأییدشده
                  </span>
                </div>
                <div className="flex items-center gap-2.5">
                  <ImageWithBasePath
                    src="assets/img/avatar/avatar-11.jpg"
                    className="size-8 rounded-full object-cover shrink-0"
                    alt="Finance team representative profile photo"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="text-[12.5px] font-semibold truncate">
                      Finance Team
                    </p>
                    <p className="text-[11px] u-color-text-tertiary">
                      Budget review · Jul 10, 2026
                    </p>
                  </div>
                  <span className="badge-soft badge-success shrink-0">
                    تأییدشده
                  </span>
                </div>
              </div>
            </div>
            {/* ============ Trip Documents ============ */}
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-3.5">
                Trip Documents
              </h2>
              <div className="space-y-2.5">
                <div className="flex items-center gap-2.5">
                  <i className="icon-file-text text-[15px] u-color-text-tertiary" />
                  <span className="text-[12.5px] flex-1">
                    Visa_Approval.pdf
                  </span>
                  <button
                    type="button"
                    className="header-icon-btn !size-7"
                    aria-label="دانلود"
                  >
                    <i className="icon-download text-[12px]" />
                  </button>
                </div>
                <div className="flex items-center gap-2.5">
                  <i className="icon-file-text text-[15px] u-color-text-tertiary" />
                  <span className="text-[12.5px] flex-1">
                    Flight_Itinerary.pdf
                  </span>
                  <button
                    type="button"
                    className="header-icon-btn !size-7"
                    aria-label="دانلود"
                  >
                    <i className="icon-download text-[12px]" />
                  </button>
                </div>
                <div className="flex items-center gap-2.5">
                  <i className="icon-file-text text-[15px] u-color-text-tertiary" />
                  <span className="text-[12.5px] flex-1">
                    Hotel_Booking_Confirmation.pdf
                  </span>
                  <button
                    type="button"
                    className="header-icon-btn !size-7"
                    aria-label="دانلود"
                  >
                    <i className="icon-download text-[12px]" />
                  </button>
                </div>
              </div>
            </div>
            {/* ============ Weather ============ */}
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[13px] mb-3">
                Destination Weather
              </h2>
              <div className="flex items-center gap-2.5">
                <span className="icon-chip is-info size-9">
                  <i className="icon-cloud-sun text-[15px]" />
                </span>
                <span className="min-w-0">
                  <span className="block text-[12.5px] font-semibold">
                    London, UK · 19°C avg
                  </span>
                  <span className="block text-[11px] u-color-text-tertiary">
                    Partly cloudy, light rain expected Jul 24
                  </span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </main>
      <TripActivityLogModal
        open={activityOpen}
        onClose={() => setActivityOpen(false)}
      />
      <TripSettingsModal
        open={settingsOpen}
        onClose={() => setSettingsOpen(false)}
      />
    </>
  );
};

export default TripDetails;
