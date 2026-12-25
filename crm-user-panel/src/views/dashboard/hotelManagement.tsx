import { useState } from "react";
import Chart from "react-apexcharts";
import { Link } from "react-router-dom";
import Breadcrumb from "../../components/breadcrumb/breadcrumb";
import ImageWithBasePath from "../../components/image-with-base-path";
import { all_routes } from "../../routes/all_routes";
import {
  hotelScoreOptions,
  hotelScoreSeries,
  revenueBreakdownOptions,
  revenueBreakdownSeries,
} from "./charts/hotelManagementCharts";
import HotelManagementModal, { type HotelGuest } from "./modal/hotelManagementModal";

const guests: HotelGuest[] = [
  {
    id: "eleanor-blackwood",
    name: "Eleanor Blackwood",
    initials: "EB",
    initialsClass:
      "bg-[color-mix(in_oklab,var(--color-warning-500)_22%,var(--surface-sunken))] text-[var(--color-warning-600)]",
    summary: "Suite 1204 · Diamond member since 2019",
    tier: "Diamond Tier",
    tierClass: "badge-warning",
    reservation: "Jul 20 – Jul 25, 2026",
    ratePlan: "Diamond Suite — $1,220/night",
    totalStays: "14 stays · 6 years",
    folioBalance: "$2,140.80",
    status: "In-house",
    statusClass: "badge-success",
    preferences: [
      "High floor, quiet side, extra pillows",
      "Prefers still water on arrival, no minibar snacks",
      "Celebrating wedding anniversary this stay (Jul 23)",
    ],
    timeline: [
      { icon: "icon-user-check", text: "Checked in with VIP welcome amenity · Jul 20" },
      { icon: "icon-gift", text: "Requested surprise flowers for anniversary · Today" },
      { icon: "icon-heart", text: "Booked facial at Serenity Spa · Today, 3:00 PM" },
    ],
  },
  {
    id: "ravi-thakur",
    name: "Ravi Thakur",
    initials: "RT",
    initialsClass:
      "bg-[color-mix(in_oklab,var(--color-accent-500)_22%,var(--surface-sunken))] text-[var(--color-accent-600)]",
    summary: "Suite 812 · Platinum member since 2021",
    tier: "Platinum Tier",
    tierClass: "badge-neutral",
    reservation: "Jul 22 – Jul 26, 2026",
    ratePlan: "Ocean Suite — $890/night",
    totalStays: "6 stays · 3 years",
    folioBalance: "$0.00",
    status: "Arriving 3:15 PM",
    statusClass: "badge-info",
    preferences: [
      "Ocean view, late checkout requested",
      "Vegetarian in-room dining menu",
      "Anniversary cake with dinner (Jul 23)",
    ],
    timeline: [
      { icon: "icon-calendar-check", text: "Pre-arrival form completed · Yesterday" },
      { icon: "icon-car", text: "Airport transfer booked · Today, 1:30 PM" },
      { icon: "icon-sparkles", text: "Suite 812 prep in progress · Now" },
    ],
  },
  {
    id: "margaux-fontaine",
    name: "Margaux Fontaine",
    initials: "MF",
    initialsClass:
      "bg-[color-mix(in_oklab,var(--color-warning-500)_22%,var(--surface-sunken))] text-[var(--color-warning-600)]",
    summary: "Penthouse · Diamond member since 2020",
    tier: "Diamond Tier",
    tierClass: "badge-warning",
    reservation: "Jul 18 – Jul 24, 2026",
    ratePlan: "Penthouse — $2,450/night",
    totalStays: "9 stays · 5 years",
    folioBalance: "$6,820.40",
    status: "In-house",
    statusClass: "badge-success",
    preferences: [
      "Private butler service, champagne on ice",
      "Hypoallergenic bedding",
      "Keeps spa reservations flexible",
    ],
    timeline: [
      { icon: "icon-user-check", text: "Checked in to the Penthouse · Jul 18" },
      { icon: "icon-utensils", text: "Private dinner booked at Lumière · Today, 8:00 PM" },
      { icon: "icon-car", text: "Chauffeur requested for the gala · Tomorrow" },
    ],
  },
  {
    id: "james-kowalski",
    name: "James Kowalski",
    initials: "JK",
    initialsClass:
      "bg-[color-mix(in_oklab,var(--color-info-500)_22%,var(--surface-sunken))] text-[var(--color-info-600)]",
    summary: "Suite 1601 · Gold, corporate account",
    tier: "Gold Tier",
    tierClass: "badge-neutral",
    reservation: "Jul 21 – Jul 23, 2026",
    ratePlan: "Corporate Suite — $640/night",
    totalStays: "11 stays · 2 years",
    folioBalance: "$1,280.00",
    status: "In-house",
    statusClass: "badge-success",
    preferences: [
      "Early breakfast at 6:30 AM",
      "Meeting room hold, 9 AM – 12 PM",
      "Express checkout, invoice to company",
    ],
    timeline: [
      { icon: "icon-user-check", text: "Checked in · Jul 21" },
      { icon: "icon-presentation", text: "Boardroom B booked · Today, 9:00 AM" },
      { icon: "icon-receipt", text: "Corporate invoice requested · Today" },
    ],
  },
  {
    id: "harriet-blackwood",
    name: "Harriet Blackwood",
    initials: "HB",
    initialsClass:
      "bg-[color-mix(in_oklab,var(--color-accent-500)_22%,var(--surface-sunken))] text-[var(--color-accent-600)]",
    summary: "Suite 1204 · Platinum, repeat guest",
    tier: "Platinum Tier",
    tierClass: "badge-warning",
    reservation: "Jul 20 – Jul 25, 2026",
    ratePlan: "Diamond Suite (shared) — $1,220/night",
    totalStays: "8 stays · 4 years",
    folioBalance: "Billed to Suite 1204",
    status: "In-house",
    statusClass: "badge-success",
    preferences: ["Gluten-free breakfast", "Extra towels for the pool", "Joining the anniversary dinner (Jul 23)"],
    timeline: [
      { icon: "icon-user-check", text: "Checked in with Eleanor Blackwood · Jul 20" },
      { icon: "icon-heart", text: "Booked couples massage at Serenity Spa · Today, 3:00 PM" },
      { icon: "icon-book-open", text: "Requested a local gallery guide · Yesterday" },
    ],
  },
];

const HotelManagement = () => {
  const [copilotOpen, setCopilotOpen] = useState(false);
  const [selectedGuest, setSelectedGuest] = useState<HotelGuest | null>(null);

  return (
    <>
      <Breadcrumb title="مدیریت هتل" />
      <main className="p-4 lg:p-6 space-y-6 max-w-full mx-auto w-full">
        {/* ============ Page Title Area ============ */}
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider flex items-center gap-1.5 u-color-color-warning-600">
              <span className="relative flex size-1.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-60 u-background-color-warning-500" />
                <span className="relative inline-flex rounded-full size-1.5 u-background-color-warning-500" />
              </span>
              Luxury Hotel Operations Command Center
            </p>
            <h1 className="font-display font-bold text-[22px] mt-0.5">The Meridian Grand — Executive Console</h1>
            <p className="text-[12.5px] mt-1 u-color-text-tertiary">
              214 rooms under management · 82% occupancy · 175 rooms occupied · Tuesday, Jul 24 2026
            </p>
          </div>
        </div>
        {/* ============ Executive Welcome + Today's Priorities ============ */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Welcome card — personalized greeting hero */}
          <div className="lg:col-span-7 rounded-2xl p-5 lg:p-6 animate-rise-in relative overflow-hidden text-white hotel-hero-card-gradient">
            <div className="absolute -top-12 -end-16 size-64 rounded-full hotel-hero-glow-warning" />
            <div className="absolute -bottom-16 -start-10 size-48 rounded-full hotel-hero-glow-primary" />
            <div className="relative flex items-start justify-between gap-4">
              <div>
                <p className="text-[11px] font-semibold opacity-70">Good afternoon, Alexandra · Tuesday, Jul 24</p>
                <h2 className="font-display font-bold text-[19px] mt-1 !text-white">
                  The Meridian Grand is performing above target
                </h2>
                <p className="text-[12px] mt-1.5 opacity-80 max-w-md">
                  93 hospitality score, ADR up 6.4% YoY, and 6 VIP arrivals expected tonight — suite inventory is your
                  tightest constraint.
                </p>
              </div>
              <div className="relative shrink-0 u-width-84px_height-84px">
                <Chart type="radialBar" height={84} options={hotelScoreOptions} series={hotelScoreSeries} />
              </div>
            </div>
            <div className="relative grid grid-cols-3 sm:grid-cols-6 gap-3 mt-5 pt-4 u-border-top-1px-solid-rgb-255-255-255-0-14">
              <div>
                <p className="text-[9.5px] font-semibold uppercase tracking-wide opacity-60">اشغال</p>
                <p className="font-display font-bold text-[16px] mt-0.5 counter-up">82%</p>
              </div>
              <div>
                <p className="text-[9.5px] font-semibold uppercase tracking-wide opacity-60">Satisfaction</p>
                <p className="font-display font-bold text-[16px] mt-0.5 counter-up">94%</p>
              </div>
              <div>
                <p className="text-[9.5px] font-semibold uppercase tracking-wide opacity-60">امتیاز</p>
                <p className="font-display font-bold text-[16px] mt-0.5 counter-up">4.7/5</p>
              </div>
              <div>
                <p className="text-[9.5px] font-semibold uppercase tracking-wide opacity-60">RevPAR</p>
                <p className="font-display font-bold text-[16px] mt-0.5 counter-up">$260.76</p>
              </div>
              <div>
                <p className="text-[9.5px] font-semibold uppercase tracking-wide opacity-60">ADR</p>
                <p className="font-display font-bold text-[16px] mt-0.5 counter-up">$318.00</p>
              </div>
              <div>
                <p className="text-[9.5px] font-semibold uppercase tracking-wide opacity-60">خانه‌داری</p>
                <p className="font-display font-bold text-[16px] mt-0.5 counter-up">91%</p>
              </div>
            </div>
            <div className="relative flex flex-wrap items-center gap-x-5 gap-y-1.5 mt-4 pt-3.5 text-[11px] opacity-85 u-border-top-1px-solid-rgb-255-255-255-0-14">
              <span className="flex items-center gap-1.5">
                <i className="icon-trending-up text-[11px] text-[#6FD08C]" />
                RevPAR up 4.1% week-over-week
              </span>
              <span className="flex items-center gap-1.5">
                <i className="icon-crown text-[11px] u-color-ffc857" />6 VIP arrivals tonight, Diamond Wing prioritized
              </span>
              <span className="flex items-center gap-1.5">
                <i className="icon-star text-[11px] u-color-ffc857" />
                312 reviews this quarter, 94% would recommend
              </span>
            </div>
            <div className="relative grid grid-cols-7 gap-2 mt-4 pt-4 u-border-top-1px-solid-rgb-255-255-255-0-14">
              <div className="text-center opacity-60">
                <p className="text-[9px] font-semibold">دوشنبه</p>
              </div>
              <div className="text-center opacity-60">
                <p className="text-[9px] font-semibold">سه‌شنبه</p>
              </div>
              <div className="text-center opacity-95">
                <p className="text-[9px] font-semibold">چهارشنبه</p>
              </div>
              <div className="text-center opacity-60">
                <p className="text-[9px] font-semibold">پنجشنبه</p>
              </div>
              <div className="text-center opacity-60">
                <p className="text-[9px] font-semibold">جمعه</p>
              </div>
              <div className="text-center opacity-60">
                <p className="text-[9px] font-semibold">شنبه</p>
              </div>
              <div className="text-center opacity-60">
                <p className="text-[9px] font-semibold">یکشنبه</p>
              </div>
            </div>
            <div className="relative grid grid-cols-7 gap-2 mt-1.5 items-end h-[46px]">
              <div className="rounded-md h-[62%] bg-[rgb(255_255_255_/_0.14)]" />
              <div className="rounded-md h-[71%] bg-[rgb(255_255_255_/_0.14)]" />
              <div className="rounded-md h-full hotel-weekly-chart-highlight-gradient" />
              <div className="rounded-md h-[78%] bg-[rgb(255_255_255_/_0.14)]" />
              <div className="rounded-md h-[84%] bg-[rgb(255_255_255_/_0.14)]" />
              <div className="rounded-md h-[91%] bg-[rgb(255_255_255_/_0.14)]" />
              <div className="rounded-md h-[68%] bg-[rgb(255_255_255_/_0.14)]" />
            </div>
            <p className="relative text-[10px] mt-1.5 opacity-70">
              Occupancy trend · today is tracking highest of the week
            </p>
            <div className="relative flex flex-wrap items-center gap-2 mt-4 pt-4 u-border-top-1px-solid-rgb-255-255-255-0-14">
              <button
                type="button"
                className="is-interactive flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-semibold u-background-rgb-255-255-255-0-12_color-fff"
                onClick={() => setCopilotOpen(true)}
              >
                <i className="icon-sparkles text-[11px]" />
                Ask AI Concierge
              </button>
              <button
                type="button"
                className="is-interactive flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-semibold u-background-rgb-255-255-255-0-12_color-fff"
              >
                <i className="icon-file-text text-[11px]" />
                View Full Report
              </button>
              <button
                type="button"
                className="is-interactive flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-semibold u-background-rgb-255-255-255-0-12_color-fff"
              >
                <i className="icon-share-2 text-[11px]" />
                Share with Owners
              </button>
            </div>
          </div>
          {/* Today's Priorities — ranked timeline concept */}
          <div className="surface-card is-interactive lg:col-span-5 p-5 lg:p-6 animate-rise-in flex flex-col">
            <div className="flex items-center justify-between gap-2 mb-4">
              <h2 className="font-display font-bold text-[14px] flex items-center gap-1.5">
                <i className="icon-sparkles text-[13px] u-color-color-accent-500" />
                Today's Priorities
              </h2>
              <span className="badge-soft badge-neutral">4 open</span>
            </div>
            <div className="relative flex-1">
              {/* connecting rail */}
              <span className="absolute top-1 bottom-1 w-px u-left-15px_background-border-subtle" />
              <ul>
                <li className="relative flex items-start gap-3 pb-4">
                  <span className="relative z-10 grid place-items-center size-[30px] rounded-full shrink-0 font-display font-extrabold text-[12px] badge-solid-warning">
                    1
                  </span>
                  <div className="min-w-0 flex-1 rounded-xl p-2.5 -mt-0.5 bg-[color-mix(in_oklab,var(--color-warning-500)_7%,var(--surface-sunken))]">
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-[12px] font-semibold leading-snug">Prep Diamond Wing for VIP wave</p>
                      <span className="badge-soft badge-warning !text-[9px] shrink-0">زیاد</span>
                    </div>
                    <div className="flex items-center justify-between gap-2 mt-2.5 pt-2 u-border-top-1px-solid-border-subtle">
                      <span className="flex items-center gap-1.5 text-[10px] u-color-text-tertiary">
                        <ImageWithBasePath
                          src="assets/img/avatar/avatar-11.jpg"
                          className="size-[18px] rounded-full object-cover"
                          alt="Marcus C."
                        />
                        Assigned to Marcus C.
                      </span>
                      <Link to="#" className="font-semibold text-[10.5px] u-color-color-primary-600">
                        Review →
                      </Link>
                    </div>
                  </div>
                </li>
                <li className="relative flex items-start gap-3 pb-4">
                  <span className="relative z-10 grid place-items-center size-[30px] rounded-full shrink-0 font-display font-extrabold text-[12px] badge-solid-danger">
                    2
                  </span>
                  <div className="min-w-0 flex-1 rounded-xl p-2.5 -mt-0.5 bg-[color-mix(in_oklab,var(--color-danger-500)_7%,var(--surface-sunken))]">
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-[12px] font-semibold leading-snug">Close the housekeeping gap</p>
                      <span className="badge-soft badge-danger !text-[9px] shrink-0">فوری</span>
                    </div>
                    <div className="flex items-center justify-between gap-2 mt-2.5 pt-2 u-border-top-1px-solid-border-subtle">
                      <span className="flex items-center gap-1.5 text-[10px] u-color-text-tertiary">
                        <ImageWithBasePath
                          src="assets/img/avatar/avatar-05.jpg"
                          className="size-[18px] rounded-full object-cover"
                          alt="Aisha M."
                        />
                        Assigned to Aisha M.
                      </span>
                      <Link to="#" className="font-semibold text-[10.5px] u-color-color-primary-600">
                        Assign help →
                      </Link>
                    </div>
                  </div>
                </li>
                <li className="relative flex items-start gap-3 pb-4">
                  <span className="relative z-10 grid place-items-center size-[30px] rounded-full shrink-0 font-display font-extrabold text-[12px] badge-solid-success">
                    3
                  </span>
                  <div className="min-w-0 flex-1 rounded-xl p-2.5 -mt-0.5 bg-[color-mix(in_oklab,var(--color-success-500)_7%,var(--surface-sunken))]">
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-[12px] font-semibold leading-snug">Lock in dynamic pricing lift</p>
                      <span className="badge-soft badge-success !text-[9px] shrink-0">آماده</span>
                    </div>
                    <div className="flex items-center justify-between gap-2 mt-2.5 pt-2 u-border-top-1px-solid-border-subtle">
                      <span className="flex items-center gap-1.5 text-[10px] u-color-text-tertiary">
                        <span className="grid place-items-center size-[18px] rounded-full text-[8.5px] font-bold bg-[color-mix(in_oklab,var(--color-success-500)_22%,var(--surface-raised))] text-[var(--color-success-600)]">
                          RS
                        </span>
                        Assigned to Revenue System
                      </span>
                      <Link to="#" className="font-semibold text-[10.5px] u-color-color-primary-600">
                        Approve →
                      </Link>
                    </div>
                  </div>
                </li>
                <li className="relative flex items-start gap-3">
                  <span className="relative z-10 grid place-items-center size-[30px] rounded-full shrink-0 font-display font-extrabold text-[12px] badge-solid-info">
                    4
                  </span>
                  <div className="min-w-0 flex-1 rounded-xl p-2.5 -mt-0.5 bg-[color-mix(in_oklab,var(--color-info-500)_7%,var(--surface-sunken))]">
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-[12px] font-semibold leading-snug">Confirm late-checkout waitlist</p>
                      <span className="badge-soft badge-info !text-[9px] shrink-0">متوسط</span>
                    </div>
                    <div className="flex items-center justify-between gap-2 mt-2.5 pt-2 u-border-top-1px-solid-border-subtle">
                      <span className="flex items-center gap-1.5 text-[10px] u-color-text-tertiary">
                        <ImageWithBasePath
                          src="assets/img/avatar/avatar-08.jpg"
                          className="size-[18px] rounded-full object-cover"
                          alt="James K."
                        />
                        Assigned to James K.
                      </span>
                      <Link to="#" className="font-semibold text-[10.5px] u-color-color-primary-600">
                        Confirm →
                      </Link>
                    </div>
                  </div>
                </li>
              </ul>
            </div>
            <div className="flex items-center gap-3 mt-4 pt-3 text-[10.5px] u-border-top-1px-solid-border-subtle_color-text-tertiary">
              <span className="flex items-center gap-1">
                <i className="icon-shield-check text-[11px]" />
                95% AI confidence
              </span>
              <span className="flex items-center gap-1">
                <i className="icon-clock text-[11px]" />
                Generated 3 min ago
              </span>
            </div>
          </div>
        </div>
        {/* ============ Bento Row: VIP Arrival Queue focal + Occupancy Ring + Housekeeping Alerts ============ */}
        <div className="bento-grid">
          {/* VIP Arrival / Check-in Queue — gradient-border focal panel */}
          <article className="col-span-12 lg:col-span-5 rounded-2xl p-[1.5px] animate-rise-in hotel-guest-directory-gradient">
            <div className="rounded-2xl h-full p-5 u-background-surface-raised">
              <div className="flex items-center justify-between gap-2 mb-3">
                <div className="flex items-center gap-2">
                  <span className="grid place-items-center size-9 rounded-lg badge-solid-warning">
                    <i className="icon-crown text-[16px]" />
                  </span>
                  <div>
                    <h2 className="font-display font-bold text-[14.5px]">VIP Arrival Queue</h2>
                    <p className="text-[10.5px] u-color-text-tertiary">Priority check-in · live</p>
                  </div>
                </div>
                <span className="badge-soft badge-warning">
                  <span className="relative flex size-1.5 me-1">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-60 u-background-color-warning-500" />
                    <span className="relative inline-flex rounded-full size-1.5 u-background-color-warning-500" />
                  </span>
                  2 VIP arriving
                </span>
              </div>
              <ul className="space-y-2.5">
                <li
                  className="relative flex items-center gap-3 p-2.5 pl-3 rounded-xl cursor-pointer is-interactive overflow-hidden border-[1px_solid_color-mix(in_oklab,var(--color-warning-500)_20%,var(--border-subtle))]"
                  tabIndex={0}
                  aria-label={`View guest profile: ${guests[0].name}`}
                  onClick={() => setSelectedGuest(guests[0])}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      setSelectedGuest(guests[0]);
                    }
                  }}
                >
                  <span className="absolute inset-y-0 start-0 w-1 u-background-color-warning-500" />
                  <span className="relative shrink-0">
                    <ImageWithBasePath
                      src="assets/img/avatar/avatar-14.jpg"
                      className="size-11 rounded-full object-cover outline-[2px_solid_var(--color-warning-500)] outline-offset-[2px]"
                      alt="Eleanor Blackwood"
                    />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center gap-1.5">
                      <span className="block text-[12.5px] font-semibold truncate">Eleanor Blackwood</span>
                      <span className="badge-soft badge-warning !text-[9px] shrink-0">Diamond</span>
                    </span>
                    <span className="block text-[10.5px] mt-0.5 truncate u-color-text-tertiary">
                      Suite 1204 · Anniversary amenity prep
                    </span>
                    <span className="flex items-center gap-1.5 mt-1.5">
                      <span className="flex-1 h-1 rounded-full overflow-hidden u-background-surface-raised">
                        <span className="block h-full rounded-full u-width-80_background-color-warning-500" />
                      </span>
                      <span className="text-[9px] font-semibold shrink-0 u-color-color-warning-500">Room ready</span>
                    </span>
                  </span>
                  <span className="flex flex-col items-end gap-1 shrink-0">
                    <span className="text-[12.5px] font-display font-extrabold u-color-color-warning-500">3:00 PM</span>
                    <span className="badge-soft badge-warning !text-[8.5px]">in 22 min</span>
                  </span>
                </li>
                <li
                  className="relative flex items-center gap-3 p-2.5 pl-3 rounded-xl cursor-pointer is-interactive overflow-hidden u-border-1px-solid-border-subtle"
                  tabIndex={0}
                  aria-label={`View guest profile: ${guests[1].name}`}
                  onClick={() => setSelectedGuest(guests[1])}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      setSelectedGuest(guests[1]);
                    }
                  }}
                >
                  <span className="absolute inset-y-0 start-0 w-1 u-background-color-accent-500" />
                  <span className="relative shrink-0">
                    <ImageWithBasePath
                      src="assets/img/avatar/avatar-19.jpg"
                      className="size-11 rounded-full object-cover outline-[2px_solid_var(--color-accent-500)] outline-offset-[2px]"
                      alt="Ravi Thakur"
                    />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center gap-1.5">
                      <span className="block text-[12.5px] font-semibold truncate">Ravi Thakur</span>
                      <span className="badge-soft badge-neutral !text-[9px] shrink-0">Platinum</span>
                    </span>
                    <span className="block text-[10.5px] mt-0.5 truncate u-color-text-tertiary">
                      Suite 812 · Ocean Suite, anniversary stay
                    </span>
                    <span className="flex items-center gap-1.5 mt-1.5">
                      <span className="flex-1 h-1 rounded-full overflow-hidden u-background-surface-raised">
                        <span className="block h-full rounded-full u-width-45_background-color-accent-500" />
                      </span>
                      <span className="text-[9px] font-semibold shrink-0 u-color-text-tertiary">Prepping</span>
                    </span>
                  </span>
                  <span className="flex flex-col items-end gap-1 shrink-0">
                    <span className="text-[12.5px] font-display font-extrabold u-color-text-primary">3:15 PM</span>
                    <span className="badge-soft badge-neutral !text-[8.5px]">in 37 min</span>
                  </span>
                </li>
              </ul>
              <Link
                to={all_routes.reservationTimeline}
                className="flex items-center justify-center gap-1.5 text-[11.5px] font-semibold mt-3.5 pt-3 u-color-color-primary-600_border-top-1px-solid-border-subtle"
              >
                View full check-in queue (28 today)
                <i className="icon-arrow-right text-[10px]" />
              </Link>
            </div>
          </article>
          {/* Occupancy Ring Gauge — premium concept */}
          <article className="rounded-2xl col-span-6 lg:col-span-3 p-5 lg:p-6 animate-rise-in is-interactive flex flex-col items-center justify-center text-center relative overflow-hidden hotel-vip-spotlight-card">
            <div className="absolute -top-10 -end-10 size-32 rounded-full hotel-vip-spotlight-glow" />
            <h2 className="text-[11px] font-semibold flex items-center gap-1.5 relative u-color-text-tertiary">
              <i className="icon-bed text-[11px]" />
              Live Occupancy
            </h2>
            <div className="relative mt-3 mx-auto u-width-108px_height-108px">
              <div className="absolute inset-0 rounded-full hotel-vip-ring-visual" />
              <div className="absolute rounded-full grid place-items-center inset-[10px] bg-[var(--surface-raised)]">
                <span>
                  <span className="block font-display font-extrabold text-[22px] leading-none counter-up">82%</span>
                  <span className="block text-[8.5px] mt-1 font-semibold uppercase tracking-wide u-color-text-tertiary">
                    occupied
                  </span>
                </span>
              </div>
            </div>
            <span className="badge-soft badge-warning mt-3 relative">
              <i className="icon-trending-up text-[10px] me-1" />
              Trending toward sellout
            </span>
            <p className="text-[10.5px] mt-2 relative u-color-text-tertiary">175 / 214 rooms occupied</p>
          </article>
          {/* Housekeeping Alerts live feed — premium concept */}
          <div className="surface-card is-interactive col-span-6 lg:col-span-4 p-5 lg:p-6 animate-rise-in">
            <div className="flex items-center justify-between mb-3.5">
              <h2 className="font-display font-bold text-[13px] flex items-center gap-1.5">
                <i className="icon-sparkles text-[13px] u-color-color-accent-500" />
                Housekeeping Alerts
              </h2>
              <span className="badge-soft badge-info">
                <span className="relative flex size-1.5 me-1">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-60 u-background-color-info-500" />
                  <span className="relative inline-flex rounded-full size-1.5 u-background-color-info-500" />
                </span>
                7 in progress
              </span>
            </div>
            <ul className="space-y-1.5 text-[11.5px]">
              <li className="flex items-center gap-3 p-2 rounded-none border-l-[3px_solid_var(--color-warning-500)] bg-[color-mix(in_oklab,var(--color-warning-500)_6%,var(--surface-sunken))]">
                <span className="grid place-items-center size-8 shrink-0 rounded-none text-[var(--color-warning-600)] hotel-timeline-icon-gradient-warning">
                  <i className="icon-sparkles text-[12px]" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-semibold">Room 304</span>
                  <span className="block text-[10px] u-color-text-tertiary">Turn in progress · Aisha M.</span>
                </span>
                <span className="font-bold shrink-0 text-[10.5px] u-color-color-warning-500">6 min</span>
              </li>
              <li className="flex items-center gap-3 p-2 rounded-none border-l-[3px_solid_var(--color-danger-500)] bg-[color-mix(in_oklab,var(--color-danger-500)_6%,var(--surface-sunken))]">
                <span className="grid place-items-center size-8 shrink-0 rounded-none text-[var(--color-danger-600,var(--color-danger-500))] hotel-timeline-icon-gradient-danger">
                  <i className="icon-alert-triangle text-[12px]" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-semibold">Room 309</span>
                  <span className="block text-[10px] u-color-text-tertiary">Dirty · VIP arrival at 4 PM</span>
                </span>
                <span className="badge-soft badge-danger shrink-0 !text-[9.5px]">اولویت</span>
              </li>
              <li className="flex items-center gap-3 p-2 rounded-none border-l-[3px_solid_var(--color-info-500)] bg-[color-mix(in_oklab,var(--color-info-500)_6%,var(--surface-sunken))]">
                <span className="grid place-items-center size-8 shrink-0 rounded-none text-[var(--color-info-600,var(--color-info-500))] hotel-timeline-icon-gradient-info">
                  <i className="icon-check text-[12px]" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-semibold">Room 512</span>
                  <span className="block text-[10px] u-color-text-tertiary">Inspected &amp; ready · Elena V.</span>
                </span>
                <span className="font-semibold shrink-0 text-[10.5px] u-color-text-secondary">11 min</span>
              </li>
              <li className="flex items-center gap-3 p-2 rounded-none border-l-[3px_solid_var(--border-default)] bg-[var(--surface-sunken)]">
                <span className="grid place-items-center size-8 shrink-0 rounded-none bg-[var(--surface-raised)] text-[var(--text-secondary)]">
                  <i className="icon-shirt text-[12px]" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-semibold">Suite 1204</span>
                  <span className="block text-[10px] u-color-text-tertiary">Turndown scheduled · 7 PM</span>
                </span>
                <span className="font-semibold shrink-0 text-[10.5px] u-color-text-secondary">در صف</span>
              </li>
            </ul>
          </div>
        </div>
        {/* ============ Today at a Glance + Resort Weather + VIP Guests In-House ============ */}
        <div className="bento-grid">
          {/* Today at a Glance */}
          <div className="surface-card is-interactive col-span-12 sm:col-span-6 lg:col-span-4 p-5 lg:p-6 animate-rise-in">
            <h2 className="font-display font-bold text-[15px] mb-4">Today at a Glance</h2>
            <div className="grid grid-cols-2 gap-2.5">
              <div className="rounded-xl p-3 u-background-surface-sunken">
                <p className="text-[9.5px] font-semibold uppercase tracking-wide u-color-text-tertiary">Arrivals</p>
                <p className="font-display font-bold text-[19px] mt-1 counter-up">28</p>
                <p className="text-[10px] font-semibold mt-0.5 u-color-color-success-500">6 VIP</p>
              </div>
              <div className="rounded-xl p-3 u-background-surface-sunken">
                <p className="text-[9.5px] font-semibold uppercase tracking-wide u-color-text-tertiary">Departures</p>
                <p className="font-display font-bold text-[19px] mt-1 counter-up">22</p>
                <p className="text-[10px] mt-0.5 u-color-text-tertiary">4 late checkout</p>
              </div>
              <div className="rounded-xl p-3 u-background-surface-sunken">
                <p className="text-[9.5px] font-semibold uppercase tracking-wide u-color-text-tertiary">
                  درآمد امروز
                </p>
                <p className="font-display font-bold text-[19px] mt-1 counter-up">$55.8K</p>
                <p className="text-[10px] font-semibold mt-0.5 u-color-color-success-500">+6.4% YoY</p>
              </div>
              <div className="rounded-xl p-3 u-background-surface-sunken">
                <p className="text-[9.5px] font-semibold uppercase tracking-wide u-color-text-tertiary">Avg. Rating</p>
                <p className="font-display font-bold text-[19px] mt-1 counter-up">
                  4.7
                  <span className="text-[12px] font-medium u-color-text-tertiary">/5</span>
                </p>
                <p className="text-[10px] mt-0.5 u-color-text-tertiary">312 reviews</p>
              </div>
            </div>
          </div>
          {/* Resort Weather */}
          <div className="is-interactive col-span-12 sm:col-span-6 lg:col-span-4 p-5 lg:p-6 animate-rise-in relative overflow-hidden rounded-2xl text-white hotel-todo-card-gradient">
            <div className="absolute -top-14 -end-14 size-40 rounded-full hotel-todo-glow-1" />
            <div className="absolute -bottom-10 -start-8 size-28 rounded-full hotel-todo-glow-2" />
            <div className="relative flex items-center justify-between gap-2">
              <p className="text-[11.5px] font-semibold opacity-80">Resort Weather · Now</p>
              <span className="badge-soft !bg-white/15 !text-white text-[10px]">Poolside ideal</span>
            </div>
            <div className="flex items-center gap-3 mt-3 relative">
              <i className="icon-cloud-sun text-[42px] u-color-ffc857" />
              <div>
                <p className="font-display font-extrabold text-[30px] leading-none">78°F</p>
                <p className="text-[11px] mt-1 opacity-75">Partly sunny · Feels 80°</p>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-2 mt-4 relative text-center">
              <div className="rounded-lg py-2 u-background-rgb-255-255-255-0-12">
                <p className="text-[9.5px] flex items-center justify-center gap-1 opacity-75">
                  <i className="icon-wind text-[10px]" />
                  Wind
                </p>
                <p className="text-[12px] font-bold mt-0.5">9 mph</p>
              </div>
              <div className="rounded-lg py-2 u-background-rgb-255-255-255-0-12">
                <p className="text-[9.5px] flex items-center justify-center gap-1 opacity-75">
                  <i className="icon-droplet text-[10px]" />
                  Humid
                </p>
                <p className="text-[12px] font-bold mt-0.5">61%</p>
              </div>
              <div className="rounded-lg py-2 u-background-rgb-255-255-255-0-12">
                <p className="text-[9.5px] flex items-center justify-center gap-1 opacity-75">
                  <i className="icon-cloud-rain text-[10px]" />
                  Rain
                </p>
                <p className="text-[12px] font-bold mt-0.5">4%</p>
              </div>
            </div>
            <div className="flex items-center justify-between gap-2 mt-4 pt-3 relative border-t-[1px_solid_rgb(255_255_255_/_0.15)]">
              <div className="text-center">
                <p className="text-[9.5px] opacity-70">2 PM</p>
                <i className="icon-sun text-[14px] block my-1 mx-auto u-color-ffc857" />
                <p className="text-[10.5px] font-semibold">81°</p>
              </div>
              <div className="text-center">
                <p className="text-[9.5px] opacity-70">4 PM</p>
                <i className="icon-cloud-sun text-[14px] block my-1 mx-auto u-color-ffc857" />
                <p className="text-[10.5px] font-semibold">79°</p>
              </div>
              <div className="text-center">
                <p className="text-[9.5px] opacity-70">6 PM</p>
                <i className="icon-cloud text-[14px] block my-1 mx-auto opacity-80" />
                <p className="text-[10.5px] font-semibold">75°</p>
              </div>
              <div className="text-center">
                <p className="text-[9.5px] opacity-70">8 PM</p>
                <i className="icon-moon text-[14px] block my-1 mx-auto opacity-80" />
                <p className="text-[10.5px] font-semibold">70°</p>
              </div>
            </div>
          </div>
          {/* VIP Guests In-House */}
          <div className="surface-card is-interactive col-span-12 lg:col-span-4 p-5 lg:p-6 animate-rise-in">
            <div className="flex items-center justify-between gap-3 mb-3">
              <h2 className="font-display font-bold text-[15px] flex items-center gap-1.5">
                <i className="icon-crown text-[14px] u-color-color-warning-500" />
                VIP Guests In-House
              </h2>
              <span className="badge-soft badge-warning">6 tonight</span>
            </div>
            <ul className="space-y-1.5">
              <li className="flex items-center gap-3 p-2 border-b last:border-b-0 u-border-color-border-subtle">
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-20.jpg"
                  alt="Eleanor Blackwood"
                  className="size-9 rounded-full object-cover shrink-0"
                />
                <span className="min-w-0 flex-1">
                  <span className="block text-[12.5px] font-semibold truncate">Eleanor Blackwood</span>
                  <span className="block text-[10.5px] u-color-text-tertiary">Suite 1204 · Diamond member</span>
                </span>
                <span className="badge-soft badge-warning shrink-0">Diamond</span>
              </li>
              <li className="flex items-center gap-3 p-2 border-b last:border-b-0 u-border-color-border-subtle">
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-11.jpg"
                  alt="Ravi Thakur"
                  className="size-9 rounded-full object-cover shrink-0"
                />
                <span className="min-w-0 flex-1">
                  <span className="block text-[12.5px] font-semibold truncate">Ravi Thakur</span>
                  <span className="block text-[10.5px] u-color-text-tertiary">Suite 812 · Anniversary stay</span>
                </span>
                <span className="badge-soft badge-neutral shrink-0">Platinum</span>
              </li>
              <li className="flex items-center gap-3 p-2 border-b last:border-b-0 u-border-color-border-subtle">
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-17.jpg"
                  alt="James Kowalski"
                  className="size-9 rounded-full object-cover shrink-0"
                />
                <span className="min-w-0 flex-1">
                  <span className="block text-[12.5px] font-semibold truncate">James Kowalski</span>
                  <span className="block text-[10.5px] u-color-text-tertiary">Suite 1601 · Corporate account</span>
                </span>
                <span className="badge-soft badge-neutral shrink-0">Gold</span>
              </li>
            </ul>
          </div>
        </div>
        {/* ============ Check-in Queue + Check-out Queue + Room Service Queue ============ */}
        <div className="bento-grid">
          {/* Check-in Queue — premium avatar concept */}
          <div className="surface-card is-interactive col-span-12 lg:col-span-4 p-5 lg:p-6 animate-rise-in">
            <div className="flex items-center justify-between gap-3 mb-3">
              <h2 className="font-display font-bold text-[14px]">Check-in Queue</h2>
              <span className="badge-soft badge-info">28 today</span>
            </div>
            <ul className="space-y-1">
              <li className="flex items-center gap-3 p-2 rounded-xl is-interactive">
                <span className="relative shrink-0">
                  <ImageWithBasePath
                    src="assets/img/avatar/avatar-01.jpg"
                    alt="Room 512 guest profile photo"
                    className="size-9 rounded-full object-cover"
                  />
                  <span className="absolute -bottom-0.5 -end-0.5 size-3 rounded-full border-2 u-background-color-success-500_border-color-surface-raised" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[10.5px] font-bold u-color-color-success-600">3:00 PM</span>
                  <span className="block text-[10px] truncate u-color-text-tertiary">Room 512 · Deluxe King</span>
                </span>
                <span className="badge-soft badge-success shrink-0">آماده</span>
              </li>
              <li className="flex items-center gap-3 p-2 rounded-xl is-interactive">
                <span className="relative shrink-0">
                  <ImageWithBasePath
                    src="assets/img/avatar/avatar-02.jpg"
                    alt="Room 318 guest profile photo"
                    className="size-9 rounded-full object-cover"
                  />
                  <span className="absolute -bottom-0.5 -end-0.5 size-3 rounded-full border-2 u-background-color-success-500_border-color-surface-raised" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[10.5px] font-bold u-color-color-success-600">3:15 PM</span>
                  <span className="block text-[10px] truncate u-color-text-tertiary">Room 318 · Twin Queen</span>
                </span>
                <span className="badge-soft badge-success shrink-0">آماده</span>
              </li>
              <li className="flex items-center gap-3 p-2 rounded-xl is-interactive u-background-color-mix-in-oklab-color-warning-500-7-transparen">
                <span className="relative shrink-0">
                  <ImageWithBasePath
                    src="assets/img/avatar/avatar-03.jpg"
                    alt="Suite 1204 VIP guest profile photo"
                    className="size-9 rounded-full object-cover u-outline-2px-solid-color-warning-500_outline-offset-1px"
                  />
                  <span className="absolute -bottom-0.5 -end-0.5 size-3 rounded-full border-2 u-background-color-warning-500_border-color-surface-raised" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[10.5px] font-bold u-color-color-warning-600">4:00 PM</span>
                  <span className="block text-[10px] truncate u-color-text-tertiary">
                    Suite 1204 · VIP welcome amenity
                  </span>
                </span>
                <span className="badge-soft badge-warning shrink-0">Prep</span>
              </li>
              <li className="flex items-center gap-3 p-2 rounded-xl is-interactive">
                <span className="relative shrink-0">
                  <ImageWithBasePath
                    src="assets/img/avatar/avatar-04.jpg"
                    alt="Room 227 guest profile photo"
                    className="size-9 rounded-full object-cover"
                  />
                  <span className="absolute -bottom-0.5 -end-0.5 size-3 rounded-full border-2 u-background-color-success-500_border-color-surface-raised" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[10.5px] font-bold u-color-color-success-600">4:30 PM</span>
                  <span className="block text-[10px] truncate u-color-text-tertiary">Room 227 · Standard Queen</span>
                </span>
                <span className="badge-soft badge-success shrink-0">آماده</span>
              </li>
              <li className="flex items-center gap-3 p-2 rounded-xl is-interactive">
                <span className="relative shrink-0">
                  <ImageWithBasePath
                    src="assets/img/avatar/avatar-05.jpg"
                    alt="Room 409 guest profile photo"
                    className="size-9 rounded-full object-cover grayscale opacity-80"
                  />
                  <span className="absolute -bottom-0.5 -end-0.5 size-3 rounded-full border-2 bg-[var(--text-tertiary)] border-[var(--surface-raised)]" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[10.5px] font-bold u-color-text-secondary">5:45 PM</span>
                  <span className="block text-[10px] truncate u-color-text-tertiary">
                    Room 409 · Late arrival flagged
                  </span>
                </span>
                <span className="badge-soft badge-neutral shrink-0">در انتظار</span>
              </li>
            </ul>
            <Link
              to={all_routes.reservationTimeline}
              className="block text-center text-[11.5px] font-semibold mt-3 pt-3 u-color-color-primary-600_border-top-1px-solid-border-subtle"
            >
              View full check-in queue (28 today)
            </Link>
          </div>
          {/* Check-out Queue — premium avatar concept */}
          <div className="surface-card is-interactive col-span-12 lg:col-span-4 p-5 lg:p-6 animate-rise-in">
            <div className="flex items-center justify-between gap-3 mb-3">
              <h2 className="font-display font-bold text-[14px]">Check-out Queue</h2>
              <span className="badge-soft badge-neutral">22 today</span>
            </div>
            <ul className="space-y-1">
              <li className="flex items-center gap-3 p-2 rounded-xl is-interactive">
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-06.jpg"
                  alt="Room 204 guest profile photo"
                  className="size-9 rounded-full object-cover shrink-0"
                />
                <span className="min-w-0 flex-1">
                  <span className="block text-[10.5px] font-bold u-color-text-secondary">11:00 AM</span>
                  <span className="block text-[10px] truncate u-color-text-tertiary">Room 204 · Folio $842.10</span>
                </span>
                <span className="badge-soft badge-success shrink-0">تسویه‌شده</span>
              </li>
              <li className="flex items-center gap-3 p-2 rounded-xl is-interactive u-background-color-mix-in-oklab-color-warning-500-7-transparen">
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-07.jpg"
                  alt="Room 615 guest profile photo"
                  className="size-9 rounded-full object-cover shrink-0 u-outline-2px-solid-color-warning-500_outline-offset-1px"
                />
                <span className="min-w-0 flex-1">
                  <span className="block text-[10.5px] font-bold u-color-text-secondary">11:00 AM</span>
                  <span className="block text-[10px] truncate u-color-text-tertiary">Room 615 · Folio $1,204.60</span>
                </span>
                <span className="badge-soft badge-warning shrink-0">Pending charge</span>
              </li>
              <li className="flex items-center gap-3 p-2 rounded-xl is-interactive">
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-08.jpg"
                  alt="Room 733 guest profile photo"
                  className="size-9 rounded-full object-cover shrink-0"
                />
                <span className="min-w-0 flex-1">
                  <span className="block text-[10.5px] font-bold u-color-color-info-600-var-color-info-500">
                    1:00 PM
                  </span>
                  <span className="block text-[10px] truncate u-color-text-tertiary">
                    Room 733 · Late checkout approved
                  </span>
                </span>
                <span className="badge-soft badge-info shrink-0">Extended</span>
              </li>
              <li className="flex items-center gap-3 p-2 rounded-xl is-interactive">
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-09.jpg"
                  alt="Room 118 guest profile photo"
                  className="size-9 rounded-full object-cover shrink-0"
                />
                <span className="min-w-0 flex-1">
                  <span className="block text-[10.5px] font-bold u-color-text-secondary">11:00 AM</span>
                  <span className="block text-[10px] truncate u-color-text-tertiary">Room 118 · Folio $412.00</span>
                </span>
                <span className="badge-soft badge-success shrink-0">تسویه‌شده</span>
              </li>
              <li className="flex items-center gap-3 p-2 rounded-xl is-interactive">
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-10.jpg"
                  alt="Room 227 checkout guest profile photo"
                  className="size-9 rounded-full object-cover shrink-0"
                />
                <span className="min-w-0 flex-1">
                  <span className="block text-[10.5px] font-bold u-color-text-secondary">12:30 PM</span>
                  <span className="block text-[10px] truncate u-color-text-tertiary">Room 227 · Folio $598.40</span>
                </span>
                <span className="badge-soft badge-success shrink-0">تسویه‌شده</span>
              </li>
            </ul>
            <div className="flex items-center justify-between mt-3 pt-2.5 text-[10.5px] u-border-top-1px-solid-border-subtle_color-text-tertiary">
              <span>17 settled · 1 pending charge</span>
              <span className="font-semibold u-color-color-success-600">$8,240 collected</span>
            </div>
          </div>
          {/* Room Service Queue — premium concept */}
          <div className="surface-card is-interactive col-span-12 lg:col-span-4 p-5 lg:p-6 animate-rise-in">
            <div className="flex items-center justify-between gap-3 mb-3">
              <h2 className="font-display font-bold text-[14px]">Room Service Queue</h2>
              <span className="badge-soft badge-info">3 active</span>
            </div>
            <ul className="space-y-1">
              <li className="flex items-center gap-3 p-2 rounded-xl is-interactive">
                <span className="grid place-items-center size-9 rounded-full shrink-0 text-[var(--color-warning-600)] hotel-timeline-icon-gradient-warning">
                  <i className="icon-coffee text-[16px]" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[11.5px] font-semibold truncate">Room 1204 · Breakfast for two</span>
                  <span className="block text-[10px] u-color-text-tertiary">Requested 7 min ago</span>
                </span>
                <span className="relative flex size-2 shrink-0">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-60 u-background-color-warning-500" />
                  <span className="relative inline-flex rounded-full size-2 u-background-color-warning-500" />
                </span>
              </li>
              <li className="flex items-center gap-3 p-2 rounded-xl is-interactive">
                <span className="grid place-items-center size-9 rounded-full shrink-0 text-[var(--color-info-600,var(--color-info-500))] hotel-timeline-icon-gradient-info">
                  <i className="icon-glass-water text-[16px]" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[11.5px] font-semibold leading-snug">
                    Suite 812 · Champagne &amp; strawberries
                  </span>
                  <span className="block text-[10px] u-color-text-tertiary">Requested 12 min ago</span>
                </span>
                <span className="badge-soft badge-info shrink-0 !text-[9.5px]">En route</span>
              </li>
              <li className="flex items-center gap-3 p-2 rounded-xl is-interactive">
                <span className="grid place-items-center size-9 rounded-full shrink-0 u-background-surface-sunken_color-text-secondary">
                  <i className="icon-shirt text-[16px]" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[11.5px] font-semibold leading-snug">Room 318 · Pressing service</span>
                  <span className="block text-[10px] u-color-text-tertiary">Requested 24 min ago</span>
                </span>
                <span className="badge-soft badge-success shrink-0 !text-[9.5px]">تحویل‌شده</span>
              </li>
              <li className="flex items-center gap-3 p-2 rounded-xl is-interactive">
                <span className="grid place-items-center size-9 rounded-full shrink-0 text-[var(--color-accent-600,var(--color-accent-500))] hotel-timeline-icon-gradient-accent">
                  <i className="icon-utensils text-[16px]" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[11.5px] font-semibold truncate">Penthouse · Late dinner service</span>
                  <span className="block text-[10px] u-color-text-tertiary">Requested 3 min ago</span>
                </span>
                <span className="relative flex size-2 shrink-0">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-60 u-background-color-warning-500" />
                  <span className="relative inline-flex rounded-full size-2 u-background-color-warning-500" />
                </span>
              </li>
              <li className="flex items-center gap-3 p-2 rounded-xl is-interactive">
                <span className="grid place-items-center size-9 rounded-full shrink-0 text-[var(--color-success-600)] hotel-timeline-icon-gradient-success">
                  <i className="icon-wine text-[16px]" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[11.5px] font-semibold leading-snug">
                    Suite 1601 · Nightcap &amp; cheese board
                  </span>
                  <span className="block text-[10px] u-color-text-tertiary">Requested 18 min ago</span>
                </span>
                <span className="badge-soft badge-success shrink-0 !text-[9.5px]">تحویل‌شده</span>
              </li>
            </ul>
          </div>
        </div>
        {/* ============ Housekeeping Command Center + Guest Experience / VIP & Loyalty ============ */}
        <div className="bento-grid">
          {/* Housekeeping Command Center — roster + workload concept */}
          <div className="surface-card is-interactive col-span-12 lg:col-span-6 p-5 lg:p-6 animate-rise-in">
            <div className="flex items-center justify-between gap-3 mb-1">
              <h2 className="font-display font-bold text-[15px]">Housekeeping Command Center</h2>
              <span className="badge-soft badge-success">14 on duty</span>
            </div>
            <div className="flex items-center gap-3 mb-4 text-[10.5px] u-color-text-tertiary">
              <span className="flex items-center gap-1">
                <span className="size-1.5 rounded-full u-background-color-success-500" />9 available
              </span>
              <span className="flex items-center gap-1">
                <span className="size-1.5 rounded-full u-background-color-warning-500" />4 turning a room
              </span>
              <span className="flex items-center gap-1">
                <span className="size-1.5 rounded-full u-background-color-neutral-400" />1 on break
              </span>
            </div>
            <ul className="space-y-1">
              <li className="flex items-center gap-3 p-1.5 rounded-lg is-interactive">
                <span className="relative shrink-0">
                  <ImageWithBasePath
                    src="assets/img/avatar/avatar-05.jpg"
                    className="size-9 rounded-full object-cover"
                    alt="Aisha M."
                  />
                  <span className="absolute -bottom-0.5 -end-0.5 size-2.5 rounded-full border-2 u-background-color-success-500_border-color-surface-raised" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-center gap-1.5">
                    <span className="text-[12px] font-semibold truncate">Aisha M.</span>
                    <span className="text-[9.5px] u-color-text-tertiary">Floor 3</span>
                  </span>
                  <span className="flex items-center gap-1.5 mt-1">
                    <span className="flex-1 h-1 rounded-full overflow-hidden u-background-surface-sunken">
                      <span className="block h-full rounded-full u-width-70_background-color-success-500" />
                    </span>
                    <span className="text-[9px] font-semibold shrink-0 u-color-text-tertiary">7/10 rooms</span>
                  </span>
                </span>
                <span className="badge-soft badge-success !text-[9px] shrink-0">در دسترس</span>
              </li>
              <li className="flex items-center gap-3 p-1.5 rounded-lg is-interactive">
                <span className="relative shrink-0">
                  <ImageWithBasePath
                    src="assets/img/avatar/avatar-06.jpg"
                    className="size-9 rounded-full object-cover"
                    alt="Elena V."
                  />
                  <span className="absolute -bottom-0.5 -end-0.5 size-2.5 rounded-full border-2 u-background-color-success-500_border-color-surface-raised" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-center gap-1.5">
                    <span className="text-[12px] font-semibold truncate">Elena V.</span>
                    <span className="text-[9.5px] u-color-text-tertiary">Floor 5</span>
                  </span>
                  <span className="flex items-center gap-1.5 mt-1">
                    <span className="flex-1 h-1 rounded-full overflow-hidden u-background-surface-sunken">
                      <span className="block h-full rounded-full w-[85%] bg-[var(--color-success-500)]" />
                    </span>
                    <span className="text-[9px] font-semibold shrink-0 u-color-text-tertiary">6/7 rooms</span>
                  </span>
                </span>
                <span className="badge-soft badge-success !text-[9px] shrink-0">در دسترس</span>
              </li>
              <li className="flex items-center gap-3 p-1.5 rounded-lg is-interactive bg-[color-mix(in_oklab,var(--color-warning-500)_6%,transparent)]">
                <span className="relative shrink-0">
                  <ImageWithBasePath
                    src="assets/img/avatar/avatar-13.jpg"
                    className="size-9 rounded-full object-cover"
                    alt="Carlos R."
                  />
                  <span className="absolute -bottom-0.5 -end-0.5 size-2.5 rounded-full border-2 u-background-color-warning-500_border-color-surface-raised" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-center gap-1.5">
                    <span className="text-[12px] font-semibold truncate">Carlos R.</span>
                    <span className="text-[9.5px] u-color-text-tertiary">Room 309 · Turnover</span>
                  </span>
                  <span className="flex items-center gap-1.5 mt-1">
                    <span className="flex-1 h-1 rounded-full overflow-hidden u-background-surface-sunken">
                      <span className="block h-full rounded-full w-[45%] bg-[var(--color-warning-500)]" />
                    </span>
                    <span className="text-[9px] font-semibold shrink-0 u-color-text-tertiary">4/9 rooms</span>
                  </span>
                </span>
                <span className="badge-soft badge-warning !text-[9px] shrink-0">In room</span>
              </li>
              <li className="flex items-center gap-3 p-1.5 rounded-lg is-interactive">
                <span className="relative shrink-0">
                  <ImageWithBasePath
                    src="assets/img/avatar/avatar-20.jpg"
                    className="size-9 rounded-full object-cover"
                    alt="Nadia P."
                  />
                  <span className="absolute -bottom-0.5 -end-0.5 size-2.5 rounded-full border-2 u-background-color-success-500_border-color-surface-raised" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-center gap-1.5">
                    <span className="text-[12px] font-semibold truncate">Nadia P.</span>
                    <span className="text-[9.5px] u-color-text-tertiary">Suites</span>
                  </span>
                  <span className="flex items-center gap-1.5 mt-1">
                    <span className="flex-1 h-1 rounded-full overflow-hidden u-background-surface-sunken">
                      <span className="block h-full rounded-full u-width-100_background-color-success-500" />
                    </span>
                    <span className="text-[9px] font-semibold shrink-0 u-color-text-tertiary">5/5 rooms</span>
                  </span>
                </span>
                <span className="badge-soft badge-success !text-[9px] shrink-0">در دسترس</span>
              </li>
              <li className="flex items-center gap-3 p-1.5 rounded-lg is-interactive opacity-[0.65]">
                <span className="relative shrink-0">
                  <ImageWithBasePath
                    src="assets/img/avatar/avatar-16.jpg"
                    className="size-9 rounded-full object-cover grayscale"
                    alt="Tomas S."
                  />
                  <span className="absolute -bottom-0.5 -end-0.5 size-2.5 rounded-full border-2 u-background-color-neutral-400_border-color-surface-raised" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-center gap-1.5">
                    <span className="text-[12px] font-semibold truncate">Tomas S.</span>
                    <span className="text-[9.5px] u-color-text-tertiary">Back at 3:15 PM</span>
                  </span>
                  <span className="flex items-center gap-1.5 mt-1">
                    <span className="flex-1 h-1 rounded-full overflow-hidden u-background-surface-sunken">
                      <span className="block h-full rounded-full w-[55%] bg-[var(--color-neutral-400)]" />
                    </span>
                    <span className="text-[9px] font-semibold shrink-0 u-color-text-tertiary">5/9 rooms</span>
                  </span>
                </span>
                <span className="badge-soft badge-neutral !text-[9px] shrink-0">On break</span>
              </li>
            </ul>
          </div>
          {/* Guest Experience / VIP & Loyalty */}
          <div className="surface-card is-interactive col-span-12 lg:col-span-6 p-5 lg:p-6 animate-rise-in">
            <div className="flex items-center justify-between gap-3 mb-4">
              <h2 className="font-display font-bold text-[15px]">Guest Experience · VIP &amp; Loyalty</h2>
              <Link to="#" className="text-[11.5px] font-semibold u-color-color-primary-600">
                All guests
              </Link>
            </div>
            <ul className="space-y-1 -mx-1.5">
              <li
                className="flex items-center gap-3 px-1.5 py-2 rounded-lg hover:bg-[var(--surface-sunken)] cursor-pointer"
                tabIndex={0}
                aria-label={`View guest profile: ${guests[0].name}`}
                onClick={() => setSelectedGuest(guests[0])}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    setSelectedGuest(guests[0]);
                  }
                }}
              >
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-14.jpg"
                  alt="Eleanor Blackwood"
                  className="size-8 rounded-full object-cover shrink-0"
                />
                <span className="min-w-0 flex-1">
                  <span className="block text-[12px] font-semibold truncate">Eleanor Blackwood</span>
                  <span className="block text-[10.5px] u-color-text-tertiary">Suite 1204 · Diamond, 14 stays</span>
                </span>
                <span className="badge-soft badge-warning">Diamond</span>
              </li>
              <li
                className="flex items-center gap-3 px-1.5 py-2 rounded-lg hover:bg-[var(--surface-sunken)] cursor-pointer"
                tabIndex={0}
                aria-label={`View guest profile: ${guests[1].name}`}
                onClick={() => setSelectedGuest(guests[1])}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    setSelectedGuest(guests[1]);
                  }
                }}
              >
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-19.jpg"
                  alt="Ravi Thakur"
                  className="size-8 rounded-full object-cover shrink-0"
                />
                <span className="min-w-0 flex-1">
                  <span className="block text-[12px] font-semibold truncate">Ravi Thakur</span>
                  <span className="block text-[10.5px] u-color-text-tertiary">Suite 812 · Platinum, 6 stays</span>
                </span>
                <span className="badge-soft badge-warning">Platinum</span>
              </li>
              <li
                className="flex items-center gap-3 px-1.5 py-2 rounded-lg hover:bg-[var(--surface-sunken)] cursor-pointer"
                tabIndex={0}
                aria-label={`View guest profile: ${guests[2].name}`}
                onClick={() => setSelectedGuest(guests[2])}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    setSelectedGuest(guests[2]);
                  }
                }}
              >
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-04.jpg"
                  alt="Margaux Fontaine"
                  className="size-8 rounded-full object-cover shrink-0"
                />
                <span className="min-w-0 flex-1">
                  <span className="block text-[12px] font-semibold truncate">Margaux Fontaine</span>
                  <span className="block text-[10.5px] u-color-text-tertiary">Penthouse · Diamond, 9 stays</span>
                </span>
                <span className="badge-soft badge-warning">Diamond</span>
              </li>
              <li
                className="flex items-center gap-3 px-1.5 py-2 rounded-lg hover:bg-[var(--surface-sunken)] cursor-pointer"
                tabIndex={0}
                aria-label={`View guest profile: ${guests[3].name}`}
                onClick={() => setSelectedGuest(guests[3])}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    setSelectedGuest(guests[3]);
                  }
                }}
              >
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-11.jpg"
                  alt="James Kowalski"
                  className="size-8 rounded-full object-cover shrink-0"
                />
                <span className="min-w-0 flex-1">
                  <span className="block text-[12px] font-semibold truncate">James Kowalski</span>
                  <span className="block text-[10.5px] u-color-text-tertiary">Suite 1601 · Gold, corporate</span>
                </span>
                <span className="badge-soft badge-neutral">Gold</span>
              </li>
              <li
                className="flex items-center gap-3 px-1.5 py-2 rounded-lg hover:bg-[var(--surface-sunken)] cursor-pointer"
                tabIndex={0}
                aria-label={`View guest profile: ${guests[4].name}`}
                onClick={() => setSelectedGuest(guests[4])}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    setSelectedGuest(guests[4]);
                  }
                }}
              >
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-03.jpg"
                  alt="Harriet Blackwood"
                  className="size-8 rounded-full object-cover shrink-0"
                />
                <span className="min-w-0 flex-1">
                  <span className="block text-[12px] font-semibold truncate">Harriet Blackwood</span>
                  <span className="block text-[10.5px] u-color-text-tertiary">Suite 1204 · Platinum, repeat</span>
                </span>
                <span className="badge-soft badge-warning">Platinum</span>
              </li>
            </ul>
          </div>
        </div>
        {/* ============ Restaurant + Spa + Events ============ */}
        <div className="bento-grid">
          {/* Restaurant & Dining */}
          <div className="surface-card is-interactive col-span-12 sm:col-span-6 lg:col-span-4 p-5 lg:p-6 animate-rise-in">
            <div className="flex items-center justify-between gap-3 mb-3">
              <h2 className="font-display font-bold text-[14px] flex items-center gap-1.5">
                <i className="icon-utensils text-[13px]" />
                Restaurant &amp; Dining
              </h2>
              <span className="badge-soft badge-neutral">32 covers</span>
            </div>
            <div className="grid grid-cols-2 gap-2 mb-3">
              <div className="rounded-lg p-2.5 u-background-surface-sunken">
                <p className="text-[9.5px] uppercase tracking-wide u-color-text-tertiary">درآمد امروز</p>
                <p className="font-display font-bold text-[15px] mt-0.5 counter-up">$18.4K</p>
              </div>
              <div className="rounded-lg p-2.5 u-background-surface-sunken">
                <p className="text-[9.5px] uppercase tracking-wide u-color-text-tertiary">Waitlist</p>
                <p className="font-display font-bold text-[15px] mt-0.5">1 party</p>
              </div>
            </div>
            <ul className="space-y-2 text-[11.5px]">
              <li className="flex items-center justify-between py-2">
                <span>
                  <strong>6:30 PM</strong> · Thakur party (2)
                </span>
                <span className="badge-soft badge-success !text-[9.5px]">تأییدشده</span>
              </li>
              <li className="flex items-center justify-between py-2">
                <span>
                  <strong>7:15 PM</strong> · Nowak party (2)
                </span>
                <span className="badge-soft badge-warning !text-[9.5px]">Waitlist</span>
              </li>
              <li className="flex items-center justify-between py-2">
                <span>
                  <strong>8:00 PM</strong> · Blackwood party (6)
                </span>
                <span className="badge-soft badge-success !text-[9.5px]">تأییدشده</span>
              </li>
            </ul>
          </div>
          {/* Spa & Wellness */}
          <div className="surface-card is-interactive col-span-12 sm:col-span-6 lg:col-span-4 p-5 lg:p-6 animate-rise-in">
            <div className="flex items-center justify-between gap-3 mb-3">
              <h2 className="font-display font-bold text-[14px] flex items-center gap-1.5">
                <i className="icon-heart text-[13px]" />
                Serenity
              </h2>
              <span className="badge-soft badge-neutral">11 bookings</span>
            </div>
            <div className="grid grid-cols-2 gap-2 mb-3">
              <div className="rounded-lg p-2.5 u-background-surface-sunken">
                <p className="text-[9.5px] uppercase tracking-wide u-color-text-tertiary">درآمد امروز</p>
                <p className="font-display font-bold text-[15px] mt-0.5 counter-up">$4.6K</p>
              </div>
              <div className="rounded-lg p-2.5 u-background-surface-sunken">
                <p className="text-[9.5px] uppercase tracking-wide u-color-text-tertiary">بهره‌برداری</p>
                <p className="font-display font-bold text-[15px] mt-0.5 counter-up">78%</p>
              </div>
            </div>
            <ul className="space-y-2 text-[11.5px]">
              <li className="flex items-center justify-between py-2">
                <span>
                  <strong>1:30 PM</strong> · Couples massage
                </span>
                <span className="badge-soft badge-success !text-[9.5px]">انجام‌شده</span>
              </li>
              <li className="flex items-center justify-between py-2">
                <span>
                  <strong>3:00 PM</strong> · Facial — Blackwood
                </span>
                <span className="badge-soft badge-info !text-[9.5px]">In session</span>
              </li>
              <li className="flex items-center justify-between py-2">
                <span>
                  <strong>5:30 PM</strong> · Hot stone — Petrov
                </span>
                <span className="badge-soft badge-neutral !text-[9.5px]">پیش‌رو</span>
              </li>
            </ul>
          </div>
          {/* Events & Banquets */}
          <div className="surface-card is-interactive col-span-12 lg:col-span-4 p-5 lg:p-6 animate-rise-in">
            <div className="flex items-center justify-between gap-3 mb-3">
              <h2 className="font-display font-bold text-[14px] flex items-center gap-1.5">
                <i className="icon-calendar-days text-[13px]" />
                Events &amp; Banquets
              </h2>
              <span className="badge-soft badge-neutral">3 today</span>
            </div>
            <div className="grid grid-cols-2 gap-2 mb-3">
              <div className="rounded-lg p-2.5 u-background-surface-sunken">
                <p className="text-[9.5px] uppercase tracking-wide u-color-text-tertiary">درآمد امروز</p>
                <p className="font-display font-bold text-[15px] mt-0.5 counter-up">$12.9K</p>
              </div>
              <div className="rounded-lg p-2.5 u-background-surface-sunken">
                <p className="text-[9.5px] uppercase tracking-wide u-color-text-tertiary">Guests hosted</p>
                <p className="font-display font-bold text-[15px] mt-0.5 counter-up">240</p>
              </div>
            </div>
            <ul className="space-y-2 text-[11.5px]">
              <li className="flex items-center justify-between py-2">
                <span>
                  <strong>10 AM</strong> · Hanley–Chen Rehearsal
                </span>
                <span className="u-color-text-tertiary">Ballroom</span>
              </li>
              <li className="flex items-center justify-between py-2">
                <span>
                  <strong>1 PM</strong> · Vantage Corp. Summit
                </span>
                <span className="u-color-text-tertiary">Hall B</span>
              </li>
              <li className="flex items-center justify-between py-2">
                <span>
                  <strong>7 PM</strong> · Sommelier Tasting
                </span>
                <span className="u-color-text-tertiary">Terrace</span>
              </li>
            </ul>
          </div>
        </div>
        {/* ============ Revenue Intelligence ============ */}
        <div className="bento-grid">
          {/* Revenue Breakdown by Category */}
          <div className="surface-card is-interactive col-span-12 lg:col-span-7 p-5 lg:p-6 animate-rise-in">
            <div className="flex items-center justify-between gap-2 mb-2">
              <div>
                <h2 className="font-display font-bold text-[15px]">Revenue Intelligence · By Category</h2>
                <p className="text-[11px] mt-0.5 u-color-text-tertiary">
                  Today's revenue mix across all property outlets
                </p>
              </div>
              <span className="font-display font-bold text-[16px] counter-up">$55.8K</span>
            </div>
            <Chart type="bar" height={130} options={revenueBreakdownOptions} series={revenueBreakdownSeries} />
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 mt-2 text-[10.5px]">
              <span className="flex items-center gap-1.5">
                <span className="size-2.5 rounded-full shrink-0 u-background-color-warning-500" />
                Rooms · $19.9K
              </span>
              <span className="flex items-center gap-1.5">
                <span className="size-2.5 rounded-full shrink-0 u-background-color-success-500" />
                Restaurant · $18.4K
              </span>
              <span className="flex items-center gap-1.5">
                <span className="size-2.5 rounded-full shrink-0 u-background-color-accent-500" />
                Events · $12.9K
              </span>
              <span className="flex items-center gap-1.5">
                <span className="size-2.5 rounded-full shrink-0 u-background-color-info-500" />
                Spa · $4.6K
              </span>
              <span className="flex items-center gap-1.5">
                <span className="size-2.5 rounded-full shrink-0 u-background-color-neutral-400" />
                Other · $0.4K
              </span>
            </div>
            <p className="text-[10.5px] mt-3 pt-3 u-color-text-tertiary_border-top-1px-solid-border-subtle">
              Room revenue: <strong className="u-color-text-secondary">36%</strong> · Restaurant:{" "}
              <strong className="u-color-text-secondary">33%</strong> · Events:{" "}
              <strong className="u-color-text-secondary">23%</strong> · Spa &amp; other:{" "}
              <strong className="u-color-text-secondary">8%</strong> of today's total.
            </p>
          </div>
          {/* ADR vs RevPAR */}
          <div className="surface-card is-interactive col-span-12 lg:col-span-5 p-5 lg:p-6 animate-rise-in">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display font-bold text-[15px]">ADR vs. RevPAR</h2>
              <span className="badge-soft badge-success">
                <i className="icon-arrow-up-right text-[9px]" />
                +6.4% YoY
              </span>
            </div>
            <p className="text-[10.5px] font-semibold uppercase tracking-wide mb-2.5 u-color-text-tertiary">
              RevPAR by Room Category
            </p>
            <div className="space-y-2">
              <div className="flex items-center justify-between text-[12px] py-1.5 u-border-bottom-1px-solid-border-subtle">
                <span className="font-medium flex items-center gap-1.5">
                  <i className="icon-crown text-[11px] u-color-color-warning-500" />
                  Penthouse Suite
                </span>
                <span className="font-semibold">$1,842</span>
              </div>
              <div className="flex items-center justify-between text-[12px] py-1.5 u-border-bottom-1px-solid-border-subtle">
                <span className="font-medium flex items-center gap-1.5">
                  <i className="icon-gem text-[11px] u-color-color-primary-500" />
                  Ocean Suite
                </span>
                <span className="font-semibold">$986</span>
              </div>
              <div className="flex items-center justify-between text-[12px] py-1.5 u-border-bottom-1px-solid-border-subtle">
                <span className="font-medium flex items-center gap-1.5">
                  <i className="icon-bed text-[11px] u-color-color-info-500" />
                  Deluxe King
                </span>
                <span className="font-semibold">$612</span>
              </div>
              <div className="flex items-center justify-between text-[12px] py-1.5">
                <span className="font-medium flex items-center gap-1.5">
                  <i className="icon-square text-[11px] u-color-text-tertiary" />
                  Standard Queen
                </span>
                <span className="font-semibold">$294</span>
              </div>
            </div>
            <p className="text-[10.5px] mt-3.5 pt-3 u-color-text-tertiary_border-top-1px-solid-border-subtle">
              Penthouse and Ocean Suite lead RevPAR growth this week — up{" "}
              <strong className="u-color-color-success-600">9.2%</strong> and{" "}
              <strong className="u-color-color-success-600">5.8%</strong> respectively on VIP demand.
            </p>
          </div>
        </div>
        {/* ============ Hotel Activity Timeline + Today's Arrivals/Departures/Weather/Quick Actions ============ */}
        <div className="bento-grid">
          {/* Hotel Activity Timeline */}
          <div className="surface-card is-interactive col-span-12 lg:col-span-5 p-5 lg:p-6 animate-rise-in">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display font-bold text-[15px]">Hotel Activity Timeline</h2>
              <span className="badge-soft badge-info">زنده</span>
            </div>
            <ul className="space-y-0">
              <li className="flex gap-3">
                <span className="text-[11px] font-semibold w-14 shrink-0 pt-0.5 u-color-text-tertiary">2:42 PM</span>
                <div className="min-w-0 flex-1 pb-3.5 relative u-border-left-2px-solid-border-subtle_padding-left-12px">
                  <span className="absolute size-2 rounded-full -start-[5px] top-1 u-background-color-warning-500" />
                  <p className="text-[12px] font-semibold">VIP arrival flagged · Eleanor Blackwood</p>
                  <p className="text-[10.5px] u-color-text-tertiary">Suite 1204 · anniversary amenity prep underway</p>
                </div>
              </li>
              <li className="flex gap-3">
                <span className="text-[11px] font-semibold w-14 shrink-0 pt-0.5 u-color-text-tertiary">2:18 PM</span>
                <div className="min-w-0 flex-1 pb-3.5 relative u-border-left-2px-solid-border-subtle_padding-left-12px">
                  <span className="absolute size-2 rounded-full -start-[5px] top-1 u-background-color-success-500" />
                  <p className="text-[12px] font-semibold">Room 512 marked clean</p>
                  <p className="text-[10.5px] u-color-text-tertiary">Inspected and ready by Aisha M.</p>
                </div>
              </li>
              <li className="flex gap-3">
                <span className="text-[11px] font-semibold w-14 shrink-0 pt-0.5 u-color-text-tertiary">1:55 PM</span>
                <div className="min-w-0 flex-1 pb-3.5 relative u-border-left-2px-solid-border-subtle_padding-left-12px">
                  <span className="absolute size-2 rounded-full -start-[5px] top-1 u-background-color-info-500" />
                  <p className="text-[12px] font-semibold">Nadia Petrov checked in early</p>
                  <p className="text-[10.5px] u-color-text-tertiary">Room 512 · Deluxe King</p>
                </div>
              </li>
              <li className="flex gap-3">
                <span className="text-[11px] font-semibold w-14 shrink-0 pt-0.5 u-color-text-tertiary">1:30 PM</span>
                <div className="min-w-0 flex-1 pb-3.5 relative u-border-left-2px-solid-border-subtle_padding-left-12px">
                  <span className="absolute size-2 rounded-full -start-[5px] top-1 u-background-color-warning-500" />
                  <p className="text-[12px] font-semibold">New 5-star review submitted</p>
                  <p className="text-[10.5px] u-color-text-tertiary">Harriet Cole · "impeccable service"</p>
                </div>
              </li>
              <li className="flex gap-3">
                <span className="text-[11px] font-semibold w-14 shrink-0 pt-0.5 u-color-text-tertiary">12:47 PM</span>
                <div className="min-w-0 flex-1 pb-3.5 relative u-border-left-2px-solid-border-subtle_padding-left-12px">
                  <span className="absolute size-2 rounded-full -start-[5px] top-1 u-background-color-danger-500" />
                  <p className="text-[12px] font-semibold">Maintenance ticket opened</p>
                  <p className="text-[10.5px] u-color-text-tertiary">Room 405 · A/C unit not cooling</p>
                </div>
              </li>
            </ul>
          </div>
          {/* Today's Front Desk Flow + Quick Actions */}
          <div className="col-span-12 lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {/* Front Desk Flow — arrivals & departures merged, split-panel concept */}
            <div className="surface-card is-interactive animate-rise-in overflow-hidden">
              <div className="px-5 pt-5 flex items-center justify-between">
                <p className="text-[11px] font-semibold uppercase tracking-wide u-color-text-tertiary">
                  Front Desk Flow
                </p>
                <span className="badge-soft badge-info">امروز</span>
              </div>
              <div className="grid grid-cols-2 gap-3 p-5 pt-3">
                <div className="rounded-xl p-3.5 text-center u-background-color-mix-in-oklab-color-warning-500-8-surface-su">
                  <div className="relative mx-auto u-width-44px_height-44px">
                    <div className="absolute inset-0 rounded-full hotel-occupancy-ring-gradient-warning" />
                    <div className="absolute rounded-full grid place-items-center u-inset-4px_background-surface-raised">
                      <i className="icon-log-in text-[13px] u-color-color-warning-500" />
                    </div>
                  </div>
                  <p className="font-display font-bold text-[19px] mt-2 leading-tight counter-up">28</p>
                  <p className="text-[10px] font-semibold u-color-text-tertiary">Arrivals</p>
                  <p className="text-[9.5px] mt-0.5 u-color-color-success-600">6 VIP · 18 in</p>
                </div>
                <div className="rounded-xl p-3.5 text-center u-background-color-mix-in-oklab-color-primary-500-8-surface-su">
                  <div className="relative mx-auto u-width-44px_height-44px">
                    <div className="absolute inset-0 rounded-full hotel-occupancy-ring-gradient-primary" />
                    <div className="absolute rounded-full grid place-items-center u-inset-4px_background-surface-raised">
                      <i className="icon-log-out text-[13px] u-color-color-primary-500" />
                    </div>
                  </div>
                  <p className="font-display font-bold text-[19px] mt-2 leading-tight counter-up">22</p>
                  <p className="text-[10px] font-semibold u-color-text-tertiary">Departures</p>
                  <p className="text-[9.5px] mt-0.5 u-color-text-tertiary">4 late · 9 done</p>
                </div>
              </div>
              <div className="px-5 pb-4 space-y-2 text-[11px]">
                <div className="flex items-center justify-between py-1.5 border-t-[1px_solid_var(--border-subtle)] pt-[10px]">
                  <span className="u-color-text-tertiary">Avg. check-in time</span>
                  <span className="font-semibold">3m 40s</span>
                </div>
                <div className="flex items-center justify-between py-1.5 u-border-top-1px-solid-border-subtle">
                  <span className="u-color-text-tertiary">Front desk staff</span>
                  <span className="font-semibold">next change 6 PM</span>
                </div>
                <div className="flex items-center justify-between py-1.5 u-border-top-1px-solid-border-subtle">
                  <span className="u-color-text-tertiary">Current occupancy</span>
                  <span className="font-semibold">82% · 175 / 214 rooms</span>
                </div>
              </div>
            </div>
            {/* Quick Actions — icon-tile grid concept */}
            <div className="surface-card is-interactive p-5 animate-rise-in">
              <p className="text-[11px] font-semibold uppercase tracking-wide mb-3 u-color-text-tertiary">
                Quick Actions
              </p>
              <div className="grid grid-cols-2 gap-2.5">
                <Link
                  to={all_routes.reservationAdd}
                  className="is-interactive rounded-xl p-3 flex flex-col items-start gap-2 u-background-surface-sunken"
                >
                  <span className="grid place-items-center size-8 rounded-lg badge-solid-primary">
                    <i className="icon-user-plus text-[13px]" />
                  </span>
                  <span className="text-[11px] font-semibold text-left leading-tight">رزرو جدید</span>
                </Link>
                <Link
                  to={all_routes.guestAdd}
                  className="is-interactive rounded-xl p-3 flex flex-col items-start gap-2 u-background-surface-sunken"
                >
                  <span className="grid place-items-center size-8 rounded-lg badge-solid-warning">
                    <i className="icon-user-check text-[13px]" />
                  </span>
                  <span className="text-[11px] font-semibold text-left leading-tight">Check-In Guest</span>
                </Link>
                <Link
                  to={all_routes.roomExplorer}
                  className="is-interactive rounded-xl p-3 flex flex-col items-start gap-2 u-background-surface-sunken"
                >
                  <span className="grid place-items-center size-8 rounded-lg badge-solid-accent">
                    <i className="icon-log-out text-[13px]" />
                  </span>
                  <span className="text-[11px] font-semibold text-left leading-tight">Check-Out Guest</span>
                </Link>
                <Link
                  to={all_routes.taskAdd}
                  className="is-interactive rounded-xl p-3 flex flex-col items-start gap-2 u-background-surface-sunken"
                >
                  <span className="grid place-items-center size-8 rounded-lg badge-solid-danger">
                    <i className="icon-wrench text-[13px]" />
                  </span>
                  <span className="text-[11px] font-semibold text-left leading-tight">Log Maintenance</span>
                </Link>
                <Link
                  to={all_routes.orderWorkspace}
                  className="is-interactive rounded-xl p-3 flex flex-col items-start gap-2 u-background-surface-sunken"
                >
                  <span className="grid place-items-center size-8 rounded-lg badge-solid-info">
                    <i className="icon-bell text-[13px]" />
                  </span>
                  <span className="text-[11px] font-semibold text-left leading-tight">Room Service Order</span>
                </Link>
                <Link
                  to={all_routes.housekeepingTaskAdd}
                  className="is-interactive rounded-xl p-3 flex flex-col items-start gap-2 u-background-surface-sunken"
                >
                  <span className="grid place-items-center size-8 rounded-lg badge-solid-success">
                    <i className="icon-sparkles text-[13px]" />
                  </span>
                  <span className="text-[11px] font-semibold text-left leading-tight">Assign Housekeeper</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>
      <HotelManagementModal
        copilotOpen={copilotOpen}
        onCopilotClose={() => setCopilotOpen(false)}
        guest={selectedGuest}
        onGuestClose={() => setSelectedGuest(null)}
      />
    </>
  );
};

export default HotelManagement;
