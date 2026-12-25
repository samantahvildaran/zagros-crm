import { useState } from "react";
import Chart from "react-apexcharts";
import { Link } from "react-router-dom";
import Breadcrumb from "../../components/breadcrumb/breadcrumb";
import { useChartPalette } from "../../hooks/useChartPalette";
import { all_routes } from "../../routes/all_routes";
import {
  bookingTrendOptions,
  bookingTrendSeries,
  journeyStageOptions,
  journeyStageSeries,
  kpiSparklineOptions,
  kpiSparklines,
  signalGaugeOptions,
  signalGauges,
} from "./charts/travelBookingCharts";
import TravelBookingModal, { type TripDetail } from "./modal/travelBookingModal";
import { trips } from "./travelBookingTrips";

const TravelBooking = () => {
  const palette = useChartPalette();
  const [copilotOpen, setCopilotOpen] = useState(false);
  const [selectedTrip, setSelectedTrip] = useState<TripDetail | null>(null);

  return (
    <>
      <Breadcrumb title="Travel Booking" />
      <main className="p-4 lg:p-6 space-y-6 max-w-full mx-auto w-full">
        {/* ============ Hero: Title + Toolbar + Filters ============ */}
        <div className="rounded-2xl relative overflow-hidden animate-rise-in bg-[radial-gradient(140%_160%_at_0%_0%,color-mix(in_oklab,var(--color-primary-500)_14%,var(--surface-card))_0%,var(--surface-card)_55%)]">
          <div className="absolute -top-24 -end-20 size-72 rounded-full pointer-events-none bg-[radial-gradient(circle,color-mix(in_oklab,var(--color-info-500)_22%,transparent),transparent_70%)]" />
          <div className="relative">
            <span className="badge-soft badge-info mb-2">
              <i className="icon-globe text-[10px]" />
              &nbsp;Global Travel Commerce Platform
            </span>
            <h1 className="font-display font-extrabold text-[23px] leading-tight">
              Global Travel Booking Command Center
            </h1>
          </div>
        </div>
        {/* ============ Executive KPI Board ============ */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-display font-bold text-[15px]">Executive KPI Board</h2>
            <span className="text-[11px] u-color-text-tertiary">6 metrics · updated live</span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {/* KPI 1 */}
            <div className="surface-card is-interactive rounded-2xl p-3.5 animate-rise-in">
              <div className="flex items-center justify-between">
                <span className="grid place-items-center size-8 rounded-lg badge-solid-primary">
                  <i className="icon-ticket text-[13px]" />
                </span>
                <span className="badge-soft badge-success !text-[9px]">+12%</span>
              </div>
              <p className="text-[9.5px] mt-2 u-color-text-tertiary">Total Bookings</p>
              <p className="font-display font-bold text-[16px] mt-0.5 counter-up">18,406</p>
              <div className="mt-1 u-height-28px">
                <Chart
                  type="area"
                  height={28}
                  options={kpiSparklineOptions(kpiSparklines[0].color)}
                  series={[{ data: kpiSparklines[0].data }]}
                />
              </div>
            </div>
            {/* KPI 2 */}
            <div className="surface-card is-interactive rounded-2xl p-3.5 animate-rise-in">
              <div className="flex items-center justify-between">
                <span className="grid place-items-center size-8 rounded-lg badge-solid-info">
                  <i className="icon-plane text-[13px]" />
                </span>
                <span className="badge-soft badge-success !text-[9px]">+8%</span>
              </div>
              <p className="text-[9.5px] mt-2 u-color-text-tertiary">Flight Reservations</p>
              <p className="font-display font-bold text-[16px] mt-0.5 counter-up">7,214</p>
              <div className="mt-1 u-height-28px">
                <Chart
                  type="area"
                  height={28}
                  options={kpiSparklineOptions(kpiSparklines[1].color)}
                  series={[{ data: kpiSparklines[1].data }]}
                />
              </div>
            </div>
            {/* KPI 3 */}
            <div className="surface-card is-interactive rounded-2xl p-3.5 animate-rise-in">
              <div className="flex items-center justify-between">
                <span className="grid place-items-center size-8 rounded-lg badge-solid-accent">
                  <i className="icon-hotel text-[13px]" />
                </span>
                <span className="badge-soft badge-success !text-[9px]">+15%</span>
              </div>
              <p className="text-[9.5px] mt-2 u-color-text-tertiary">Hotel Reservations</p>
              <p className="font-display font-bold text-[16px] mt-0.5 counter-up">5,890</p>
              <div className="mt-1 u-height-28px">
                <Chart
                  type="area"
                  height={28}
                  options={kpiSparklineOptions(kpiSparklines[2].color)}
                  series={[{ data: kpiSparklines[2].data }]}
                />
              </div>
            </div>
            {/* KPI 4 */}
            <div className="surface-card is-interactive rounded-2xl p-3.5 animate-rise-in">
              <div className="flex items-center justify-between">
                <span className="grid place-items-center size-8 rounded-lg badge-solid-warning">
                  <i className="icon-palmtree text-[13px]" />
                </span>
                <span className="badge-soft badge-success !text-[9px]">+21%</span>
              </div>
              <p className="text-[9.5px] mt-2 u-color-text-tertiary">Holiday Packages</p>
              <p className="font-display font-bold text-[16px] mt-0.5 counter-up">2,148</p>
              <div className="mt-1 u-height-28px">
                <Chart
                  type="area"
                  height={28}
                  options={kpiSparklineOptions(kpiSparklines[3].color)}
                  series={[{ data: kpiSparklines[3].data }]}
                />
              </div>
            </div>
            {/* KPI 5 */}
            <div className="surface-card is-interactive rounded-2xl p-3.5 animate-rise-in">
              <div className="flex items-center justify-between">
                <span className="grid place-items-center size-8 rounded-lg badge-solid-success">
                  <i className="icon-car text-[13px]" />
                </span>
                <span className="badge-soft badge-danger !text-[9px]">-3%</span>
              </div>
              <p className="text-[9.5px] mt-2 u-color-text-tertiary">Car Rentals</p>
              <p className="font-display font-bold text-[16px] mt-0.5 counter-up">1,362</p>
              <div className="mt-1 u-height-28px">
                <Chart
                  type="area"
                  height={28}
                  options={kpiSparklineOptions(kpiSparklines[4].color)}
                  series={[{ data: kpiSparklines[4].data }]}
                />
              </div>
            </div>
            {/* KPI 6 */}
            <div className="surface-card is-interactive rounded-2xl p-3.5 animate-rise-in">
              <div className="flex items-center justify-between">
                <span className="grid place-items-center size-8 rounded-lg badge-solid-info">
                  <i className="icon-ship text-[13px]" />
                </span>
                <span className="badge-soft badge-success !text-[9px]">+6%</span>
              </div>
              <p className="text-[9.5px] mt-2 u-color-text-tertiary">Cruise Bookings</p>
              <p className="font-display font-bold text-[16px] mt-0.5 counter-up">418</p>
              <div className="mt-1 u-height-28px">
                <Chart
                  type="area"
                  height={28}
                  options={kpiSparklineOptions(kpiSparklines[5].color)}
                  series={[{ data: kpiSparklines[5].data }]}
                />
              </div>
            </div>
          </div>
        </div>
        {/* ============ Executive Travel Intelligence (Hero Analytics) ============ */}
        <div className="surface-card p-5 lg:p-6 animate-rise-in">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div>
              <h2 className="font-display font-bold text-[15px]">Executive Travel Intelligence</h2>
              <p className="text-[11.5px] mt-0.5 u-color-text-tertiary">
                Real-time performance across every travel vertical
              </p>
            </div>
            <div className="flex items-center gap-2.5 rounded-xl px-3.5 py-2 bg-[radial-gradient(120%_140%_at_100%_0%,#0f3a5f_0%,#0a2540_60%)] text-[#fff]">
              <span className="grid place-items-center size-8 rounded-lg shrink-0 u-background-rgb-255-255-255-0-15">
                <i className="icon-sparkles text-[14px]" />
              </span>
              <div>
                <p className="text-[9px] uppercase tracking-wide opacity-70 leading-none">AI Travel Score</p>
                <p className="font-display font-extrabold text-[16px] leading-tight mt-0.5 counter-up">
                  98 · Excellent
                </p>
              </div>
            </div>
          </div>
          <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 divide-x divide-[color:var(--border-subtle)]">
            <li className="px-3 first:ps-0">
              <p className="text-[9.5px] flex items-center gap-1 u-color-text-tertiary">
                <i className="icon-ticket text-[10px]" />
                Bookings Today
              </p>
              <p className="font-display font-bold text-[17px] mt-1 counter-up">4,812</p>
              <span className="text-[10px] font-semibold u-color-color-success-500">
                <i className="icon-arrow-up-right text-[8px]" />
                &nbsp;14.2%
              </span>
            </li>
            <li className="px-3">
              <p className="text-[9.5px] flex items-center gap-1 u-color-text-tertiary">
                <i className="icon-wallet text-[10px]" />
                Global Revenue
              </p>
              <p className="font-display font-bold text-[17px] mt-1 counter-up">$6.24M</p>
              <span className="text-[10px] font-semibold u-color-color-success-500">
                <i className="icon-arrow-up-right text-[8px]" />
                &nbsp;9.8%
              </span>
            </li>
            <li className="px-3">
              <p className="text-[9.5px] flex items-center gap-1 u-color-text-tertiary">
                <i className="icon-target text-[10px]" />
                نرخ تبدیل
              </p>
              <p className="font-display font-bold text-[17px] mt-1 counter-up">6.8%</p>
              <span className="text-[10px] font-semibold u-color-color-success-500">
                <i className="icon-arrow-up-right text-[8px]" />
                &nbsp;0.6pt
              </span>
            </li>
            <li className="px-3">
              <p className="text-[9.5px] flex items-center gap-1 u-color-text-tertiary">
                <i className="icon-credit-card text-[10px]" />
                Avg Booking Value
              </p>
              <p className="font-display font-bold text-[17px] mt-1 counter-up">$1,296</p>
              <span className="text-[10px] font-semibold u-color-color-danger-500">
                <i className="icon-arrow-down-right text-[8px]" />
                &nbsp;1.1%
              </span>
            </li>
            <li className="px-3">
              <p className="text-[9.5px] flex items-center gap-1 u-color-text-tertiary">
                <i className="icon-smile text-[10px]" />
                Traveler Satisfaction
              </p>
              <p className="font-display font-bold text-[17px] mt-1 counter-up">94.6%</p>
              <span className="text-[10px] font-semibold u-color-color-success-500">
                <i className="icon-arrow-up-right text-[8px]" />
                &nbsp;1.8pt
              </span>
            </li>
            <li className="px-3">
              <p className="text-[9.5px] flex items-center gap-1 u-color-text-tertiary">
                <i className="icon-ban text-[10px]" />
                Cancellation Rate
              </p>
              <p className="font-display font-bold text-[17px] mt-1 counter-up">3.2%</p>
              <span className="text-[10px] font-semibold u-color-color-success-500">
                <i className="icon-arrow-down-right text-[8px]" />
                &nbsp;0.4pt
              </span>
            </li>
          </ul>
          <div className="mt-4 pt-4 flex items-start gap-2.5 u-border-top-1px-solid-border-subtle">
            <span className="grid place-items-center size-7 rounded-lg shrink-0 bg-[color-mix(in_oklab,var(--color-primary-500)_15%,var(--surface-sunken))] text-[var(--color-primary-600)]">
              <i className="icon-sparkles text-[13px]" />
            </span>
            <p className="text-[11.5px] leading-relaxed u-color-text-secondary">
              <b>Global travel operations performing above target.</b> Booking success rate holds at 97.3% and supplier
              fulfillment is steady at 98.1%. Travel demand index is climbing across APAC ahead of Golden Week — AI
              recommends releasing 12% more inventory on JFK–NRT and LHR–SIN routes.
            </p>
          </div>
        </div>
        {/* ============ AI Travel Intelligence Center ============ */}
        <div className="surface-card p-5 lg:p-6 animate-rise-in">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div className="flex items-center gap-3">
              <span className="grid place-items-center size-9 rounded-lg shrink-0 badge-solid-primary">
                <i className="icon-brain-circuit text-[16px]" />
              </span>
              <div>
                <h2 className="font-display font-bold text-[15px]">AI Travel Intelligence Center</h2>
                <p className="text-[11.5px] mt-0.5 u-color-text-tertiary">
                  Demand forecasting, dynamic pricing &amp; behavior analysis · 96% confidence
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                className="btn btn-outline !text-[11.5px] !py-1.5"
                onClick={() => setCopilotOpen(true)}
              >
                Open AI Copilot
              </button>
              <button type="button" className="btn btn-ghost !text-[11.5px] !py-1.5">
                View full forecast
              </button>
            </div>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-5">
            <ul className=" divide-[color:var(--border-subtle)]">
              <li className="flex items-start gap-3 py-2.5 mb-0">
                <span className="grid place-items-center size-8 rounded-lg shrink-0 badge-solid-primary">
                  <i className="icon-trending-up text-[13px]" />
                </span>
                <span className="min-w-0">
                  <span className="block text-[12px] font-semibold">Demand Forecast</span>
                  <span className="block text-[11px] mt-0.5 u-color-text-tertiary">
                    APAC demand index +18% into Golden Week — add capacity on 4 routes.
                  </span>
                </span>
              </li>
              <li className="flex items-start gap-3 py-2.5 mb-0">
                <span className="grid place-items-center size-8 rounded-lg shrink-0 badge-solid-info">
                  <i className="icon-map-pin text-[13px]" />
                </span>
                <span className="min-w-0">
                  <span className="block text-[12px] font-semibold">Destination Popularity</span>
                  <span className="block text-[11px] mt-0.5 u-color-text-tertiary">
                    Lisbon &amp; Cape Town trending +26% search volume this week.
                  </span>
                </span>
              </li>
              <li className="flex items-start gap-3 py-2.5 mb-0">
                <span className="grid place-items-center size-8 rounded-lg shrink-0 badge-solid-accent">
                  <i className="icon-tag text-[13px]" />
                </span>
                <span className="min-w-0">
                  <span className="block text-[12px] font-semibold">Dynamic Pricing</span>
                  <span className="block text-[11px] mt-0.5 u-color-text-tertiary">
                    Lower JFK–LHR fares 4% Tue–Wed to capture soft demand window.
                  </span>
                </span>
              </li>
              <li className="flex items-start gap-3 py-2.5 mb-0">
                <span className="grid place-items-center size-8 rounded-lg shrink-0 badge-solid-danger">
                  <i className="icon-alert-triangle text-[13px]" />
                </span>
                <span className="min-w-0">
                  <span className="block text-[12px] font-semibold">Cancellation Risk</span>
                  <span className="block text-[11px] mt-0.5 u-color-text-tertiary">
                    40 Tokyo trips at risk from typhoon watch — offer flexible rebooking.
                  </span>
                </span>
              </li>
              <li className="flex items-start gap-3 py-2.5 mb-0">
                <span className="grid place-items-center size-8 rounded-lg shrink-0 badge-solid-success">
                  <i className="icon-layers text-[13px]" />
                </span>
                <span className="min-w-0">
                  <span className="block text-[12px] font-semibold">Upsell Opportunities</span>
                  <span className="block text-[11px] mt-0.5 u-color-text-tertiary">
                    1,204 economy travelers qualify for a business-class fare upgrade offer.
                  </span>
                </span>
              </li>
            </ul>
            {/* Cross-Sell & Supplier Signals */}
            <div className="w-full lg:w-64 shrink-0 rounded-2xl p-4 u-background-surface-sunken">
              <h3 className="text-[11.5px] font-semibold mb-3">Cross-Sell &amp; Supplier Signals</h3>
              <div className="grid grid-cols-2 gap-1">
                <div className="text-center">
                  <div className="u-height-90px">
                    <Chart
                      type="radialBar"
                      height={90}
                      options={signalGaugeOptions(palette, signalGauges.insurance)}
                      series={[signalGauges.insurance.value]}
                    />
                  </div>
                  <p className="text-[9.5px] -mt-2 u-color-text-tertiary">Insurance attach</p>
                </div>
                <div className="text-center">
                  <div className="u-height-90px">
                    <Chart
                      type="radialBar"
                      height={90}
                      options={signalGaugeOptions(palette, signalGauges.bundle)}
                      series={[signalGauges.bundle.value]}
                    />
                  </div>
                  <p className="text-[9.5px] -mt-2 u-color-text-tertiary">Bundle rate</p>
                </div>
                <div className="text-center">
                  <div className="u-height-90px">
                    <Chart
                      type="radialBar"
                      height={90}
                      options={signalGaugeOptions(palette, signalGauges.transfer)}
                      series={[signalGauges.transfer.value]}
                    />
                  </div>
                  <p className="text-[9.5px] -mt-2 u-color-text-tertiary">Transfer add-on</p>
                </div>
                <div className="text-center">
                  <div className="u-height-90px">
                    <Chart
                      type="radialBar"
                      height={90}
                      options={signalGaugeOptions(palette, signalGauges.supplier)}
                      series={[signalGauges.supplier.value]}
                    />
                  </div>
                  <p className="text-[9.5px] -mt-2 u-color-text-tertiary">Supplier score</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* ============ Live Booking Intelligence ============ */}
        <div className="bento-grid">
          <div className="surface-card is-interactive col-span-12 lg:col-span-7 p-5 lg:p-6 animate-rise-in">
            <div className="flex items-center justify-between mb-1">
              <h2 className="font-display font-bold text-[15px]">Live Booking Intelligence</h2>
              <span className="badge-soft badge-success">
                <span className="size-1.5 rounded-full bg-current animate-pulse" />
                &nbsp;Real-time feed
              </span>
            </div>
            <p className="text-[11.5px] mb-2 u-color-text-tertiary">Booking volume · last 14 days</p>
            {/* No fixed-height wrapper: with its legend and axis the chart is taller than 220px. */}
            <Chart type="area" height={220} options={bookingTrendOptions(palette)} series={bookingTrendSeries} />
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 mt-3">
              <div className="rounded-lg p-2 text-center u-background-surface-sunken">
                <p className="text-[9px] u-color-text-tertiary">New</p>
                <p className="font-display font-bold text-[13px]">842</p>
              </div>
              <div className="rounded-lg p-2 text-center u-background-surface-sunken">
                <p className="text-[9px] u-color-text-tertiary">در انتظار</p>
                <p className="font-display font-bold text-[13px]">214</p>
              </div>
              <div className="rounded-lg p-2 text-center u-background-surface-sunken">
                <p className="text-[9px] u-color-text-tertiary">تأییدشده</p>
                <p className="font-display font-bold text-[13px] u-color-color-success-500">3,690</p>
              </div>
              <div className="rounded-lg p-2 text-center u-background-surface-sunken">
                <p className="text-[9px] u-color-text-tertiary">لغوشده</p>
                <p className="font-display font-bold text-[13px] u-color-color-danger-500">66</p>
              </div>
              <div className="rounded-lg p-2 text-center u-background-surface-sunken">
                <p className="text-[9px] u-color-text-tertiary">بازپرداخت‌ها</p>
                <p className="font-display font-bold text-[13px]">28</p>
              </div>
              <div className="rounded-lg p-2 text-center u-background-surface-sunken">
                <p className="text-[9px] u-color-text-tertiary">Rescheduled</p>
                <p className="font-display font-bold text-[13px]">54</p>
              </div>
            </div>
          </div>
          {/* Booking Funnel */}
          <div className="surface-card is-interactive col-span-12 lg:col-span-5 p-5 lg:p-6 animate-rise-in">
            <h2 className="font-display font-bold text-[15px] mb-4">Booking Funnel</h2>
            <ol className="relative ms-3.5 space-y-4 u-border-inline-start-2px-solid-border-subtle">
              <li className="relative ps-5">
                <span className="absolute -start-[7px] top-0.5 size-3 rounded-full u-background-color-primary-500_box-shadow-0-0-0-3px-surface-ca" />
                <div className="flex items-center justify-between">
                  <span className="text-[12px] font-semibold">Trip Searches</span>
                  <span className="font-display font-bold text-[13px]">184,200</span>
                </div>
              </li>
              <li className="relative ps-5">
                <span className="absolute -start-[7px] top-0.5 size-3 rounded-full u-background-color-primary-500_box-shadow-0-0-0-3px-surface-ca" />
                <div className="flex items-center justify-between">
                  <span className="text-[12px] font-semibold">Itinerary Views</span>
                  <span className="font-display font-bold text-[13px]">92,640</span>
                </div>
                <span className="text-[10px] u-color-text-tertiary">50% of searches</span>
              </li>
              <li className="relative ps-5">
                <span className="absolute -start-[7px] top-0.5 size-3 rounded-full bg-[var(--color-info-500)] shadow-[0_0_0_3px_var(--surface-card)]" />
                <div className="flex items-center justify-between">
                  <span className="text-[12px] font-semibold">Cart / Wishlist</span>
                  <span className="font-display font-bold text-[13px]">41,860</span>
                </div>
                <span className="text-[10px] u-color-text-tertiary">45% of views</span>
              </li>
              <li className="relative ps-5">
                <span className="absolute -start-[7px] top-0.5 size-3 rounded-full bg-[var(--color-warning-500)] shadow-[0_0_0_3px_var(--surface-card)]" />
                <div className="flex items-center justify-between">
                  <span className="text-[12px] font-semibold">Checkout Started</span>
                  <span className="font-display font-bold text-[13px]">21,404</span>
                </div>
                <span className="text-[10px] u-color-text-tertiary">51% of cart</span>
              </li>
              <li className="relative ps-5">
                <span className="absolute -start-[7px] top-0.5 size-3 rounded-full animate-pulse u-background-color-success-500_box-shadow-0-0-0-3px-surface-ca" />
                <div className="flex items-center justify-between">
                  <span className="text-[12px] font-semibold">Booking Confirmed</span>
                  <span className="font-display font-bold text-[13px] u-color-color-success-500">18,406</span>
                </div>
                <span className="text-[10px] u-color-text-tertiary">86% of checkouts</span>
              </li>
            </ol>
            <div className="flex items-center justify-between mt-4 pt-3.5 text-[11.5px] u-border-top-1px-solid-border-subtle">
              <span className="u-color-text-tertiary">Online vs Offline</span>
              <span className="font-semibold">82% · 18%</span>
            </div>
          </div>
        </div>
        {/* ============ Flight + Hotel + Package Intelligence ============ */}
        <div className="bento-grid">
          {/* Flight Operations Intelligence */}
          <div className="surface-card is-interactive col-span-12 lg:col-span-4 p-5 lg:p-6 animate-rise-in">
            <div className="flex items-center justify-between mb-3.5">
              <h2 className="font-display font-bold text-[15px] flex items-center gap-2">
                <i className="icon-plane text-[14px]" />
                Flight Operations
              </h2>
              <span className="badge-soft badge-info">7,214 booked</span>
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              <div className="rounded-lg p-2.5 u-background-surface-sunken">
                <p className="text-[9.5px] u-color-text-tertiary">Domestic</p>
                <p className="font-display font-bold text-[14px] mt-0.5">2,940</p>
              </div>
              <div className="rounded-lg p-2.5 u-background-surface-sunken">
                <p className="text-[9.5px] u-color-text-tertiary">International</p>
                <p className="font-display font-bold text-[14px] mt-0.5">4,274</p>
              </div>
              <div className="rounded-lg p-2.5 u-background-surface-sunken">
                <p className="text-[9.5px] u-color-text-tertiary">به‌موقع</p>
                <p className="font-display font-bold text-[14px] mt-0.5 u-color-color-success-500">91.2%</p>
              </div>
              <div className="rounded-lg p-2.5 u-background-surface-sunken">
                <p className="text-[9.5px] u-color-text-tertiary">با تأخیر</p>
                <p className="font-display font-bold text-[14px] mt-0.5 u-color-color-warning-500">6.4%</p>
              </div>
              <div className="rounded-lg p-2.5 u-background-surface-sunken">
                <p className="text-[9.5px] u-color-text-tertiary">Avg Ticket</p>
                <p className="font-display font-bold text-[14px] mt-0.5">$486</p>
              </div>
              <div className="rounded-lg p-2.5 u-background-surface-sunken">
                <p className="text-[9.5px] u-color-text-tertiary">Seat Occupancy</p>
                <p className="font-display font-bold text-[14px] mt-0.5">83%</p>
              </div>
            </div>
            <p className="text-[10.5px] font-semibold mt-3.5 mb-1.5 u-color-text-tertiary">Top airlines by volume</p>
            <ul className="space-y-2">
              <li className="flex items-center justify-between text-[11.5px] py-1">
                <span>Delta Air Lines</span>
                <span className="font-semibold">1,842</span>
              </li>
              <li className="flex items-center justify-between text-[11.5px] py-1">
                <span>Emirates</span>
                <span className="font-semibold">1,214</span>
              </li>
              <li className="flex items-center justify-between text-[11.5px] py-1">
                <span>Singapore Airlines</span>
                <span className="font-semibold">960</span>
              </li>
            </ul>
          </div>
          {/* Hotel Booking Intelligence */}
          <div className="surface-card is-interactive col-span-12 lg:col-span-4 p-5 lg:p-6 animate-rise-in">
            <div className="flex items-center justify-between mb-3.5">
              <h2 className="font-display font-bold text-[15px] flex items-center gap-2">
                <i className="icon-hotel text-[14px]" />
                Hotel Intelligence
              </h2>
              <span className="badge-soft badge-info">5,890 booked</span>
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              <div className="rounded-lg p-2.5 u-background-surface-sunken">
                <p className="text-[9.5px] u-color-text-tertiary">ADR</p>
                <p className="font-display font-bold text-[14px] mt-0.5">$214</p>
              </div>
              <div className="rounded-lg p-2.5 u-background-surface-sunken">
                <p className="text-[9.5px] u-color-text-tertiary">RevPAR</p>
                <p className="font-display font-bold text-[14px] mt-0.5">$168</p>
              </div>
              <div className="rounded-lg p-2.5 u-background-surface-sunken">
                <p className="text-[9.5px] u-color-text-tertiary">Occupancy Fcst</p>
                <p className="font-display font-bold text-[14px] mt-0.5 u-color-color-success-500">78%</p>
              </div>
              <div className="rounded-lg p-2.5 u-background-surface-sunken">
                <p className="text-[9.5px] u-color-text-tertiary">Guest Rating</p>
                <p className="font-display font-bold text-[14px] mt-0.5">4.6★</p>
              </div>
              <div className="rounded-lg p-2.5 u-background-surface-sunken">
                <p className="text-[9.5px] u-color-text-tertiary">Resorts</p>
                <p className="font-display font-bold text-[14px] mt-0.5">1,204</p>
              </div>
              <div className="rounded-lg p-2.5 u-background-surface-sunken">
                <p className="text-[9.5px] u-color-text-tertiary">Vacation Rentals</p>
                <p className="font-display font-bold text-[14px] mt-0.5">862</p>
              </div>
            </div>
            <p className="text-[10.5px] font-semibold mt-3.5 mb-1.5 u-color-text-tertiary">Top hotel chains</p>
            <ul className="space-y-2">
              <li className="flex items-center justify-between text-[11.5px] py-1">
                <span>Marriott International</span>
                <span className="font-semibold">1,120</span>
              </li>
              <li className="flex items-center justify-between text-[11.5px] py-1">
                <span>Hilton Hotels</span>
                <span className="font-semibold">946</span>
              </li>
              <li className="flex items-center justify-between text-[11.5px] py-1">
                <span>Hyatt Group</span>
                <span className="font-semibold">704</span>
              </li>
            </ul>
          </div>
          {/* Holiday Package Analytics */}
          <div className="surface-card is-interactive col-span-12 lg:col-span-4 p-5 lg:p-6 animate-rise-in">
            <div className="flex items-center justify-between mb-3.5">
              <h2 className="font-display font-bold text-[15px] flex items-center gap-2">
                <i className="icon-palmtree text-[14px]" />
                Package Analytics
              </h2>
              <span className="badge-soft badge-info">2,148 sold</span>
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              <div className="rounded-lg p-2.5 u-background-surface-sunken">
                <p className="text-[9.5px] u-color-text-tertiary">Avg Value</p>
                <p className="font-display font-bold text-[14px] mt-0.5">$1,842</p>
              </div>
              <div className="rounded-lg p-2.5 u-background-surface-sunken">
                <p className="text-[9.5px] u-color-text-tertiary">Profitability</p>
                <p className="font-display font-bold text-[14px] mt-0.5 u-color-color-success-500">31%</p>
              </div>
              <div className="rounded-lg p-2.5 u-background-surface-sunken">
                <p className="text-[9.5px] u-color-text-tertiary">Honeymoon</p>
                <p className="font-display font-bold text-[14px] mt-0.5">412</p>
              </div>
              <div className="rounded-lg p-2.5 u-background-surface-sunken">
                <p className="text-[9.5px] u-color-text-tertiary">Family Tours</p>
                <p className="font-display font-bold text-[14px] mt-0.5">618</p>
              </div>
              <div className="rounded-lg p-2.5 u-background-surface-sunken">
                <p className="text-[9.5px] u-color-text-tertiary">Adventure</p>
                <p className="font-display font-bold text-[14px] mt-0.5">540</p>
              </div>
              <div className="rounded-lg p-2.5 u-background-surface-sunken">
                <p className="text-[9.5px] u-color-text-tertiary">Custom Itin.</p>
                <p className="font-display font-bold text-[14px] mt-0.5">284</p>
              </div>
            </div>
            <p className="text-[10.5px] font-semibold mt-3.5 mb-1.5 u-color-text-tertiary">Top packages</p>
            <ul className="space-y-2">
              <li className="flex items-center justify-between text-[11.5px] py-1">
                <span>Kyoto Trails</span>
                <span className="font-semibold">$2,140</span>
              </li>
              <li className="flex items-center justify-between text-[11.5px] py-1">
                <span>Amazon Eco Tour</span>
                <span className="font-semibold">$2,680</span>
              </li>
              <li className="flex items-center justify-between text-[11.5px] py-1">
                <span>Roman Heritage</span>
                <span className="font-semibold">$1,890</span>
              </li>
            </ul>
          </div>
        </div>
        {/* ============ Transportation + Customer Journey ============ */}
        <div className="bento-grid">
          {/* Transportation Analytics */}
          <div className="surface-card is-interactive col-span-12 lg:col-span-5 p-5 lg:p-6 animate-rise-in">
            <h2 className="font-display font-bold text-[15px] mb-3.5">Transportation Analytics</h2>
            <ul className="space-y-1 -mx-1.5">
              <li className="flex items-center gap-3 px-1.5 py-2 rounded-lg hover:bg-[var(--surface-sunken)]">
                <span className="grid place-items-center size-9 rounded-lg shrink-0 badge-solid-primary">
                  <i className="icon-car text-[16px]" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[12px] font-semibold truncate">Car Rentals</span>
                  <span className="block text-[10px] u-color-text-tertiary">1,362 active bookings</span>
                </span>
                <span className="font-semibold text-[12.5px] shrink-0">$284K</span>
              </li>
              <li className="flex items-center gap-3 px-1.5 py-2 rounded-lg hover:bg-[var(--surface-sunken)]">
                <span className="grid place-items-center size-9 rounded-lg shrink-0 badge-solid-info">
                  <i className="icon-plane-landing text-[16px]" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[12px] font-semibold truncate">Airport Transfers</span>
                  <span className="block text-[10px] u-color-text-tertiary">3,940 rides scheduled</span>
                </span>
                <span className="font-semibold text-[12.5px] shrink-0">$196K</span>
              </li>
              <li className="flex items-center gap-3 px-1.5 py-2 rounded-lg hover:bg-[var(--surface-sunken)]">
                <span className="grid place-items-center size-9 rounded-lg shrink-0 badge-solid-warning">
                  <i className="icon-train text-[16px]" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[12px] font-semibold truncate">Train Tickets</span>
                  <span className="block text-[10px] u-color-text-tertiary">2,108 tickets issued</span>
                </span>
                <span className="font-semibold text-[12.5px] shrink-0">$142K</span>
              </li>
              <li className="flex items-center gap-3 px-1.5 py-2 rounded-lg hover:bg-[var(--surface-sunken)]">
                <span className="grid place-items-center size-9 rounded-lg shrink-0 badge-solid-success">
                  <i className="icon-ship text-[16px]" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[12px] font-semibold truncate">Cruise Bookings</span>
                  <span className="block text-[10px] u-color-text-tertiary">418 cabins reserved</span>
                </span>
                <span className="font-semibold text-[12.5px] shrink-0">$612K</span>
              </li>
              <li className="flex items-center gap-3 px-1.5 py-2 rounded-lg hover:bg-[var(--surface-sunken)]">
                <span className="grid place-items-center size-9 rounded-lg shrink-0 badge-solid-accent">
                  <i className="icon-bus text-[16px]" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[12px] font-semibold truncate">Bus Tickets</span>
                  <span className="block text-[10px] u-color-text-tertiary">1,486 tickets issued</span>
                </span>
                <span className="font-semibold text-[12.5px] shrink-0">$58K</span>
              </li>
            </ul>
          </div>
          {/* Customer Journey Intelligence */}
          <div className="surface-card is-interactive col-span-12 lg:col-span-7 p-5 lg:p-6 animate-rise-in">
            <h2 className="font-display font-bold text-[15px] mb-3.5">Customer Journey Intelligence</h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mb-4">
              <div className="rounded-lg p-2.5 text-center u-background-surface-sunken">
                <p className="text-[9.5px] u-color-text-tertiary">Website Visitors</p>
                <p className="font-display font-bold text-[14px] mt-0.5">612K</p>
              </div>
              <div className="rounded-lg p-2.5 text-center u-background-surface-sunken">
                <p className="text-[9.5px] u-color-text-tertiary">Trip Searches</p>
                <p className="font-display font-bold text-[14px] mt-0.5">184K</p>
              </div>
              <div className="rounded-lg p-2.5 text-center u-background-surface-sunken">
                <p className="text-[9.5px] u-color-text-tertiary">Wishlists</p>
                <p className="font-display font-bold text-[14px] mt-0.5">62K</p>
              </div>
              <div className="rounded-lg p-2.5 text-center u-background-surface-sunken">
                <p className="text-[9.5px] u-color-text-tertiary">Loyalty Members</p>
                <p className="font-display font-bold text-[14px] mt-0.5">28.4K</p>
              </div>
            </div>
            <div className="u-height-200px">
              <Chart type="bar" height={180} options={journeyStageOptions(palette)} series={journeyStageSeries} />
            </div>
          </div>
        </div>
        {/* ============ Operations Console: Marketing / Loyalty / Visa / Corporate / Sustainability / Fraud ============ */}
        <div className="surface-card p-5 lg:p-6 animate-rise-in">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display font-bold text-[15px]">Operations Console</h2>
            <span className="text-[11px] u-color-text-tertiary">6 domains · updated live</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
            {/* Marketing Analytics */}
            <div className="p-4 u-border-inline-end-1px-solid-border-subtle_border-bottom-1px">
              <h3 className="text-[12.5px] font-semibold flex items-center gap-1.5 mb-2.5">
                <i className="icon-megaphone text-[12px] u-color-color-primary-600" />
                Marketing Analytics
              </h3>
              <ul className="space-y-1.5">
                <li className="flex items-center justify-between text-[11.5px] py-1">
                  <span className="u-color-text-tertiary">Organic traffic</span>
                  <span className="font-semibold">42%</span>
                </li>
                <li className="flex items-center justify-between text-[11.5px] py-1">
                  <span className="u-color-text-tertiary">Paid traffic</span>
                  <span className="font-semibold">31%</span>
                </li>
                <li className="flex items-center justify-between text-[11.5px] py-1">
                  <span className="u-color-text-tertiary">Acquisition cost</span>
                  <span className="font-semibold">$24.60</span>
                </li>
                <li className="flex items-center justify-between text-[11.5px] py-1">
                  <span className="u-color-text-tertiary">Marketing ROI</span>
                  <span className="font-semibold u-color-color-success-500">4.8x</span>
                </li>
              </ul>
            </div>
            {/* Loyalty & Membership */}
            <div className="p-4 u-border-inline-end-1px-solid-border-subtle_border-bottom-1px">
              <h3 className="text-[12.5px] font-semibold flex items-center gap-1.5 mb-2.5">
                <i className="icon-gem text-[12px] u-color-color-info-600" />
                Loyalty &amp; Membership
              </h3>
              <ul className="space-y-1.5">
                <li className="flex items-center justify-between text-[11.5px] py-1">
                  <span className="u-color-text-tertiary">Premium members</span>
                  <span className="font-semibold">6,240</span>
                </li>
                <li className="flex items-center justify-between text-[11.5px] py-1">
                  <span className="u-color-text-tertiary">Tier upgrades (30d)</span>
                  <span className="font-semibold">842</span>
                </li>
                <li className="flex items-center justify-between text-[11.5px] py-1">
                  <span className="u-color-text-tertiary">Retention rate</span>
                  <span className="font-semibold u-color-color-success-500">88%</span>
                </li>
                <li className="flex items-center justify-between text-[11.5px] py-1">
                  <span className="u-color-text-tertiary">Membership revenue</span>
                  <span className="font-semibold">$412K</span>
                </li>
              </ul>
            </div>
            {/* Visa & Insurance */}
            <div className="p-4 u-border-bottom-1px-solid-border-subtle">
              <h3 className="text-[12.5px] font-semibold flex items-center gap-1.5 mb-2.5">
                <i className="icon-file-check-2 text-[12px] u-color-color-accent-600" />
                Visa &amp; Insurance
              </h3>
              <ul className="space-y-1.5">
                <li className="flex items-center justify-between text-[11.5px] py-1">
                  <span className="u-color-text-tertiary">Open cases</span>
                  <span className="font-semibold">12</span>
                </li>
                <li className="flex items-center justify-between text-[11.5px] py-1">
                  <span className="u-color-text-tertiary">Schengen batch #442</span>
                  <span className="font-semibold">Doc review</span>
                </li>
                <li className="flex items-center justify-between text-[11.5px] py-1">
                  <span className="u-color-text-tertiary">Insurance claims</span>
                  <span className="font-semibold">در حال پردازش</span>
                </li>
                <li className="flex items-center justify-between text-[11.5px] py-1">
                  <span className="u-color-text-tertiary">US ESTA #501</span>
                  <span className="font-semibold u-color-color-success-500">تأییدشده</span>
                </li>
              </ul>
            </div>
            {/* Corporate Travel */}
            <div className="p-4 u-border-inline-end-1px-solid-border-subtle">
              <h3 className="text-[12.5px] font-semibold flex items-center gap-1.5 mb-2.5">
                <i className="icon-briefcase text-[12px]" />
                Corporate Travel
              </h3>
              <ul className="space-y-1.5">
                <li className="flex items-center justify-between text-[11.5px] py-1">
                  <span className="u-color-text-tertiary">Employee trips (30d)</span>
                  <span className="font-semibold">2,614</span>
                </li>
                <li className="flex items-center justify-between text-[11.5px] py-1">
                  <span className="u-color-text-tertiary">Company accounts</span>
                  <span className="font-semibold">312</span>
                </li>
                <li className="flex items-center justify-between text-[11.5px] py-1">
                  <span className="u-color-text-tertiary">Pending approvals</span>
                  <span className="font-semibold u-color-color-warning-500">48</span>
                </li>
                <li className="flex items-center justify-between text-[11.5px] py-1">
                  <span className="u-color-text-tertiary">Policy compliance</span>
                  <span className="font-semibold u-color-color-success-500">96.2%</span>
                </li>
              </ul>
            </div>
            {/* Sustainability */}
            <div className="p-4 u-border-inline-end-1px-solid-border-subtle">
              <h3 className="text-[12.5px] font-semibold flex items-center gap-1.5 mb-2.5">
                <i className="icon-leaf text-[12px] u-color-color-success-500" />
                Sustainability
              </h3>
              <ul className="space-y-1.5">
                <li className="flex items-center justify-between text-[11.5px] py-1">
                  <span className="u-color-text-tertiary">Carbon footprint (30d)</span>
                  <span className="font-semibold">2,140 tCO₂</span>
                </li>
                <li className="flex items-center justify-between text-[11.5px] py-1">
                  <span className="u-color-text-tertiary">Eco hotels booked</span>
                  <span className="font-semibold">1,842</span>
                </li>
                <li className="flex items-center justify-between text-[11.5px] py-1">
                  <span className="u-color-text-tertiary">Carbon offsets</span>
                  <span className="font-semibold">3,204</span>
                </li>
                <li className="flex items-center justify-between text-[11.5px] py-1">
                  <span className="u-color-text-tertiary">ESG travel score</span>
                  <span className="font-semibold u-color-color-success-500">A−</span>
                </li>
              </ul>
            </div>
            {/* Fraud & Risk Analytics */}
            <div className="p-4">
              <h3 className="text-[12.5px] font-semibold flex items-center gap-1.5 mb-2.5">
                <i className="icon-shield-alert text-[12px] u-color-color-danger-500" />
                Fraud &amp; Risk Analytics
              </h3>
              <ul className="space-y-1.5">
                <li className="flex items-center justify-between text-[11.5px] py-1">
                  <span className="u-color-text-tertiary">Flagged payments</span>
                  <span className="font-semibold u-color-color-danger-500">18</span>
                </li>
                <li className="flex items-center justify-between text-[11.5px] py-1">
                  <span className="u-color-text-tertiary">Chargebacks (30d)</span>
                  <span className="font-semibold">6</span>
                </li>
                <li className="flex items-center justify-between text-[11.5px] py-1">
                  <span className="u-color-text-tertiary">High-risk destinations</span>
                  <span className="font-semibold">4 watchlisted</span>
                </li>
                <li className="flex items-center justify-between text-[11.5px] py-1">
                  <span className="u-color-text-tertiary">Refund abuse cases</span>
                  <span className="font-semibold">2</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
        {/* ============ Advanced Booking Table ============ */}
        <div className="surface-card p-5 lg:p-6 animate-rise-in">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div>
              <h2 className="font-display font-bold text-[15px]">Advanced Booking Table</h2>
              <p className="text-[11.5px] mt-0.5 u-color-text-tertiary">
                Search, filter &amp; manage bookings across every vertical
              </p>
            </div>
            <div className="flex items-center gap-2">
              <div className="relative">
                <i className="icon-search absolute top-1/2 -translate-y-1/2 start-2.5 text-[12px] u-color-text-tertiary" />
                <input
                  type="text"
                  placeholder="Search bookings…"
                  className="ps-8 pe-3 py-2 rounded-lg text-[12px] outline-none u-background-surface-sunken_border-1px-solid-border-subtle"
                />
              </div>
            </div>
          </div>
          <div className="overflow-x-auto -mx-1.5">
            <table className="w-full text-[12px]">
              <thead>
                <tr className="text-[10.5px] uppercase u-color-text-tertiary">
                  <th className="text-start font-semibold py-2 px-1.5" scope="col">
                    Booking ID
                  </th>
                  <th className="text-start font-semibold py-2 px-1.5" scope="col">
                    Traveler
                  </th>
                  <th className="text-start font-semibold py-2 px-1.5" scope="col">
                    مقصد
                  </th>
                  <th className="text-start font-semibold py-2 px-1.5" scope="col">
                    Flight
                  </th>
                  <th className="text-start font-semibold py-2 px-1.5" scope="col">
                    Hotel
                  </th>
                  <th className="text-start font-semibold py-2 px-1.5" scope="col">
                    Package
                  </th>
                  <th className="text-start font-semibold py-2 px-1.5" scope="col">
                    Travel Date
                  </th>
                  <th className="text-end font-semibold py-2 px-1.5" scope="col">
                    مبلغ
                  </th>
                  <th className="text-start font-semibold py-2 px-1.5" scope="col">
                    وضعیت
                  </th>
                  <th className="text-start font-semibold py-2 px-1.5" scope="col">
                    پرداخت
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr
                  className="border-t hover:bg-[var(--surface-sunken)] cursor-pointer u-border-color-border-subtle"
                  tabIndex={0}
                  aria-label={`View ${trips["BK-88214"].title}`}
                  onClick={() => setSelectedTrip(trips["BK-88214"])}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      setSelectedTrip(trips["BK-88214"]);
                    }
                  }}
                >
                  <td className="py-2.5 px-1.5 font-semibold">#BK-88214</td>
                  <td className="py-2.5 px-1.5">Rosa Castillo</td>
                  <td className="py-2.5 px-1.5">London, UK</td>
                  <td className="py-2.5 px-1.5">DL 118</td>
                  <td className="py-2.5 px-1.5">—</td>
                  <td className="py-2.5 px-1.5">—</td>
                  <td className="py-2.5 px-1.5">Jul 22, 2026</td>
                  <td className="py-2.5 px-1.5 text-end font-semibold">$2,140</td>
                  <td className="py-2.5 px-1.5">
                    <span className="badge-soft badge-success">تأییدشده</span>
                  </td>
                  <td className="py-2.5 px-1.5">
                    <span className="badge-soft badge-success">پرداخت‌شده</span>
                  </td>
                </tr>
                <tr
                  className="border-t hover:bg-[var(--surface-sunken)] cursor-pointer u-border-color-border-subtle"
                  tabIndex={0}
                  aria-label={`View ${trips["BK-88215"].title}`}
                  onClick={() => setSelectedTrip(trips["BK-88215"])}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      setSelectedTrip(trips["BK-88215"]);
                    }
                  }}
                >
                  <td className="py-2.5 px-1.5 font-semibold">#BK-88215</td>
                  <td className="py-2.5 px-1.5">Derek Kim</td>
                  <td className="py-2.5 px-1.5">Singapore</td>
                  <td className="py-2.5 px-1.5">—</td>
                  <td className="py-2.5 px-1.5">Marina Bay Sands</td>
                  <td className="py-2.5 px-1.5">—</td>
                  <td className="py-2.5 px-1.5">Jul 26, 2026</td>
                  <td className="py-2.5 px-1.5 text-end font-semibold">$1,860</td>
                  <td className="py-2.5 px-1.5">
                    <span className="badge-soft badge-warning">در انتظار</span>
                  </td>
                  <td className="py-2.5 px-1.5">
                    <span className="badge-soft badge-success">پرداخت‌شده</span>
                  </td>
                </tr>
                <tr
                  className="border-t hover:bg-[var(--surface-sunken)] cursor-pointer u-border-color-border-subtle"
                  tabIndex={0}
                  aria-label={`View ${trips["BK-88216"].title}`}
                  onClick={() => setSelectedTrip(trips["BK-88216"])}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      setSelectedTrip(trips["BK-88216"]);
                    }
                  }}
                >
                  <td className="py-2.5 px-1.5 font-semibold">#BK-88216</td>
                  <td className="py-2.5 px-1.5">Jordan Mills</td>
                  <td className="py-2.5 px-1.5">Kyoto, Japan</td>
                  <td className="py-2.5 px-1.5">JL 062</td>
                  <td className="py-2.5 px-1.5">Park Hyatt Tokyo</td>
                  <td className="py-2.5 px-1.5">Kyoto Trails</td>
                  <td className="py-2.5 px-1.5">Jul 25, 2026</td>
                  <td className="py-2.5 px-1.5 text-end font-semibold">$2,140</td>
                  <td className="py-2.5 px-1.5">
                    <span className="badge-soft badge-success">تأییدشده</span>
                  </td>
                  <td className="py-2.5 px-1.5">
                    <span className="badge-soft badge-success">پرداخت‌شده</span>
                  </td>
                </tr>
                <tr
                  className="border-t hover:bg-[var(--surface-sunken)] cursor-pointer u-border-color-border-subtle"
                  tabIndex={0}
                  aria-label={`View ${trips["BK-88217"].title}`}
                  onClick={() => setSelectedTrip(trips["BK-88217"])}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      setSelectedTrip(trips["BK-88217"]);
                    }
                  }}
                >
                  <td className="py-2.5 px-1.5 font-semibold">#BK-88217</td>
                  <td className="py-2.5 px-1.5">Priya Sharma</td>
                  <td className="py-2.5 px-1.5">New York, US</td>
                  <td className="py-2.5 px-1.5">BA 049</td>
                  <td className="py-2.5 px-1.5">—</td>
                  <td className="py-2.5 px-1.5">—</td>
                  <td className="py-2.5 px-1.5">Jul 23, 2026</td>
                  <td className="py-2.5 px-1.5 text-end font-semibold">$640</td>
                  <td className="py-2.5 px-1.5">
                    <span className="badge-soft badge-danger">با تأخیر</span>
                  </td>
                  <td className="py-2.5 px-1.5">
                    <span className="badge-soft badge-success">پرداخت‌شده</span>
                  </td>
                </tr>
                <tr
                  className="border-t hover:bg-[var(--surface-sunken)] cursor-pointer u-border-color-border-subtle"
                  tabIndex={0}
                  aria-label={`View ${trips["BK-88218"].title}`}
                  onClick={() => setSelectedTrip(trips["BK-88218"])}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      setSelectedTrip(trips["BK-88218"]);
                    }
                  }}
                >
                  <td className="py-2.5 px-1.5 font-semibold">#BK-88218</td>
                  <td className="py-2.5 px-1.5">Amara Diallo</td>
                  <td className="py-2.5 px-1.5">Dubai, UAE</td>
                  <td className="py-2.5 px-1.5">EK 202</td>
                  <td className="py-2.5 px-1.5">Burj Al Arab</td>
                  <td className="py-2.5 px-1.5">Desert Safari</td>
                  <td className="py-2.5 px-1.5">Aug 2, 2026</td>
                  <td className="py-2.5 px-1.5 text-end font-semibold">$3,420</td>
                  <td className="py-2.5 px-1.5">
                    <span className="badge-soft badge-neutral">لغوشده</span>
                  </td>
                  <td className="py-2.5 px-1.5">
                    <span className="badge-soft badge-warning">Refunding</span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
        {/* ============ Upcoming Flights ============ */}
        <div className="bento-grid">
          {/* Upcoming Flights */}
          <div className="surface-card is-interactive col-span-12 lg:col-span-6 p-5 lg:p-6 animate-rise-in">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display font-bold text-[15px]">Upcoming Flights</h2>
              <Link to={all_routes.flightsList} className="text-[11.5px] font-semibold u-color-color-primary-600">
                مشاهده همه
              </Link>
            </div>
            <ul className="space-y-1 -mx-1.5">
              <li
                className="flex items-center gap-3 px-1.5 py-2.5 rounded-lg hover:bg-[var(--surface-sunken)] cursor-pointer"
                tabIndex={0}
                aria-label={`View ${trips["BK-88214"].title}`}
                onClick={() => setSelectedTrip(trips["BK-88214"])}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    setSelectedTrip(trips["BK-88214"]);
                  }
                }}
              >
                <span className="grid place-items-center size-10 rounded-xl shrink-0 badge-solid-primary">
                  <i className="icon-plane-takeoff text-[15px]" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[12.5px] font-semibold truncate">DL 118 · JFK → LHR</span>
                  <span className="block text-[10.5px] u-color-text-tertiary">Today, 6:40 PM · Gate B12</span>
                </span>
                <span className="badge-soft badge-success shrink-0">به‌موقع</span>
              </li>
              <li
                className="flex items-center gap-3 px-1.5 py-2.5 rounded-lg hover:bg-[var(--surface-sunken)] cursor-pointer"
                tabIndex={0}
                aria-label={`View ${trips["EK-202"].title}`}
                onClick={() => setSelectedTrip(trips["EK-202"])}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    setSelectedTrip(trips["EK-202"]);
                  }
                }}
              >
                <span className="grid place-items-center size-10 rounded-xl shrink-0 badge-solid-info">
                  <i className="icon-plane text-[15px]" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[12.5px] font-semibold truncate">EK 202 · DXB → SIN</span>
                  <span className="block text-[10.5px] u-color-text-tertiary">Today, 8:15 PM · Gate A4</span>
                </span>
                <span className="badge-soft badge-warning shrink-0">Boarding</span>
              </li>
              <li
                className="flex items-center gap-3 px-1.5 py-2.5 rounded-lg hover:bg-[var(--surface-sunken)] cursor-pointer"
                tabIndex={0}
                aria-label={`View ${trips["BK-88217"].title}`}
                onClick={() => setSelectedTrip(trips["BK-88217"])}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    setSelectedTrip(trips["BK-88217"]);
                  }
                }}
              >
                <span className="grid place-items-center size-10 rounded-xl shrink-0 badge-solid-danger">
                  <i className="icon-plane-landing text-[15px]" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[12.5px] font-semibold truncate">BA 049 · LHR → JFK</span>
                  <span className="block text-[10.5px] u-color-text-tertiary">Tomorrow, 11:05 AM · Gate C7</span>
                </span>
                <span className="badge-soft badge-danger shrink-0">Delayed 40m</span>
              </li>
              <li
                className="flex items-center gap-3 px-1.5 py-2.5 rounded-lg hover:bg-[var(--surface-sunken)] cursor-pointer"
                tabIndex={0}
                aria-label={`View ${trips["JL-062"].title}`}
                onClick={() => setSelectedTrip(trips["JL-062"])}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    setSelectedTrip(trips["JL-062"]);
                  }
                }}
              >
                <span className="grid place-items-center size-10 rounded-xl shrink-0 badge-solid-success">
                  <i className="icon-plane text-[15px]" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[12.5px] font-semibold truncate">JL 062 · HND → SFO</span>
                  <span className="block text-[10.5px] u-color-text-tertiary">Jul 23, 2:20 PM · Gate D2</span>
                </span>
                <span className="badge-soft badge-success shrink-0">به‌موقع</span>
              </li>
              <li
                className="flex items-center gap-3 px-1.5 py-2.5 rounded-lg hover:bg-[var(--surface-sunken)] cursor-pointer"
                tabIndex={0}
                aria-label={`View ${trips["QF-011"].title}`}
                onClick={() => setSelectedTrip(trips["QF-011"])}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    setSelectedTrip(trips["QF-011"]);
                  }
                }}
              >
                <span className="grid place-items-center size-10 rounded-xl shrink-0 badge-solid-neutral">
                  <i className="icon-plane-takeoff text-[15px]" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[12.5px] font-semibold truncate">QF 011 · SYD → LAX</span>
                  <span className="block text-[10.5px] u-color-text-tertiary">Jul 24, 9:50 AM · Gate A1</span>
                </span>
                <span className="badge-soft badge-neutral shrink-0">زمان‌بندی‌شده</span>
              </li>
            </ul>
          </div>
          {/* Tour Packages */}
          <div className="col-span-12 lg:col-span-6">
            <div className="flex items-center justify-between mb-3">
              <div>
                <h2 className="font-display font-bold text-[15px]">Tour Packages</h2>
                <p className="text-[11.5px] mt-0.5 u-color-text-tertiary">
                  Best-selling curated itineraries this season
                </p>
              </div>
              <Link to={all_routes.tripsList} className="text-[11.5px] font-semibold u-color-color-primary-600">
                Browse all
              </Link>
            </div>
            <ul className="surface-card is-interactive  rounded-2xl">
              <li className="flex items-center gap-3 px-4 py-3 mb-0">
                <span className="grid place-items-center size-10 rounded-xl shrink-0 badge-solid-primary">
                  <i className="icon-landmark text-[16px]" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[12.5px] font-semibold truncate">Roman Heritage</span>
                  <span className="block text-[10.5px] u-color-text-tertiary">7 days · Italy</span>
                </span>
                <span className="text-end shrink-0">
                  <span className="block font-display font-bold text-[13px]">$1,890</span>
                  <span className="flex items-center justify-end gap-0.5 text-[10px] u-color-color-warning-500">
                    <i className="icon-star text-[9px]" />
                    4.9
                  </span>
                </span>
              </li>
              <li className="flex items-center gap-3 px-4 py-3 mb-0">
                <span className="grid place-items-center size-10 rounded-xl shrink-0 badge-solid-warning">
                  <i className="icon-sun text-[16px]" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[12.5px] font-semibold truncate">Desert Safari</span>
                  <span className="block text-[10.5px] u-color-text-tertiary">4 days · UAE</span>
                </span>
                <span className="text-end shrink-0">
                  <span className="block font-display font-bold text-[13px]">$980</span>
                  <span className="flex items-center justify-end gap-0.5 text-[10px] u-color-color-warning-500">
                    <i className="icon-star text-[9px]" />
                    4.7
                  </span>
                </span>
              </li>
              <li className="flex items-center gap-3 px-4 py-3 mb-0">
                <span className="grid place-items-center size-10 rounded-xl shrink-0 badge-solid-accent">
                  <i className="icon-mountain text-[16px]" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[12.5px] font-semibold truncate">Kyoto Trails</span>
                  <span className="block text-[10.5px] u-color-text-tertiary">6 days · Japan</span>
                </span>
                <span className="text-end shrink-0">
                  <span className="block font-display font-bold text-[13px]">$2,140</span>
                  <span className="flex items-center justify-end gap-0.5 text-[10px] u-color-color-warning-500">
                    <i className="icon-star text-[9px]" />
                    4.8
                  </span>
                </span>
              </li>
              <li className="flex items-center gap-3 px-4 py-3 mb-0">
                <span className="grid place-items-center size-10 rounded-xl shrink-0 badge-solid-success">
                  <i className="icon-palmtree text-[16px]" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[12.5px] font-semibold truncate">Bali Escape</span>
                  <span className="block text-[10.5px] u-color-text-tertiary">5 days · Indonesia</span>
                </span>
                <span className="text-end shrink-0">
                  <span className="block font-display font-bold text-[13px]">$1,320</span>
                  <span className="flex items-center justify-end gap-0.5 text-[10px] u-color-color-warning-500">
                    <i className="icon-star text-[9px]" />
                    4.9
                  </span>
                </span>
              </li>
              <li className="flex items-center gap-3 px-4 py-3 mb-0">
                <span className="grid place-items-center size-10 rounded-xl shrink-0 badge-solid-info">
                  <i className="icon-waves text-[16px]" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[12.5px] font-semibold truncate">Amazon Eco Tour</span>
                  <span className="block text-[10.5px] u-color-text-tertiary">8 days · Brazil</span>
                </span>
                <span className="text-end shrink-0">
                  <span className="block font-display font-bold text-[13px]">$2,680</span>
                  <span className="flex items-center justify-end gap-0.5 text-[10px] u-color-color-warning-500">
                    <i className="icon-star text-[9px]" />
                    4.6
                  </span>
                </span>
              </li>
            </ul>
          </div>
        </div>
        {/* ============ Trip Timeline + Traveler Activity + Recent Bookings ============ */}
        <div className="bento-grid">
          {/* Trip Timeline (vertical itinerary) */}
          <div className="surface-card is-interactive col-span-12 lg:col-span-4 p-5 lg:p-6 animate-rise-in">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display font-bold text-[15px]">Trip Timeline</h2>
              <span className="badge-soft badge-info">Aiden R. · Tokyo trip</span>
            </div>
            <ol className="relative ms-3 space-y-5 u-border-inline-start-2px-solid-border-subtle">
              <li className="relative ps-5">
                <span className="absolute -start-[7px] top-0.5 size-3 rounded-full u-background-color-success-500_box-shadow-0-0-0-3px-surface-ca" />
                <p className="text-[12px] font-semibold">Depart JFK</p>
                <p className="text-[10.5px] u-color-text-tertiary">Jul 22, 6:40 PM · DL 118</p>
              </li>
              <li className="relative ps-5">
                <span className="absolute -start-[7px] top-0.5 size-3 rounded-full u-background-color-success-500_box-shadow-0-0-0-3px-surface-ca" />
                <p className="text-[12px] font-semibold">Arrive Tokyo HND</p>
                <p className="text-[10.5px] u-color-text-tertiary">Jul 23, 10:15 PM local</p>
              </li>
              <li className="relative ps-5">
                <span className="absolute -start-[7px] top-0.5 size-3 rounded-full animate-pulse bg-[var(--color-primary-600)] shadow-[0_0_0_3px_var(--surface-card)]" />
                <p className="text-[12px] font-semibold">Check in · Park Hyatt Tokyo</p>
                <p className="text-[10.5px] u-color-text-tertiary">Jul 23, 11:30 PM · In progress</p>
              </li>
              <li className="relative ps-5">
                <span className="absolute -start-[7px] top-0.5 size-3 rounded-full u-background-surface-sunken_border-2px-solid-border-default" />
                <p className="text-[12px] font-semibold u-color-text-tertiary">Kyoto Temple Trail tour</p>
                <p className="text-[10.5px] u-color-text-tertiary">Jul 25, 9:00 AM</p>
              </li>
              <li className="relative ps-5">
                <span className="absolute -start-[7px] top-0.5 size-3 rounded-full u-background-surface-sunken_border-2px-solid-border-default" />
                <p className="text-[12px] font-semibold u-color-text-tertiary">Return flight home</p>
                <p className="text-[10.5px] u-color-text-tertiary">Jul 30, 4:10 PM · JL 062</p>
              </li>
            </ol>
          </div>
          {/* Traveler Activity feed */}
          <div className="surface-card is-interactive col-span-12 sm:col-span-6 lg:col-span-4 p-5 lg:p-6 animate-rise-in">
            <h2 className="font-display font-bold text-[15px] mb-4">Traveler Activity</h2>
            <ul className="space-y-1 -mx-1.5">
              <li className="flex items-start gap-3 px-1.5 py-2.5 rounded-lg hover:bg-[var(--surface-sunken)]">
                <span className="grid place-items-center size-8 rounded-lg shrink-0 badge-solid-success mt-0.5">
                  <i className="icon-check text-[13px]" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[12.5px] font-medium">Rosa Castillo checked in for DL 118</span>
                  <span className="block text-[10.5px] mt-0.5 u-color-text-tertiary">12 minutes ago</span>
                </span>
              </li>
              <li className="flex items-start gap-3 px-1.5 py-2.5 rounded-lg hover:bg-[var(--surface-sunken)]">
                <span className="grid place-items-center size-8 rounded-lg shrink-0 badge-solid-info mt-0.5">
                  <i className="icon-hotel text-[13px]" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[12.5px] font-medium">Derek Kim booked Marina Bay Sands, 3 nights</span>
                  <span className="block text-[10.5px] mt-0.5 u-color-text-tertiary">38 minutes ago</span>
                </span>
              </li>
              <li className="flex items-start gap-3 px-1.5 py-2.5 rounded-lg hover:bg-[var(--surface-sunken)]">
                <span className="grid place-items-center size-8 rounded-lg shrink-0 badge-solid-warning mt-0.5">
                  <i className="icon-alert-triangle text-[13px]" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[12.5px] font-medium">Priya Sharma's flight BA 049 delayed 40 min</span>
                  <span className="block text-[10.5px] mt-0.5 u-color-text-tertiary">1 hour ago</span>
                </span>
              </li>
              <li className="flex items-start gap-3 px-1.5 py-2.5 rounded-lg hover:bg-[var(--surface-sunken)]">
                <span className="grid place-items-center size-8 rounded-lg shrink-0 badge-solid-primary mt-0.5">
                  <i className="icon-ticket text-[13px]" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[12.5px] font-medium">Jordan Mills purchased Kyoto Trails package</span>
                  <span className="block text-[10.5px] mt-0.5 u-color-text-tertiary">2 hours ago</span>
                </span>
              </li>
            </ul>
          </div>
          {/* Recent Bookings */}
          <div className="surface-card is-interactive col-span-12 sm:col-span-6 lg:col-span-4 p-5 lg:p-6 animate-rise-in">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display font-bold text-[15px]">Recent Bookings</h2>
              <Link to={all_routes.bookingsList} className="text-[11.5px] font-semibold u-color-color-primary-600">
                مشاهده همه
              </Link>
            </div>
            <ul className="space-y-1 -mx-1.5">
              <li
                className="flex items-center gap-3 px-1.5 py-2.5 rounded-lg hover:bg-[var(--surface-sunken)] cursor-pointer"
                tabIndex={0}
                aria-label={`View ${trips["BK-88214"].title}`}
                onClick={() => setSelectedTrip(trips["BK-88214"])}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    setSelectedTrip(trips["BK-88214"]);
                  }
                }}
              >
                <span className="min-w-0 flex-1">
                  <span className="block text-[12.5px] font-semibold truncate">#BK-88214 · Rosa Castillo</span>
                  <span className="block text-[10.5px] u-color-text-tertiary">JFK → LHR · Business</span>
                </span>
                <span className="font-semibold text-[13px] shrink-0">$2,140</span>
              </li>
              <li
                className="flex items-center gap-3 px-1.5 py-2.5 rounded-lg hover:bg-[var(--surface-sunken)] cursor-pointer"
                tabIndex={0}
                aria-label={`View ${trips["BK-88215"].title}`}
                onClick={() => setSelectedTrip(trips["BK-88215"])}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    setSelectedTrip(trips["BK-88215"]);
                  }
                }}
              >
                <span className="min-w-0 flex-1">
                  <span className="block text-[12.5px] font-semibold truncate">#BK-88215 · Derek Kim</span>
                  <span className="block text-[10.5px] u-color-text-tertiary">Marina Bay Sands · 3 nights</span>
                </span>
                <span className="font-semibold text-[13px] shrink-0">$1,860</span>
              </li>
              <li
                className="flex items-center gap-3 px-1.5 py-2.5 rounded-lg hover:bg-[var(--surface-sunken)] cursor-pointer"
                tabIndex={0}
                aria-label={`View ${trips["BK-88216"].title}`}
                onClick={() => setSelectedTrip(trips["BK-88216"])}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    setSelectedTrip(trips["BK-88216"]);
                  }
                }}
              >
                <span className="min-w-0 flex-1">
                  <span className="block text-[12.5px] font-semibold truncate">#BK-88216 · Jordan Mills</span>
                  <span className="block text-[10.5px] u-color-text-tertiary">Kyoto Trails package</span>
                </span>
                <span className="font-semibold text-[13px] shrink-0">$2,140</span>
              </li>
              <li
                className="flex items-center gap-3 px-1.5 py-2.5 rounded-lg hover:bg-[var(--surface-sunken)] cursor-pointer"
                tabIndex={0}
                aria-label={`View ${trips["BK-88217"].title}`}
                onClick={() => setSelectedTrip(trips["BK-88217"])}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    setSelectedTrip(trips["BK-88217"]);
                  }
                }}
              >
                <span className="min-w-0 flex-1">
                  <span className="block text-[12.5px] font-semibold truncate">#BK-88217 · Priya Sharma</span>
                  <span className="block text-[10.5px] u-color-text-tertiary">LHR → JFK · Economy</span>
                </span>
                <span className="font-semibold text-[13px] shrink-0">$640</span>
              </li>
              <li
                className="flex items-center gap-3 px-1.5 py-2.5 rounded-lg hover:bg-[var(--surface-sunken)] cursor-pointer"
                tabIndex={0}
                aria-label={`View ${trips["BK-88218-ritz"].title}`}
                onClick={() => setSelectedTrip(trips["BK-88218-ritz"])}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    setSelectedTrip(trips["BK-88218-ritz"]);
                  }
                }}
              >
                <span className="min-w-0 flex-1">
                  <span className="block text-[12.5px] font-semibold truncate">#BK-88218 · Lena Torres</span>
                  <span className="block text-[10.5px] u-color-text-tertiary">Ritz-Carlton · 2 nights</span>
                </span>
                <span className="font-semibold text-[13px] shrink-0">$980</span>
              </li>
            </ul>
          </div>
        </div>
        {/* ============ Customer Reviews + Travel Insurance (detail) ============ */}
        <div className="bento-grid">
          {/* Customer Reviews */}
          <div className="surface-card is-interactive col-span-12 lg:col-span-4 p-5 lg:p-6 animate-rise-in">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display font-bold text-[15px]">Customer Reviews</h2>
              <span className="flex items-center gap-1 text-[12px] font-semibold">
                <i className="icon-star text-[12px] u-color-color-warning-500" />
                4.7 avg
              </span>
            </div>
            <ul className="space-y-3">
              <li>
                <div className="flex items-center justify-between">
                  <span className="text-[12px] font-semibold">Amara Diallo</span>
                  <span className="flex items-center gap-0.5 u-color-color-warning-500">
                    <i className="icon-star text-[10px]" />
                    <i className="icon-star text-[10px]" />
                    <i className="icon-star text-[10px]" />
                    <i className="icon-star text-[10px]" />
                    <i className="icon-star text-[10px]" />
                  </span>
                </div>
                <p className="text-[11px] mt-0.5 u-color-text-tertiary">
                  “Seamless Dubai desert safari — guide was outstanding.”
                </p>
              </li>
              <li>
                <div className="flex items-center justify-between">
                  <span className="text-[12px] font-semibold">Noah Fischer</span>
                  <span className="flex items-center gap-0.5 u-color-color-warning-500">
                    <i className="icon-star text-[10px]" />
                    <i className="icon-star text-[10px]" />
                    <i className="icon-star text-[10px]" />
                    <i className="icon-star text-[10px]" />
                    <i className="icon-star-half text-[10px]" />
                  </span>
                </div>
                <p className="text-[11px] mt-0.5 u-color-text-tertiary">
                  “Ritz-Carlton booking was flawless, minor check-in delay.”
                </p>
              </li>
              <li>
                <div className="flex items-center justify-between">
                  <span className="text-[12px] font-semibold">Yuki Tanaka</span>
                  <span className="flex items-center gap-0.5 u-color-color-warning-500">
                    <i className="icon-star text-[10px]" />
                    <i className="icon-star text-[10px]" />
                    <i className="icon-star text-[10px]" />
                    <i className="icon-star text-[10px]" />
                    <i className="icon-star text-[10px]" />
                  </span>
                </div>
                <p className="text-[11px] mt-0.5 u-color-text-tertiary">
                  “Kyoto Trails exceeded expectations, will book again.”
                </p>
              </li>
            </ul>
          </div>
          {/* Travel Insurance (policies) */}
          <div className="surface-card is-interactive col-span-12 sm:col-span-6 lg:col-span-4 p-5 lg:p-6 animate-rise-in">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display font-bold text-[15px]">Travel Insurance Policies</h2>
              <span className="badge-soft badge-success">96% covered</span>
            </div>
            <ul className="space-y-1 -mx-1.5">
              <li className="flex items-center gap-3 px-1.5 py-2.5 rounded-lg hover:bg-[var(--surface-sunken)]">
                <span className="grid place-items-center size-9 rounded-xl shrink-0 badge-solid-success">
                  <i className="icon-shield-check text-[16px]" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[12.5px] font-semibold truncate">Global Comprehensive</span>
                  <span className="block text-[10.5px] u-color-text-tertiary">Policy #GC-4021 · 842 travelers</span>
                </span>
                <span className="badge-soft badge-success shrink-0">فعال</span>
              </li>
              <li className="flex items-center gap-3 px-1.5 py-2.5 rounded-lg hover:bg-[var(--surface-sunken)]">
                <span className="grid place-items-center size-9 rounded-xl shrink-0 badge-solid-info">
                  <i className="icon-shield text-[16px]" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[12.5px] font-semibold truncate">Trip Cancellation Plus</span>
                  <span className="block text-[10.5px] u-color-text-tertiary">Policy #TC-1187 · 310 travelers</span>
                </span>
                <span className="badge-soft badge-success shrink-0">فعال</span>
              </li>
              <li className="flex items-center gap-3 px-1.5 py-2.5 rounded-lg hover:bg-[var(--surface-sunken)]">
                <span className="grid place-items-center size-9 rounded-xl shrink-0 badge-solid-warning">
                  <i className="icon-shield-alert text-[16px]" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[12.5px] font-semibold truncate">Adventure Sports Rider</span>
                  <span className="block text-[10.5px] u-color-text-tertiary">Policy #AS-0552 · 64 travelers</span>
                </span>
                <span className="badge-soft badge-warning shrink-0">Renewing</span>
              </li>
            </ul>
          </div>
          {/* Live Fare Sync */}
          <div className="surface-card col-span-12 sm:col-span-6 lg:col-span-4 p-5 lg:p-6 animate-rise-in">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display font-bold text-[15px]">Live Fare Sync</h2>
              <span className="badge-soft badge-success">
                <span className="size-1.5 rounded-full bg-current animate-pulse" />
                Synced 6s ago
              </span>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="font-display font-bold text-[24px] counter-up">$412</span>
              <span className="text-[12px] u-color-text-tertiary">avg round-trip · JFK → NRT</span>
            </div>
            <div className="grid grid-cols-3 gap-2 mt-4">
              <div className="rounded-xl p-2.5 text-center u-background-surface-sunken">
                <p className="text-[9.5px] u-color-text-tertiary">Delta</p>
                <p className="font-display font-bold text-[14px] mt-0.5">$398</p>
                <span className="badge-soft badge-success !text-[9px] mt-1">
                  <i className="icon-arrow-down-right text-[8px]" />
                  3%
                </span>
              </div>
              <div className="rounded-xl p-2.5 text-center u-background-surface-sunken">
                <p className="text-[9.5px] u-color-text-tertiary">ANA</p>
                <p className="font-display font-bold text-[14px] mt-0.5">$421</p>
                <span className="badge-soft badge-danger !text-[9px] mt-1">
                  <i className="icon-arrow-up-right text-[8px]" />
                  2%
                </span>
              </div>
              <div className="rounded-xl p-2.5 text-center u-background-surface-sunken">
                <p className="text-[9.5px] u-color-text-tertiary">JAL</p>
                <p className="font-display font-bold text-[14px] mt-0.5">$417</p>
                <span className="badge-soft badge-success !text-[9px] mt-1">
                  <i className="icon-arrow-down-right text-[8px]" />
                  1%
                </span>
              </div>
            </div>
            <p className="text-[10.5px] mt-4 flex items-center gap-1.5 u-color-text-tertiary">
              <i className="icon-check-circle text-[11px] u-color-color-success-500" />
              Pulling live fares from 12 airline GDS feeds every 60s
            </p>
          </div>
        </div>
        {/* ============ Group Bookings ============ */}
        <div className="bento-grid">
          <div className="surface-card is-interactive col-span-12 p-5 lg:p-6 animate-rise-in">
            <div className="flex items-center justify-between mb-3.5">
              <h2 className="font-display font-bold text-[15px]">Group Bookings</h2>
              <span className="badge-soft badge-info !text-[10px]">3 pending</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="flex items-center justify-between gap-3 rounded-xl p-3 u-background-surface-sunken">
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="grid place-items-center size-8 rounded-lg shrink-0 u-background-surface-card">
                    <i className="icon-users text-[13px] u-color-text-tertiary" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[12px] font-medium truncate">Anvil Corp Offsite</p>
                    <p className="text-[10.5px] u-color-text-tertiary">18 travelers · Lisbon</p>
                  </div>
                </div>
                <span className="badge-soft badge-warning !text-[10px] shrink-0">Quoting</span>
              </div>
              <div className="flex items-center justify-between gap-3 rounded-xl p-3 u-background-surface-sunken">
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="grid place-items-center size-8 rounded-lg shrink-0 u-background-surface-card">
                    <i className="icon-users text-[13px] u-color-text-tertiary" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[12px] font-medium truncate">Meridian Sales Kickoff</p>
                    <p className="text-[10.5px] u-color-text-tertiary">42 travelers · Cancun</p>
                  </div>
                </div>
                <span className="badge-soft badge-success !text-[10px] shrink-0">تأییدشده</span>
              </div>
              <div className="flex items-center justify-between gap-3 rounded-xl p-3 u-background-surface-sunken">
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="grid place-items-center size-8 rounded-lg shrink-0 u-background-surface-card">
                    <i className="icon-users text-[13px] u-color-text-tertiary" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[12px] font-medium truncate">Nova University Alumni Trip</p>
                    <p className="text-[10.5px] u-color-text-tertiary">65 travelers · Rome</p>
                  </div>
                </div>
                <span className="badge-soft badge-info !text-[10px] shrink-0">بررسی</span>
              </div>
            </div>
            <button type="button" className="btn btn-outline !text-[11.5px] mt-4 w-full">
              Create Group Quote
            </button>
          </div>
        </div>
        {/* ============ Global Ops Strip: Departures / Weather / Currency / Alerts ============ */}
        <div className="surface-card p-0 overflow-hidden animate-rise-in">
          <div className="flex items-center justify-between px-5 pt-4 pb-3">
            <h2 className="font-display font-bold text-[15px] flex items-center gap-2">
              <i className="icon-radio text-[14px] u-color-color-primary-600" />
              Global Ops Strip
            </h2>
            <span className="badge-soft badge-success">
              <span className="size-1.5 rounded-full bg-current animate-pulse" />
              &nbsp;Live
            </span>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-[1.3fr_1fr_1fr_1fr] u-border-top-1px-solid-border-subtle">
            {/* Departures rail */}
            <div className="px-5 py-4 flex flex-col gap-2.5 u-border-inline-end-1px-solid-border-subtle">
              <p className="text-[10.5px] font-semibold uppercase tracking-wide u-color-text-tertiary">
                Next departures
              </p>
              <div className="flex items-center gap-3">
                <span className="grid place-items-center size-8 rounded-lg shrink-0 badge-solid-success">
                  <i className="icon-plane-takeoff text-[13px]" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[12px] font-semibold truncate">DL 118 · JFK → LHR</span>
                  <span className="block text-[10px] u-color-text-tertiary">6:40 PM · On Time</span>
                </span>
              </div>
              <div className="flex items-center gap-3">
                <span className="grid place-items-center size-8 rounded-lg shrink-0 badge-solid-warning">
                  <i className="icon-plane text-[13px]" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[12px] font-semibold truncate">EK 202 · DXB → SIN</span>
                  <span className="block text-[10px] u-color-text-tertiary">8:15 PM · Boarding</span>
                </span>
              </div>
              <div className="flex items-center gap-3">
                <span className="grid place-items-center size-8 rounded-lg shrink-0 badge-solid-neutral">
                  <i className="icon-plane-takeoff text-[13px]" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[12px] font-semibold truncate">QF 011 · SYD → LAX</span>
                  <span className="block text-[10px] u-color-text-tertiary">9:50 PM · Scheduled</span>
                </span>
              </div>
              <div className="flex items-center gap-3">
                <span className="grid place-items-center size-8 rounded-lg shrink-0 badge-solid-danger">
                  <i className="icon-plane text-[13px]" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[12px] font-semibold truncate">CK 202 · DXB → DEL</span>
                  <span className="block text-[10px] u-color-text-tertiary">8:15 PM · Boarding</span>
                </span>
              </div>
            </div>
            {/* Weather rail */}
            <div className="px-5 py-4 u-border-inline-end-1px-solid-border-subtle">
              <p className="text-[10.5px] font-semibold uppercase tracking-wide mb-2.5 u-color-text-tertiary">
                Destination weather
              </p>
              <ul>
                <li className="flex items-center justify-between text-[12px] py-2">
                  <span className="flex items-center gap-1.5">
                    <i className="icon-cloud-sun text-[12px] u-color-color-warning-500" />
                    Paris
                  </span>
                  <span className="font-semibold">24°C</span>
                </li>
                <li className="flex items-center justify-between text-[12px] py-2">
                  <span className="flex items-center gap-1.5">
                    <i className="icon-cloud-rain text-[12px] u-color-color-info-500" />
                    Tokyo
                  </span>
                  <span className="font-semibold">27°C</span>
                </li>
                <li className="flex items-center justify-between text-[12px] py-2">
                  <span className="flex items-center gap-1.5">
                    <i className="icon-sun text-[12px] u-color-color-warning-500" />
                    Dubai
                  </span>
                  <span className="font-semibold">41°C</span>
                </li>
                <li className="flex items-center justify-between text-[12px] py-2">
                  <span className="flex items-center gap-1.5">
                    <i className="icon-snowflake text-[12px] u-color-color-info-500" />
                    Zermatt
                  </span>
                  <span className="font-semibold">2°C</span>
                </li>
              </ul>
            </div>
            {/* Currency rail */}
            <div className="px-5 py-4 u-border-inline-end-1px-solid-border-subtle">
              <div className="flex items-center justify-between mb-2.5">
                <p className="text-[10.5px] font-semibold uppercase tracking-wide u-color-text-tertiary">
                  Currency · USD base
                </p>
              </div>
              <ul>
                <li className="flex items-center justify-between text-[12px] py-2">
                  <span className="font-medium">USD/EUR</span>
                  <span className="flex items-center gap-1.5">
                    <span className="font-semibold">0.9214</span>
                    <span className="badge-soft badge-success !text-[9px]">+0.12%</span>
                  </span>
                </li>
                <li className="flex items-center justify-between text-[12px] py-2">
                  <span className="font-medium">USD/JPY</span>
                  <span className="flex items-center gap-1.5">
                    <span className="font-semibold">148.62</span>
                    <span className="badge-soft badge-success !text-[9px]">+0.34%</span>
                  </span>
                </li>
                <li className="flex items-center justify-between text-[12px] py-2">
                  <span className="font-medium">USD/AED</span>
                  <span className="flex items-center gap-1.5">
                    <span className="font-semibold">3.6725</span>
                    <span className="badge-soft badge-neutral !text-[9px]">0.00%</span>
                  </span>
                </li>
                <li className="flex items-center justify-between text-[12px] py-2">
                  <span className="font-medium">USD/SGD</span>
                  <span className="flex items-center gap-1.5">
                    <span className="font-semibold">1.3406</span>
                    <span className="badge-soft badge-danger !text-[9px]">−0.08%</span>
                  </span>
                </li>
              </ul>
            </div>
            {/* Alerts rail */}
            <div className="px-5 py-4">
              <div className="flex items-center justify-between mb-2.5">
                <p className="text-[10.5px] font-semibold uppercase tracking-wide u-color-text-tertiary">
                  Active alerts
                </p>
                <span className="badge-soft badge-warning !text-[9px]">2</span>
              </div>
              <div className="space-y-2">
                <div className="flex items-start gap-2 p-2 rounded-lg u-background-color-mix-in-oklab-color-danger-500-8-surface-sun">
                  <i className="icon-cloud-rain text-[12px] mt-0.5 u-color-color-danger-500" />
                  <span className="min-w-0">
                    <span className="block text-[11px] font-semibold truncate">Typhoon watch · Tokyo</span>
                    <span className="block text-[9.5px] u-color-text-tertiary">Jul 25–26</span>
                  </span>
                </div>
                <div className="flex items-start gap-2 p-2 rounded-lg u-background-color-mix-in-oklab-color-warning-500-8-surface-su">
                  <i className="icon-users text-[12px] mt-0.5 u-color-color-warning-500" />
                  <span className="min-w-0">
                    <span className="block text-[11px] font-semibold truncate">Transit strike · Paris</span>
                    <span className="block text-[9.5px] u-color-text-tertiary">Lines 3 &amp; 7</span>
                  </span>
                </div>
                <div className="flex items-start gap-2 p-2 rounded-lg u-background-color-mix-in-oklab-color-warning-500-8-surface-su">
                  <i className="icon-user text-[12px] mt-0.5 u-color-color-danger-500" />
                  <span className="min-w-0">
                    <span className="block text-[11px] font-semibold truncate">Transit strike · London</span>
                    <span className="block text-[9.5px] u-color-text-tertiary">Lines 8 &amp; 9</span>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* ============ Global Destination Analytics ============ */}
        <div className="bento-grid">
          <div className="surface-card is-interactive col-span-12 p-5 lg:p-6 animate-rise-in relative overflow-hidden min-h-[360px]">
            <div className="flex items-start justify-between mb-3">
              <div>
                <h2 className="font-display font-bold text-[15px] flex items-center gap-2">
                  <i className="icon-globe text-[15px] u-color-color-primary-600" />
                  Global Destination Analytics
                </h2>
                <p className="text-[11.5px] mt-0.5 u-color-text-tertiary">
                  Destination heatmap · booking density, next 30 days
                </p>
              </div>
              <button type="button" className="header-icon-btn" aria-label="Expand map">
                <i className="icon-maximize-2 text-[13px]" />
              </button>
            </div>
            <div className="relative rounded-2xl overflow-hidden u-height-280px">
              <iframe
                title="Global destination map"
                className="absolute inset-0 w-full h-full border-[0]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                src="https://www.google.com/maps?q=0,20&z=2&output=embed"
              />
              <div className="absolute pointer-events-none left-[14%] top-[30%]">
                <span className="grid place-items-center rounded-full font-bold text-[10px] w-[34px] h-[34px] bg-[color-mix(in_oklab,var(--color-primary-500)_70%,transparent)] text-[#fff]">
                  FR
                </span>
              </div>
              <div className="absolute pointer-events-none left-[50%] top-[24%]">
                <span className="grid place-items-center rounded-full font-bold text-[10px] w-[40px] h-[40px] bg-[color-mix(in_oklab,var(--color-info-500)_75%,transparent)] text-[#fff]">
                  GB
                </span>
              </div>
              <div className="absolute pointer-events-none left-[80%] top-[32%]">
                <span className="grid place-items-center rounded-full font-bold text-[10px] w-[46px] h-[46px] bg-[color-mix(in_oklab,var(--color-success-500)_80%,transparent)] text-[#fff]">
                  JP
                </span>
              </div>
              <div className="absolute pointer-events-none left-[46%] top-[68%]">
                <span className="grid place-items-center rounded-full font-bold text-[10px] w-[30px] h-[30px] bg-[color-mix(in_oklab,var(--color-warning-500)_70%,transparent)] text-[#fff]">
                  AE
                </span>
              </div>
              <div className="absolute pointer-events-none left-[72%] top-[66%]">
                <span className="grid place-items-center rounded-full font-bold text-[10px] w-[26px] h-[26px] bg-[color-mix(in_oklab,var(--color-accent-500)_70%,transparent)] text-[#fff]">
                  SG
                </span>
              </div>
              <div className="absolute pointer-events-none left-[22%] top-[62%]">
                <span className="grid place-items-center rounded-full font-bold text-[10px] w-[22px] h-[22px] bg-[color-mix(in_oklab,var(--color-danger-500)_60%,transparent)] text-[#fff]">
                  BR
                </span>
              </div>
            </div>
            <ul className="flex flex-wrap items-center gap-3 mt-3 text-[10px] u-color-text-tertiary">
              <li className="flex items-center gap-1">
                <span className="size-2 rounded-full u-background-color-success-500" />
                Very high demand
              </li>
              <li className="flex items-center gap-1">
                <span className="size-2 rounded-full u-background-color-primary-500" />
                High demand
              </li>
              <li className="flex items-center gap-1">
                <span className="size-2 rounded-full u-background-color-warning-500" />
                Moderate demand
              </li>
            </ul>
          </div>
        </div>
      </main>
      <TravelBookingModal
        copilotOpen={copilotOpen}
        onCopilotClose={() => setCopilotOpen(false)}
        trip={selectedTrip}
        onTripClose={() => setSelectedTrip(null)}
      />
    </>
  );
};

export default TravelBooking;
