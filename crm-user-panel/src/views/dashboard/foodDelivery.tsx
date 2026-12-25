import { useState } from "react";
import Chart from "react-apexcharts";
import { Link } from "react-router-dom";
import Breadcrumb from "../../components/breadcrumb/breadcrumb";
import ImageWithBasePath from "../../components/image-with-base-path";
import { useChartPalette } from "../../hooks/useChartPalette";
import {
  gmvSparklineOptions,
  gmvSparklineSeries,
  hourlyOrdersOptions,
  hourlyOrdersSeries,
  marketplaceHealthOptions,
  marketplaceHealthSeries,
} from "./charts/foodDeliveryCharts";
import FoodDeliveryModal from "./modal/foodDeliveryModal";

const FoodDelivery = () => {
  const palette = useChartPalette();
  const [copilotOpen, setCopilotOpen] = useState(false);

  return (
    <>
      <Breadcrumb title="ارسال غذا" />
      <main className="p-4 lg:p-6 space-y-6 max-w-full mx-auto w-full food-delivery-theme-vars">
        {/* ============ Command Bar ============ */}
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider u-color-color-primary-600">
              Marketplace Operations
            </p>
            <h1 className="font-display font-bold text-[21px] mt-0.5 flex items-center gap-2">
              Food Delivery Marketplace Command Center
              <span className="badge-soft badge-success !text-[10px]">
                <span className="size-1.5 rounded-full bg-current animate-pulse" />
                Marketplace Live
              </span>
            </h1>
            <p className="text-[12.5px] mt-1 u-color-text-tertiary">
              6 metro regions · 2,184 partner restaurants · 3,940 delivery partners · $486,210 GMV today
            </p>
          </div>
        </div>
        {/* ============ Snapshot Stat Strip ============ */}
        <div className="surface-card animate-rise-in">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5">
            <div className="p-4 border-e border-b lg:border-b-0 u-border-color-border-subtle">
              <p className="text-[10.5px] font-semibold uppercase tracking-wide u-color-text-tertiary">سفارش‌های زنده</p>
              <div className="flex items-center gap-2 mt-2">
                <span className="grid place-items-center size-8 rounded-full shrink-0 u-background-color-mix-in-srgb-color-primary-500-15-transparen">
                  <i className="icon-shopping-bag text-[14px] u-color-color-primary-600" />
                </span>
                <span className="font-display font-bold text-[19px] counter-up">2,168</span>
              </div>
              <p className="text-[11px] mt-1.5">
                <span className="font-semibold u-color-color-success-600">
                  <i className="icon-arrow-up-right text-[9px]" /> 8.2%
                </span>{" "}
                <span className="u-color-text-tertiary">vs last hour</span>
              </p>
            </div>
            <div className="p-4 border-e border-b sm:border-b-0 u-border-color-border-subtle">
              <p className="text-[10.5px] font-semibold uppercase tracking-wide u-color-text-tertiary">
                Delivered Today
              </p>
              <div className="flex items-center gap-2 mt-2">
                <span className="grid place-items-center size-8 rounded-full shrink-0 bg-[color-mix(in_srgb,var(--color-success-500)_15%,transparent)]">
                  <i className="icon-check text-[14px] u-color-color-success-600" />
                </span>
                <span className="font-display font-bold text-[19px] counter-up">15,904</span>
              </div>
              <p className="text-[11px] mt-1.5">
                <span className="font-semibold u-color-color-success-600">
                  <i className="icon-arrow-up-right text-[9px]" /> 12.1%
                </span>{" "}
                <span className="u-color-text-tertiary">since yesterday</span>
              </p>
            </div>
            <div className="p-4 border-e lg:border-b-0 border-b u-border-color-border-subtle">
              <p className="text-[10.5px] font-semibold uppercase tracking-wide u-color-text-tertiary">GMV Today</p>
              <div className="flex items-center gap-2 mt-2">
                <span className="grid place-items-center size-8 rounded-full shrink-0 bg-[color-mix(in_srgb,var(--color-accent-500)_15%,transparent)]">
                  <i className="icon-trending-up text-[14px] u-color-color-accent-600" />
                </span>
                <span className="font-display font-bold text-[19px] counter-up">$486.2K</span>
              </div>
              <p className="text-[11px] mt-1.5">
                <span className="font-semibold u-color-color-success-600">
                  <i className="icon-arrow-up-right text-[9px]" /> 16.8%
                </span>{" "}
                <span className="u-color-text-tertiary">since yesterday</span>
              </p>
            </div>
            <div className="p-4 border-e sm:border-e-0 lg:border-e u-border-color-border-subtle">
              <p className="text-[10.5px] font-semibold uppercase tracking-wide u-color-text-tertiary">
                On-Time Delivery
              </p>
              <div className="flex items-center gap-2 mt-2">
                <span className="grid place-items-center size-8 rounded-full shrink-0 u-background-color-mix-in-srgb-color-info-500-15-transparent">
                  <i className="icon-clock text-[14px] u-color-color-info-500" />
                </span>
                <span className="font-display font-bold text-[19px] counter-up">94.6%</span>
              </div>
              <p className="text-[11px] mt-1.5">
                <span className="font-semibold u-color-color-danger-500">
                  <i className="icon-arrow-down-right text-[9px]" /> 1.2pt
                </span>{" "}
                <span className="u-color-text-tertiary">vs target</span>
              </p>
            </div>
            <div className="p-4 flex flex-col justify-between">
              <p className="text-[10.5px] font-semibold uppercase tracking-wide u-color-text-tertiary">
                Marketplace Clock
              </p>
              <div className="flex items-center gap-2 mt-2">
                <span className="grid place-items-center size-8 rounded-full shrink-0 u-background-color-mix-in-srgb-color-primary-500-15-transparen">
                  <i className="icon-clock text-[14px] u-color-color-primary-600" />
                </span>
                <span className="font-display font-bold text-[19px]">06:42:18</span>
              </div>
              <button
                type="button"
                className="btn btn-primary !text-[11.5px] mt-2.5 w-full justify-center"
                onClick={() => setCopilotOpen(true)}
              >
                <i className="icon-sparkles text-[12px]" />
                Ask Copilot
              </button>
            </div>
          </div>
        </div>
        {/* ============ Executive Marketplace Intelligence Hero ============ */}
        <div className="bento-grid">
          <div className="col-span-12 lg:col-span-4 rounded-2xl p-[1.5px] animate-rise-in food-delivery-gmv-card-gradient">
            <div className="rounded-2xl h-full p-5 lg:p-6 u-background-surface-raised">
              <div className="flex items-center justify-between mb-1">
                <p className="text-[11px] font-semibold uppercase tracking-wide u-color-text-tertiary">
                  Marketplace Health Score
                </p>
                <span className="badge-soft badge-success !text-[10px]">عالی</span>
              </div>
              <div className="u-height-210px">
                <Chart
                  type="radialBar"
                  height={210}
                  options={marketplaceHealthOptions(palette)}
                  series={marketplaceHealthSeries}
                />
              </div>
              <div className="flex flex-wrap justify-center gap-x-3 gap-y-1.5 mt-1">
                <span className="flex items-center gap-1 text-[10.5px]">
                  <span className="size-1.5 rounded-full bg-[#24997C]" />
                  به‌موقع<strong>94.6%</strong>
                </span>
                <span className="flex items-center gap-1 text-[10.5px]">
                  <span className="size-1.5 rounded-full bg-[#1D7A63]" />
                  CSAT <strong>4.81</strong>
                </span>
                <span className="flex items-center gap-1 text-[10.5px]">
                  <span className="size-1.5 rounded-full bg-[#165C4A]" />
                  بهره‌برداری<strong>78.2%</strong>
                </span>
              </div>
              <p className="text-[12px] text-center mt-3 u-color-text-tertiary">Operating smoothly across all metros</p>
              <div className="grid grid-cols-2 gap-2.5 mt-4 pt-4 border-t u-border-color-border-subtle">
                <div className="flex items-center justify-between text-[11.5px]">
                  <span className="u-color-text-tertiary">7-day avg</span>
                  <span className="font-semibold">94</span>
                </div>
                <div className="flex items-center justify-between text-[11.5px]">
                  <span className="u-color-text-tertiary">روند</span>
                  <span className="font-semibold flex items-center gap-1 u-color-color-success-600">
                    <i className="icon-arrow-up-right text-[10px]" />
                    +2 pts
                  </span>
                </div>
              </div>
            </div>
          </div>
          <div className="surface-card is-interactive col-span-12 lg:col-span-8 p-5 lg:p-6 animate-rise-in">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="font-display font-bold text-[15px]">Executive Marketplace Snapshot</h2>
                <p className="text-[11.5px] mt-0.5 u-color-text-tertiary">
                  Live across Metro North, Metro South, Bayview, Lakeside, Harborfront &amp; Uptown Grid
                </p>
              </div>
              <div className="w-[130px] h-[40px]">
                <Chart type="area" height={40} options={gmvSparklineOptions} series={gmvSparklineSeries} />
              </div>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
              <div className="rounded-xl p-3 u-background-surface-sunken">
                <p className="text-[10px] u-color-text-tertiary">Orders Today</p>
                <p className="font-display font-bold text-[17px] mt-0.5">18,942</p>
                <span className="badge-soft badge-success !text-[9.5px] mt-1 inline-flex">
                  <i className="icon-arrow-up-right text-[8px]" />
                  11.4%
                </span>
              </div>
              <div className="rounded-xl p-3 u-background-surface-sunken">
                <p className="text-[10px] u-color-text-tertiary">Gross GMV</p>
                <p className="font-display font-bold text-[17px] mt-0.5">$486.2K</p>
                <span className="badge-soft badge-success !text-[9.5px] mt-1 inline-flex">
                  <i className="icon-arrow-up-right text-[8px]" />
                  16.8%
                </span>
              </div>
              <div className="rounded-xl p-3 u-background-surface-sunken">
                <p className="text-[10px] u-color-text-tertiary">On-Time Delivery</p>
                <p className="font-display font-bold text-[17px] mt-0.5">94.6%</p>
                <span className="badge-soft badge-success !text-[9.5px] mt-1 inline-flex">
                  <i className="icon-arrow-up-right text-[8px]" />
                  1.2pt
                </span>
              </div>
              <div className="rounded-xl p-3 u-background-surface-sunken">
                <p className="text-[10px] u-color-text-tertiary">رضایت مشتری</p>
                <p className="font-display font-bold text-[17px] mt-0.5">
                  4.81
                  <i className="icon-star text-[11px] ms-0.5 u-color-color-warning-500" />
                </p>
              </div>
              <div className="rounded-xl p-3 u-background-surface-sunken">
                <p className="text-[10px] u-color-text-tertiary">Restaurant Availability</p>
                <p className="font-display font-bold text-[17px] mt-0.5">91.3%</p>
              </div>
              <div className="rounded-xl p-3 u-background-surface-sunken">
                <p className="text-[10px] u-color-text-tertiary">Rider Utilization</p>
                <p className="font-display font-bold text-[17px] mt-0.5">78.2%</p>
              </div>
              <div className="rounded-xl p-3 u-background-surface-sunken">
                <p className="text-[10px] u-color-text-tertiary">Avg Delivery Time</p>
                <p className="font-display font-bold text-[17px] mt-0.5">27.4 min</p>
                <span className="badge-soft badge-success !text-[9.5px] mt-1 inline-flex">
                  <i className="icon-arrow-down-right text-[8px]" />
                  1.6 min
                </span>
              </div>
              <div className="rounded-xl p-3 u-background-surface-sunken">
                <p className="text-[10px] u-color-text-tertiary">Platform Revenue</p>
                <p className="font-display font-bold text-[17px] mt-0.5">$97,240</p>
              </div>
              <div className="rounded-xl p-3 u-background-surface-sunken">
                <p className="text-[10px] u-color-text-tertiary">Order Success Rate</p>
                <p className="font-display font-bold text-[17px] mt-0.5">97.8%</p>
              </div>
              <div className="rounded-xl p-3 u-background-surface-sunken">
                <p className="text-[10px] u-color-text-tertiary">Active Customers</p>
                <p className="font-display font-bold text-[17px] mt-0.5">62,410</p>
              </div>
            </div>
            <div className="ai-callout rounded-xl p-3.5 mt-4 flex items-start gap-2.5">
              <span className="grid place-items-center size-8 rounded-lg shrink-0 badge-solid-accent">
                <i className="icon-sparkles text-[14px]" />
              </span>
              <p className="text-[12px] leading-relaxed">
                <strong>AI executive summary:</strong> Marketplace operating smoothly — GMV is pacing 16.8% above last
                Thursday driven by Bayview and Lakeside dinner demand. Watch Harborfront rider supply between 6:30–8:00
                PM; projected shortfall of 22 riders at peak.
              </p>
            </div>
          </div>
        </div>
        {/* ============ Live Order Intelligence + Live Orders sidebar ============ */}
        <div className="bento-grid">
          <div className="surface-card is-interactive col-span-12 lg:col-span-8 p-5 lg:p-6 animate-rise-in">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="font-display font-bold text-[15px]">Live Order Intelligence</h2>
                <p className="text-[11.5px] mt-0.5 u-color-text-tertiary">
                  Order funnel across the marketplace · updated 4s ago
                </p>
              </div>
              <span className="badge-soft badge-info !text-[10.5px]">18,942 today</span>
            </div>
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5 mb-4">
              <div className="rounded-lg p-2.5 text-center u-background-surface-sunken">
                <p className="font-display font-bold text-[15px]">318</p>
                <p className="text-[9.5px] u-color-text-tertiary">Incoming</p>
              </div>
              <div className="rounded-lg p-2.5 text-center u-background-surface-sunken">
                <p className="font-display font-bold text-[15px]">648</p>
                <p className="text-[9.5px] u-color-text-tertiary">در حال آماده‌سازی</p>
              </div>
              <div className="rounded-lg p-2.5 text-center u-background-surface-sunken">
                <p className="font-display font-bold text-[15px]">412</p>
                <p className="text-[9.5px] u-color-text-tertiary">آماده</p>
              </div>
              <div className="rounded-lg p-2.5 text-center u-background-surface-sunken">
                <p className="font-display font-bold text-[15px]">790</p>
                <p className="text-[9.5px] u-color-text-tertiary">در حال تحویل</p>
              </div>
              <div className="rounded-lg p-2.5 text-center u-background-color-mix-in-srgb-color-success-500-12-transparen">
                <p className="font-display font-bold text-[15px] u-color-color-success-600">15,904</p>
                <p className="text-[9.5px] u-color-text-tertiary">تحویل‌شده</p>
              </div>
              <div className="rounded-lg p-2.5 text-center u-background-color-mix-in-srgb-color-danger-500-12-transparent">
                <p className="font-display font-bold text-[15px] u-color-color-danger-500">222</p>
                <p className="text-[9.5px] u-color-text-tertiary">لغوشده</p>
              </div>
            </div>
            {/* No fixed-height wrapper: with its axis the chart is taller than 200px. */}
            <Chart type="area" height={200} options={hourlyOrdersOptions} series={hourlyOrdersSeries} />
          </div>
          <div className="surface-card is-interactive col-span-12 lg:col-span-4 p-5 animate-rise-in">
            <div className="flex items-center justify-between mb-3.5">
              <h2 className="font-display font-bold text-[14px]">Live Orders Feed</h2>
              <span className="badge-soft badge-info !text-[10px]">real-time</span>
            </div>
            <ul className="space-y-2 -mx-1 max-h-[320px] overflow-y-auto scroll-thin">
              <li className="flex items-center gap-3 p-2 border-s-[3px] transition-colors hover:bg-[var(--surface-sunken)] border-[var(--color-warning-500)] bg-[color-mix(in_srgb,var(--color-warning-500)_5%,transparent)]">
                <span className="grid place-items-center size-9 rounded-full shrink-0 badge-solid-warning font-display font-bold text-[12px] shadow-sm">
                  NT
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-center gap-1.5">
                    <span className="text-[12.5px] font-semibold truncate">Nonna's Table</span>
                    <span className="text-[10px] shrink-0 u-color-text-tertiary">#MP-77201</span>
                  </span>
                  <span className="block text-[11px] u-color-text-tertiary">Bayview · $34.20</span>
                </span>
                <span className="badge-soft badge-warning !text-[10px] shrink-0 font-semibold">در حال آماده‌سازی</span>
              </li>
              <li className="flex items-center gap-3 p-2 border-s-[3px] transition-colors hover:bg-[var(--surface-sunken)] border-[var(--color-info-500)] bg-[color-mix(in_srgb,var(--color-info-500)_5%,transparent)]">
                <span className="grid place-items-center size-9 rounded-full shrink-0 badge-solid-info font-display font-bold text-[12px] shadow-sm">
                  GD
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-center gap-1.5">
                    <span className="text-[12.5px] font-semibold truncate">Golden Dragon Wok</span>
                    <span className="text-[10px] shrink-0 u-color-text-tertiary">#MP-77198</span>
                  </span>
                  <span className="block text-[11px] u-color-text-tertiary">Metro North · $19.80</span>
                </span>
                <span className="badge-soft badge-info !text-[10px] shrink-0 font-semibold">آماده</span>
              </li>
              <li className="flex items-center gap-3 p-2 border-s-[3px] transition-colors hover:bg-[var(--surface-sunken)] u-border-color-color-success-500_background-color-mix-in-srgb">
                <span className="grid place-items-center size-9 rounded-full shrink-0 badge-solid-success font-display font-bold text-[12px] shadow-sm">
                  TV
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-center gap-1.5">
                    <span className="text-[12.5px] font-semibold truncate">Taco Vivo</span>
                    <span className="text-[10px] shrink-0 u-color-text-tertiary">#MP-77190</span>
                  </span>
                  <span className="block text-[11px] u-color-text-tertiary">Lakeside · $27.40</span>
                </span>
                <span className="badge-soft badge-success !text-[10px] shrink-0 font-semibold">در حال تحویل</span>
              </li>
              <li className="flex items-center gap-3 p-2 border-s-[3px] transition-colors hover:bg-[var(--surface-sunken)] u-border-color-text-tertiary_background-surface-sunken">
                <span className="grid place-items-center size-9 rounded-full shrink-0 badge-solid-neutral font-display font-bold text-[12px] shadow-sm">
                  SS
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-center gap-1.5">
                    <span className="text-[12.5px] font-semibold truncate">Sakura Sushi House</span>
                    <span className="text-[10px] shrink-0 u-color-text-tertiary">#MP-77186</span>
                  </span>
                  <span className="block text-[11px] u-color-text-tertiary">Harborfront · $52.10</span>
                </span>
                <span className="badge-soft badge-neutral !text-[10px] shrink-0 font-semibold">New</span>
              </li>
              <li className="flex items-center gap-3 p-2 border-s-[3px] transition-colors hover:bg-[var(--surface-sunken)] u-border-color-color-success-500_background-color-mix-in-srgb">
                <span className="grid place-items-center size-9 rounded-full shrink-0 badge-solid-success font-display font-bold text-[12px] shadow-sm">
                  SA
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-center gap-1.5">
                    <span className="text-[12.5px] font-semibold truncate">Spice Alley Grill</span>
                    <span className="text-[10px] shrink-0 u-color-text-tertiary">#MP-77179</span>
                  </span>
                  <span className="block text-[11px] u-color-text-tertiary">Uptown Grid · $41.90</span>
                </span>
                <span className="badge-soft badge-success !text-[10px] shrink-0 font-semibold">تحویل‌شده</span>
              </li>
              <li className="flex items-center gap-3 p-2 border-s-[3px] transition-colors hover:bg-[var(--surface-sunken)] border-[var(--color-danger-500)] bg-[color-mix(in_srgb,var(--color-danger-500)_5%,transparent)]">
                <span className="grid place-items-center size-9 rounded-full shrink-0 badge-solid-danger font-display font-bold text-[12px] shadow-sm">
                  BB
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-center gap-1.5">
                    <span className="text-[12.5px] font-semibold truncate">Basil &amp; Bloom Cafe</span>
                    <span className="text-[10px] shrink-0 u-color-text-tertiary">#MP-77174</span>
                  </span>
                  <span className="block text-[11px] u-color-text-tertiary">Old Port · $22.60</span>
                </span>
                <span className="badge-soft badge-danger !text-[10px] shrink-0 font-semibold">لغوشده</span>
              </li>
            </ul>
          </div>
        </div>
        {/* ============ Live Dispatch Center + Zone Map + Available Riders ============ */}
        <div className="bento-grid">
          <div className="surface-card is-interactive col-span-12 lg:col-span-4 p-5 lg:p-6 animate-rise-in">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display font-bold text-[15px]">Live Dispatch Center</h2>
              <span className="badge-soft badge-success !text-[10px]">Auto-dispatch on</span>
            </div>
            <div className="grid grid-cols-2 gap-2.5 mb-4">
              <div className="rounded-xl p-3 text-center u-background-color-mix-in-srgb-color-success-500-12-transparen">
                <p className="font-display font-extrabold text-[19px] u-color-color-success-600 counter-up">1,860</p>
                <p className="text-[10px] mt-0.5 u-color-text-tertiary">Available Riders</p>
              </div>
              <div className="rounded-xl p-3 text-center u-background-color-mix-in-srgb-color-info-500-12-transparent">
                <p className="font-display font-extrabold text-[19px] u-color-color-info-500 counter-up">1,222</p>
                <p className="text-[10px] mt-0.5 u-color-text-tertiary">Assigned Riders</p>
              </div>
            </div>
            <p className="text-[11px] font-semibold mb-1.5">Fleet capacity</p>
            <div className="h-2 rounded-full overflow-hidden mb-4 u-background-surface-sunken">
              <div className="h-full rounded-full w-[78%] food-delivery-fulfillment-gradient" />
            </div>
            <h3 className="text-[11.5px] font-bold uppercase tracking-wide mb-2 u-color-text-tertiary">
              AI Dispatch Suggestions
            </h3>
            <div className="space-y-2">
              <div className="ai-callout rounded-xl p-2.5">
                <p className="text-[11px] leading-snug font-medium">
                  Assign Marcus Webb to #MP-77201 — 380m away, 96% acceptance rate.
                </p>
              </div>
              <div className="ai-callout rounded-xl p-2.5">
                <p className="text-[11px] leading-snug font-medium">
                  Batch #MP-77190 + #MP-77188 — both to Lakeview Terraces, 250m apart.
                </p>
              </div>
            </div>
            <div className="flex items-center justify-between mt-4 text-[11px]">
              <span className="u-color-text-tertiary">Dispatch efficiency</span>
              <span className="font-semibold u-color-color-success-600">96.4%</span>
            </div>
            <div className="flex items-center justify-between mt-1.5 text-[11px]">
              <span className="u-color-text-tertiary">Avg pickup time</span>
              <span className="font-semibold">4.2 min</span>
            </div>
            <div className="flex items-center justify-between mt-1.5 text-[11px]">
              <span className="u-color-text-tertiary">Avg delay time</span>
              <span className="font-semibold">2.8 min</span>
            </div>
            <div className="flex items-center justify-between mt-1.5 text-[11px]">
              <span className="u-color-text-tertiary">Avg Deliver Per day</span>
              <span className="font-semibold">12</span>
            </div>
          </div>
          {/* Interactive Zone Map */}
          <div className="col-span-12 lg:col-span-8 rounded-2xl p-[1.5px] animate-rise-in u-background-linear-gradient-120deg-color-primary-500-color-ac">
            <div className="rounded-2xl overflow-hidden u-background-surface-raised">
              <div className="flex items-center justify-between gap-3 p-4 pb-0">
                <div>
                  <h2 className="font-display font-bold text-[15px] flex items-center gap-2">
                    Interactive Delivery Zone Map{" "}
                    <span className="badge-soft badge-success !text-[10px]">
                      <span className="size-1.5 rounded-full bg-current animate-pulse" />
                      زنده
                    </span>
                  </h2>
                  <p className="text-[11.5px] mt-0.5 u-color-text-tertiary">
                    Hot zones &amp; demand density · 6 metros
                  </p>
                </div>
                <div className="flex items-center gap-1.5">
                  <button type="button" className="header-icon-btn" aria-label="Zoom in">
                    <i className="icon-plus text-[13px]" />
                  </button>
                  <button type="button" className="header-icon-btn" aria-label="Zoom out">
                    <i className="icon-minus text-[13px]" />
                  </button>
                  <button type="button" className="header-icon-btn" aria-label="Expand map">
                    <i className="icon-maximize-2 text-[13px]" />
                  </button>
                </div>
              </div>
              <div className="relative m-4 rounded-xl overflow-hidden h-[320px] bg-[var(--surface-sunken)]">
                <iframe
                  className="absolute inset-0 w-full h-full border-0 [filter:saturate(.85)_contrast(1.02)]"
                  title="Map of the Metro North delivery zone"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  src="https://www.google.com/maps?q=London,UK&output=embed"
                />
                <div className="absolute inset-0 pointer-events-none bg-[color-mix(in_srgb,var(--surface-sunken)_10%,transparent)]" />
                <span className="absolute top-3 left-3 text-[10px] font-bold uppercase tracking-wide px-2 py-1 rounded-md u-background-surface-raised_color-text-tertiary">
                  Metro North
                </span>
                <span className="absolute top-3 right-3 flex items-center gap-1 text-[10px] font-bold uppercase tracking-wide px-2 py-1 rounded-md badge-solid-danger">
                  Bayview · hot
                </span>
                <span className="absolute bottom-3 left-3 text-[10px] font-bold uppercase tracking-wide px-2 py-1 rounded-md u-background-surface-raised_color-text-tertiary">
                  Lakeside
                </span>
                <span className="absolute bottom-3 right-3 flex items-center gap-1 text-[10px] font-bold uppercase tracking-wide px-2 py-1 rounded-md badge-solid-warning">
                  Harborfront · low riders
                </span>
                <span className="absolute top-[42%] left-[46%] text-[10px] font-bold uppercase tracking-wide px-2 py-1 rounded-md u-background-surface-raised_color-text-tertiary">
                  Uptown Grid
                </span>
                <span className="absolute top-[20%] left-[20%]">
                  <span className="absolute inset-0 rounded-full animate-ping u-background-color-danger-500_opacity-5" />
                  <span className="relative block size-3 rounded-full border-2 u-background-color-danger-500_border-color-surface-raised" />
                </span>
                <span className="absolute top-[30%] left-[68%]">
                  <span className="absolute inset-0 rounded-full animate-ping u-background-color-danger-500_opacity-5" />
                  <span className="relative block size-3 rounded-full border-2 u-background-color-danger-500_border-color-surface-raised" />
                </span>
                <span className="absolute top-[55%] left-[30%]">
                  <span className="absolute inset-0 rounded-full animate-ping u-background-color-success-500_opacity-5" />
                  <span className="relative block size-3 rounded-full border-2 u-background-color-success-500_border-color-surface-raised" />
                </span>
                <span className="absolute top-[68%] left-[74%]">
                  <span className="absolute inset-0 rounded-full animate-ping bg-[var(--color-warning-500)] opacity-[.5]" />
                  <span className="relative block size-3 rounded-full border-2 u-background-color-warning-500_border-color-surface-raised" />
                </span>
                <span className="absolute top-[44%] left-[48%]">
                  <span className="absolute inset-0 rounded-full animate-ping bg-[var(--color-info-500)] opacity-[.5]" />
                  <span className="relative block size-3 rounded-full border-2 u-background-color-info-500_border-color-surface-raised" />
                </span>
                <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-2 rounded-xl px-3 py-2 backdrop-blur-[14px] bg-[color-mix(in_srgb,var(--surface-raised)_65%,transparent)] border-[1px_solid_var(--border-subtle)]">
                  <div className="text-center px-2">
                    <p className="text-[9px] u-color-text-tertiary">Riders Live</p>
                    <p className="font-bold text-[13px]">3,082</p>
                  </div>
                  <div className="w-px h-6 u-background-border-subtle" />
                  <div className="text-center px-2">
                    <p className="text-[9px] u-color-text-tertiary">در حال حمل</p>
                    <p className="font-bold text-[13px]">790</p>
                  </div>
                  <div className="w-px h-6 u-background-border-subtle" />
                  <div className="text-center px-2">
                    <p className="text-[9px] u-color-text-tertiary">با تأخیر</p>
                    <p className="font-bold text-[13px] u-color-color-danger-500">22</p>
                  </div>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-3 px-4 pb-4 text-[11px]">
                <span className="flex items-center gap-1.5">
                  <span className="size-2 rounded-full u-background-color-danger-500" />
                  Hot demand
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="size-2 rounded-full u-background-color-warning-500" />
                  Low rider supply
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="size-2 rounded-full u-background-color-success-500" />
                  Balanced
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="size-2 rounded-full u-background-color-info-500" />
                  Restaurant cluster
                </span>
              </div>
            </div>
          </div>
        </div>
        {/* ============ Rider Locations (live) + AI Route Suggestions ============ */}
        <div className="bento-grid">
          <div className="surface-card is-interactive col-span-12 lg:col-span-4 p-5 animate-rise-in">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display font-bold text-[15px]">Rider Locations</h2>
              <div className="flex items-center gap-1">
                <span className="badge-soft badge-success !text-[10px] me-1">6 live</span>
                <button type="button" className="header-icon-btn" aria-label="جمع‌شونده">
                  <i className="icon-chevron-up text-[12px]" />
                </button>
              </div>
            </div>
            <ul className="space-y-1 -mx-1.5 max-h-[420px] overflow-y-auto scroll-thin">
              <li className="flex items-center gap-3 px-1.5 py-2.5 rounded-lg hover:bg-[var(--surface-sunken)] cursor-pointer">
                <span className="relative shrink-0">
                  <ImageWithBasePath
                    src="assets/img/avatar/avatar-11.jpg"
                    className="size-9 rounded-full"
                    alt="Marcus Webb profile photo"
                  />
                  <span className="absolute -bottom-0.5 -end-0.5 size-2.5 rounded-full border-2 u-background-color-success-500_border-color-surface-raised_ani" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-[12.5px] font-semibold truncate">Marcus Webb</p>
                    <span className="text-[10.5px] shrink-0 u-color-text-tertiary">6s ago</span>
                  </div>
                  <p className="text-[11.5px] truncate u-color-text-tertiary">Downtown Loop · 1.2 km away</p>
                </div>
              </li>
              <li className="flex items-center gap-3 px-1.5 py-2.5 rounded-lg hover:bg-[var(--surface-sunken)] cursor-pointer">
                <span className="relative shrink-0">
                  <ImageWithBasePath
                    src="assets/img/avatar/avatar-14.jpg"
                    className="size-9 rounded-full"
                    alt="Elena Petrova profile photo"
                  />
                  <span className="absolute -bottom-0.5 -end-0.5 size-2.5 rounded-full border-2 bg-[var(--color-warning-500)] border-[var(--surface-raised)] [animation:var(--animate-count-pulse)]" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-[12.5px] font-semibold truncate">Elena Petrova</p>
                    <span className="text-[10.5px] shrink-0 u-color-text-tertiary">14s ago</span>
                  </div>
                  <p className="text-[11.5px] truncate u-color-text-tertiary">Riverside · en route, 4 min ETA</p>
                </div>
              </li>
              <li className="flex items-center gap-3 px-1.5 py-2.5 rounded-lg hover:bg-[var(--surface-sunken)] cursor-pointer">
                <span className="relative shrink-0">
                  <ImageWithBasePath
                    src="assets/img/avatar/avatar-06.jpg"
                    className="size-9 rounded-full"
                    alt="Tyler Osei profile photo"
                  />
                  <span className="absolute -bottom-0.5 -end-0.5 size-2.5 rounded-full border-2 u-background-color-success-500_border-color-surface-raised_ani" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-[12.5px] font-semibold truncate">Tyler Osei</p>
                    <span className="text-[10.5px] shrink-0 u-color-text-tertiary">21s ago</span>
                  </div>
                  <p className="text-[11.5px] truncate u-color-text-tertiary">Old Town Market · picking up order</p>
                </div>
              </li>
              <li className="flex items-center gap-3 px-1.5 py-2.5 rounded-lg hover:bg-[var(--surface-sunken)] cursor-pointer">
                <span className="relative shrink-0">
                  <ImageWithBasePath
                    src="assets/img/avatar/avatar-19.jpg"
                    className="size-9 rounded-full"
                    alt="Priya Nair profile photo"
                  />
                  <span className="absolute -bottom-0.5 -end-0.5 size-2.5 rounded-full border-2 u-background-color-danger-500_border-color-surface-raised" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-[12.5px] font-semibold truncate">Priya Nair</p>
                    <span className="text-[10.5px] shrink-0 u-color-text-tertiary">48s ago</span>
                  </div>
                  <p className="text-[11.5px] truncate u-color-text-tertiary">Maple Heights · delayed, traffic</p>
                </div>
              </li>
              <li className="flex items-center gap-3 px-1.5 py-2.5 rounded-lg hover:bg-[var(--surface-sunken)] cursor-pointer">
                <span className="relative shrink-0">
                  <ImageWithBasePath
                    src="assets/img/avatar/avatar-22.jpg"
                    className="size-9 rounded-full"
                    alt="Ahmed Farouk profile photo"
                  />
                  <span className="absolute -bottom-0.5 -end-0.5 size-2.5 rounded-full border-2 u-background-color-success-500_border-color-surface-raised_ani" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-[12.5px] font-semibold truncate">Ahmed Farouk</p>
                    <span className="text-[10.5px] shrink-0 u-color-text-tertiary">1m ago</span>
                  </div>
                  <p className="text-[11.5px] truncate u-color-text-tertiary">Downtown Loop · 2.8 km away</p>
                </div>
              </li>
              <li className="flex items-center gap-3 px-1.5 py-2.5 rounded-lg hover:bg-[var(--surface-sunken)] cursor-pointer">
                <span className="relative shrink-0">
                  <ImageWithBasePath
                    src="assets/img/avatar/avatar-09.jpg"
                    className="size-9 rounded-full"
                    alt="Lucia Moretti profile photo"
                  />
                  <span className="absolute -bottom-0.5 -end-0.5 size-2.5 rounded-full border-2 bg-[var(--color-info-500)] border-[var(--surface-raised)] [animation:var(--animate-count-pulse)]" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-[12.5px] font-semibold truncate">Lucia Moretti</p>
                    <span className="text-[10.5px] shrink-0 u-color-text-tertiary">1m ago</span>
                  </div>
                  <p className="text-[11.5px] truncate u-color-text-tertiary">Riverside · heading to hub</p>
                </div>
              </li>
            </ul>
          </div>
          <div className="surface-card is-interactive col-span-12 lg:col-span-8 p-5 lg:p-6 animate-rise-in">
            <div className="flex items-center justify-between mb-3.5">
              <h2 className="font-display font-bold text-[15px] flex items-center gap-1.5">
                <i className="icon-sparkles text-[13px] u-color-color-accent-500" />
                AI Route Suggestions
              </h2>
              <span className="badge-soft badge-info !text-[10px]">3 active</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              <div className="ai-callout rounded-xl p-3 flex flex-col justify-between">
                <p className="text-[11.5px] leading-snug font-medium">
                  Reroute Priya Nair via 5th Ave — current path adds 6 min due to Maple Heights congestion.
                </p>
                <button type="button" className="btn btn-outline !text-[10.5px] !py-1 mt-2.5 self-start">
                  Apply reroute
                </button>
              </div>
              <div className="ai-callout rounded-xl p-3 flex flex-col justify-between">
                <p className="text-[11.5px] leading-snug font-medium">
                  Batch #FD-38293 and #FD-38295 — both head to Riverside within 400m of each other.
                </p>
                <button type="button" className="btn btn-outline !text-[10.5px] !py-1 mt-2.5 self-start">
                  Batch orders
                </button>
              </div>
              <div className="ai-callout rounded-xl p-3 flex flex-col justify-between">
                <p className="text-[11.5px] leading-snug font-medium">
                  Pre-position 3 riders near Old Town Market ahead of the 6 PM dinner surge.
                </p>
                <button type="button" className="btn btn-outline !text-[10.5px] !py-1 mt-2.5 self-start">
                  Pre-position
                </button>
              </div>
            </div>
            <h3 className="text-[11.5px] font-bold uppercase tracking-wide mt-5 mb-2.5 u-color-text-tertiary">
              Route Optimization Impact · Today
            </h3>
            <div className="grid grid-cols-3 gap-2.5 mb-5">
              <div className="rounded-lg p-2.5 text-center u-background-surface-sunken">
                <p className="font-display font-bold text-[16px] u-color-color-success-600 counter-up">412 min</p>
                <p className="text-[9.5px] mt-0.5 u-color-text-tertiary">Time saved</p>
              </div>
              <div className="rounded-lg p-2.5 text-center u-background-surface-sunken">
                <p className="font-display font-bold text-[16px] u-color-color-success-600 counter-up">186 km</p>
                <p className="text-[9.5px] mt-0.5 u-color-text-tertiary">Distance saved</p>
              </div>
              <div className="rounded-lg p-2.5 text-center u-background-surface-sunken">
                <p className="font-display font-bold text-[16px] u-color-color-success-600 counter-up">1,240</p>
                <p className="text-[9.5px] mt-0.5 u-color-text-tertiary">Orders batched</p>
              </div>
            </div>
            <h3 className="text-[11.5px] font-bold uppercase tracking-wide mb-2.5 u-color-text-tertiary">
              Active Reroutes In Progress
            </h3>
            <ul className="space-y-0">
              <li className="flex items-center justify-between py-2 border-b u-border-color-border-subtle">
                <span className="flex items-center gap-2 text-[11.5px] font-medium">
                  <i className="icon-route text-[13px] u-color-color-primary-500" />
                  Priya Nair · via 5th Ave
                </span>
                <span className="badge-soft badge-primary !text-[10px]">2 of 6 min</span>
              </li>
              <li className="flex items-center justify-between py-2 border-b u-border-color-border-subtle">
                <span className="flex items-center gap-2 text-[11.5px] font-medium">
                  <i className="icon-package text-[13px] u-color-color-warning-500" />
                  Batch #FD-38293 / #FD-38295
                </span>
                <span className="badge-soft badge-warning !text-[10px]">Pending pickup</span>
              </li>
              <li className="flex items-center justify-between py-2">
                <span className="flex items-center gap-2 text-[11.5px] font-medium">
                  <i className="icon-map-pin text-[13px] u-color-color-info-500" />
                  Pre-position · Old Town Market
                </span>
                <span className="badge-soft badge-info !text-[10px]">1 of 3 moved</span>
              </li>
            </ul>
          </div>
        </div>
        {/* ============ Restaurant Partner Performance + Rider Analytics ============ */}
        <div className="bento-grid">
          <div className="surface-card is-interactive col-span-12 lg:col-span-6 p-5 lg:p-6 animate-rise-in">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="font-display font-bold text-[15px]">Restaurant Partner Performance</h2>
                <p className="text-[11.5px] mt-0.5 u-color-text-tertiary">
                  2,184 partners · 1,994 online · 190 offline
                </p>
              </div>
              <Link to="#" className="text-[11.5px] font-semibold u-color-color-primary-600">
                مشاهده همه
              </Link>
            </div>
            <div className="grid grid-cols-3 gap-2.5 mb-4">
              <div className="rounded-lg p-2.5 text-center u-background-surface-sunken">
                <p className="font-display font-bold text-[15px]">14.2 min</p>
                <p className="text-[9.5px] u-color-text-tertiary">Avg prep time</p>
              </div>
              <div className="rounded-lg p-2.5 text-center u-background-surface-sunken">
                <p className="font-display font-bold text-[15px]">96.1%</p>
                <p className="text-[9.5px] u-color-text-tertiary">Acceptance rate</p>
              </div>
              <div className="rounded-lg p-2.5 text-center u-background-surface-sunken">
                <p className="font-display font-bold text-[15px]">1.6%</p>
                <p className="text-[9.5px] u-color-text-tertiary">Cancellation rate</p>
              </div>
            </div>
            <h3 className="text-[11.5px] font-bold uppercase tracking-wide mb-2 u-color-text-tertiary">
              Top Performing Restaurants
            </h3>
            <ul className="space-y-2.5">
              <li className="flex items-center justify-between py-2">
                <span className="flex items-center gap-2.5">
                  <span className="grid place-items-center size-6 rounded-full text-[10px] font-bold badge-solid-neutral">
                    1
                  </span>
                  <span className="text-[12px] font-medium">Nonna's Table · Bayview</span>
                </span>
                <span className="text-end">
                  <span className="block font-semibold text-[12px]">$14,820 GMV</span>
                  <span className="block text-[10px] u-color-text-tertiary">
                    4.92 <i className="icon-star u-color-color-warning-500" />
                  </span>
                </span>
              </li>
              <li className="flex items-center justify-between py-2">
                <span className="flex items-center gap-2.5">
                  <span className="grid place-items-center size-6 rounded-full text-[10px] font-bold badge-solid-neutral">
                    2
                  </span>
                  <span className="text-[12px] font-medium">Golden Dragon Wok · Metro North</span>
                </span>
                <span className="text-end">
                  <span className="block font-semibold text-[12px]">$12,940 GMV</span>
                  <span className="block text-[10px] u-color-text-tertiary">
                    4.78 <i className="icon-star u-color-color-warning-500" />
                  </span>
                </span>
              </li>
              <li className="flex items-center justify-between py-2">
                <span className="flex items-center gap-2.5">
                  <span className="grid place-items-center size-6 rounded-full text-[10px] font-bold badge-solid-neutral">
                    3
                  </span>
                  <span className="text-[12px] font-medium">Sakura Sushi House · Harborfront</span>
                </span>
                <span className="text-end">
                  <span className="block font-semibold text-[12px]">$11,360 GMV</span>
                  <span className="block text-[10px] u-color-text-tertiary">
                    4.85 <i className="icon-star u-color-color-warning-500" />
                  </span>
                </span>
              </li>
              <li className="flex items-center justify-between py-2">
                <span className="flex items-center gap-2.5">
                  <span className="grid place-items-center size-6 rounded-full text-[10px] font-bold badge-solid-neutral">
                    4
                  </span>
                  <span className="text-[12px] font-medium">Spice Alley Grill · Uptown Grid</span>
                </span>
                <span className="text-end">
                  <span className="block font-semibold text-[12px]">$9,880 GMV</span>
                  <span className="block text-[10px] u-color-text-tertiary">
                    4.69 <i className="icon-star u-color-color-warning-500" />
                  </span>
                </span>
              </li>
              <li className="flex items-center justify-between py-2">
                <span className="flex items-center gap-2.5">
                  <span className="grid place-items-center size-6 rounded-full text-[10px] font-bold badge-solid-neutral">
                    5
                  </span>
                  <span className="text-[12px] font-medium">Taco Vivo · Lakeside</span>
                </span>
                <span className="text-end">
                  <span className="block font-semibold text-[12px]">$8,420 GMV</span>
                  <span className="block text-[10px] u-color-text-tertiary">
                    4.61 <i className="icon-star u-color-color-warning-500" />
                  </span>
                </span>
              </li>
            </ul>
          </div>
          <div className="surface-card is-interactive col-span-12 lg:col-span-6 p-5 lg:p-6 animate-rise-in">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h2 className="font-display font-bold text-[15px]">Delivery Partner (Rider) Analytics</h2>
                <p className="text-[11.5px] mt-0.5 flex items-center gap-1.5 u-color-text-tertiary">
                  <span className="inline-block size-1.5 rounded-full u-background-color-success-500" />
                  3,082 of 3,940 riders online
                </p>
              </div>
              <Link to="#" className="text-[11.5px] font-semibold shrink-0 u-color-color-primary-600">
                View fleet
              </Link>
            </div>
            <div className="flex items-center gap-4 mb-5 pb-4 u-border-bottom-1px-solid-border-subtle">
              <div className="relative grid place-items-center shrink-0 u-width-64px_height-64px">
                <svg viewBox="0 0 36 36" className="-rotate-90 u-width-64px_height-64px">
                  <circle cx={18} cy={18} r="15.5" fill="none" stroke="var(--surface-sunken)" strokeWidth={3} />
                  <circle
                    cx={18}
                    cy={18}
                    r="15.5"
                    fill="none"
                    stroke="var(--color-primary-600)"
                    strokeWidth={3}
                    strokeLinecap="round"
                    strokeDasharray="97.4"
                    strokeDashoffset="5.1"
                  />
                </svg>
                <span className="absolute font-display font-bold text-[13px] counter-up">94.8%</span>
              </div>
              <div className="grid grid-cols-2 gap-x-4 gap-y-2 flex-1">
                <div>
                  <p className="font-display font-bold text-[15px] leading-none counter-up">15,904</p>
                  <p className="text-[9.5px] mt-1 u-color-text-tertiary">Completed today</p>
                </div>
                <div>
                  <p className="font-display font-bold text-[15px] leading-none counter-up">
                    4.87 <i className="icon-star text-[11px] u-color-color-warning-500" />
                  </p>
                  <p className="text-[9.5px] mt-1 u-color-text-tertiary">Avg rider rating</p>
                </div>
                <div>
                  <p className="font-display font-bold text-[15px] leading-none u-color-color-primary-600">
                    Acceptance
                  </p>
                  <p className="text-[9.5px] mt-1 u-color-text-tertiary">94.8% of offers taken</p>
                </div>
                <div>
                  <p className="font-display font-bold text-[15px] leading-none u-color-color-success-600-var-color-success-500">
                    1.6%
                  </p>
                  <p className="text-[9.5px] mt-1 u-color-text-tertiary">Cancellation rate</p>
                </div>
              </div>
            </div>
            <h3 className="text-[11.5px] font-bold uppercase tracking-wide mb-2 u-color-text-tertiary">
              Top Performing Riders
            </h3>
            <ul>
              <li className="flex items-center gap-3 py-2.5 u-border-bottom-1px-solid-border-subtle">
                <span className="grid place-items-center size-6 rounded-full text-[10px] font-bold shrink-0 bg-[color-mix(in_srgb,var(--color-warning-500)_16%,transparent)] text-[var(--color-warning-600,var(--color-warning-500))]">
                  1
                </span>
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-11.jpg"
                  className="size-8 rounded-full shrink-0"
                  alt="Marcus Webb profile photo"
                />
                <span className="flex-1 min-w-0">
                  <span className="block text-[12px] font-semibold truncate">Marcus Webb</span>
                  <span className="block text-[10px] u-color-text-tertiary">
                    58.4 km today · 4.96 <i className="icon-star u-color-color-warning-500" />
                  </span>
                </span>
                <span className="text-end shrink-0">
                  <span className="block text-[13px] font-bold font-display">142</span>
                  <span className="block text-[9.5px] u-color-text-tertiary">تحویل‌ها</span>
                </span>
              </li>
              <li className="flex items-center gap-3 py-2.5 u-border-bottom-1px-solid-border-subtle">
                <span className="grid place-items-center size-6 rounded-full text-[10px] font-bold shrink-0 badge-solid-neutral">
                  2
                </span>
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-14.jpg"
                  className="size-8 rounded-full shrink-0"
                  alt="Elena Petrova profile photo"
                />
                <span className="flex-1 min-w-0">
                  <span className="block text-[12px] font-semibold truncate">Elena Petrova</span>
                  <span className="block text-[10px] u-color-text-tertiary">
                    51.1 km today · 4.94 <i className="icon-star u-color-color-warning-500" />
                  </span>
                </span>
                <span className="text-end shrink-0">
                  <span className="block text-[13px] font-bold font-display">128</span>
                  <span className="block text-[9.5px] u-color-text-tertiary">تحویل‌ها</span>
                </span>
              </li>
              <li className="flex items-center gap-3 py-2.5 u-border-bottom-1px-solid-border-subtle">
                <span className="grid place-items-center size-6 rounded-full text-[10px] font-bold shrink-0 badge-solid-neutral">
                  3
                </span>
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-06.jpg"
                  className="size-8 rounded-full shrink-0"
                  alt="Tyler Osei profile photo"
                />
                <span className="flex-1 min-w-0">
                  <span className="block text-[12px] font-semibold truncate">Tyler Osei</span>
                  <span className="block text-[10px] u-color-text-tertiary">
                    44.6 km today · 4.91 <i className="icon-star u-color-color-warning-500" />
                  </span>
                </span>
                <span className="text-end shrink-0">
                  <span className="block text-[13px] font-bold font-display">119</span>
                  <span className="block text-[9.5px] u-color-text-tertiary">تحویل‌ها</span>
                </span>
              </li>
              <li className="flex items-center gap-3 py-2.5">
                <span className="grid place-items-center size-6 rounded-full text-[10px] font-bold shrink-0 badge-solid-neutral">
                  4
                </span>
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-19.jpg"
                  className="size-8 rounded-full shrink-0"
                  alt="Priya Nair profile photo"
                />
                <span className="flex-1 min-w-0">
                  <span className="block text-[12px] font-semibold truncate">Priya Nair</span>
                  <span className="block text-[10px] u-color-text-tertiary">
                    39.7 km today · 4.88 <i className="icon-star u-color-color-warning-500" />
                  </span>
                </span>
                <span className="text-end shrink-0">
                  <span className="block text-[13px] font-bold font-display">104</span>
                  <span className="block text-[9.5px] u-color-text-tertiary">تحویل‌ها</span>
                </span>
              </li>
            </ul>
          </div>
        </div>
        {/* ============ Customer Experience + Restaurant Alerts + Complaints ============ */}
        <div className="bento-grid">
          <div className="surface-card is-interactive col-span-12 lg:col-span-5 p-5 lg:p-6 animate-rise-in">
            <h2 className="font-display font-bold text-[15px] mb-4">Customer Experience Center</h2>
            <div className="grid grid-cols-2 gap-2.5">
              <div className="rounded-xl p-3 text-center u-background-color-mix-in-srgb-color-success-500-12-transparen">
                <p className="font-display font-extrabold text-[19px] u-color-color-success-600 counter-up">1,284</p>
                <p className="text-[10px] mt-0.5 u-color-text-tertiary">New customers</p>
              </div>
              <div className="rounded-xl p-3 text-center u-background-color-mix-in-srgb-color-info-500-12-transparent">
                <p className="font-display font-extrabold text-[19px] u-color-color-info-500 counter-up">42,690</p>
                <p className="text-[10px] mt-0.5 u-color-text-tertiary">Returning</p>
              </div>
              <div className="rounded-xl p-3 text-center bg-[color-mix(in_srgb,var(--color-accent-500)_12%,transparent)]">
                <p className="font-display font-extrabold text-[19px] u-color-color-accent-600-var-color-accent-500 counter-up">
                  6,840
                </p>
                <p className="text-[10px] mt-0.5 u-color-text-tertiary">VIP members</p>
              </div>
              <div className="rounded-xl p-3 text-center u-background-color-mix-in-srgb-color-warning-500-12-transparen">
                <p className="font-display font-extrabold text-[19px] u-color-color-warning-500 counter-up">68.4%</p>
                <p className="text-[10px] mt-0.5 u-color-text-tertiary">Repeat purchase</p>
              </div>
            </div>
            <div className="flex items-center justify-between mt-4 text-[12px]">
              <span className="u-color-text-tertiary">Avg rating</span>
              <span className="font-semibold flex items-center gap-1">
                4.81 <i className="icon-star text-[11px] u-color-color-warning-500" />
              </span>
            </div>
            <div className="flex items-center justify-between mt-1.5 text-[12px]">
              <span className="u-color-text-tertiary">Net Promoter Score</span>
              <span className="font-semibold u-color-color-success-600">+64</span>
            </div>
            <div className="flex items-center justify-between mt-1.5 text-[12px]">
              <span className="u-color-text-tertiary">Open complaints</span>
              <span className="font-semibold u-color-color-danger-500">14</span>
            </div>
          </div>
          <div className="surface-card is-interactive col-span-12 lg:col-span-7 p-5 lg:p-6 animate-rise-in">
            <div className="flex items-center justify-between mb-3.5">
              <h2 className="font-display font-bold text-[14px]">Restaurant Alerts</h2>
              <span className="badge-soft badge-danger !text-[10px]">5 flagged</span>
            </div>
            <ul className="space-y-1.5 -mx-1">
              <li className="flex items-center gap-2.5 py-2 px-2 rounded-none border-s-[3px] u-border-color-color-danger-500_background-color-mix-in-srgb-c">
                <i className="icon-alert-triangle text-[15px] shrink-0 u-color-color-danger-500" />
                <span className="min-w-0 flex-1">
                  <span className="block text-[12px] font-semibold truncate">Basil &amp; Bloom Cafe</span>
                  <span className="block text-[10.5px] u-color-text-tertiary">Prep time exceeds SLA by 9 min</span>
                </span>
                <span className="badge-soft badge-danger !text-[10px] shrink-0">بحرانی</span>
              </li>
              <li className="flex items-center gap-2.5 py-2 px-2 rounded-none border-s-[3px] u-border-color-color-warning-500_background-color-mix-in-srgb">
                <i className="icon-ban text-[15px] shrink-0 u-color-color-warning-500" />
                <span className="min-w-0 flex-1">
                  <span className="block text-[12px] font-semibold truncate">Harbor Grill House</span>
                  <span className="block text-[10.5px] u-color-text-tertiary">Cancellation rate at 6.2%</span>
                </span>
                <span className="badge-soft badge-warning !text-[10px] shrink-0">رصد</span>
              </li>
              <li className="flex items-center gap-2.5 py-2 px-2 rounded-none border-s-[3px] u-border-color-text-tertiary_background-surface-sunken">
                <i className="icon-clock-off text-[15px] shrink-0 u-color-text-tertiary" />
                <span className="min-w-0 flex-1">
                  <span className="block text-[12px] font-semibold truncate">Sunrise Bagel Co.</span>
                  <span className="block text-[10.5px] u-color-text-tertiary">Went offline unexpectedly</span>
                </span>
                <span className="badge-soft badge-neutral !text-[10px] shrink-0">Offline</span>
              </li>
              <li className="flex items-center gap-2.5 py-2 px-2 rounded-none border-s-[3px] u-border-color-color-warning-500_background-color-mix-in-srgb">
                <i className="icon-alert-circle text-[15px] shrink-0 u-color-color-warning-500" />
                <span className="min-w-0 flex-1">
                  <span className="block text-[12px] font-semibold truncate">Coastal Curry Kitchen</span>
                  <span className="block text-[10.5px] u-color-text-tertiary">Low stock on 3 menu items</span>
                </span>
                <span className="badge-soft badge-warning !text-[10px] shrink-0">رصد</span>
              </li>
            </ul>
          </div>
        </div>
        {/* ============ Zone Heatmap + Peak Hours + Revenue Today + Campaign Status ============ */}
        <div className="bento-grid">
          <div className="surface-card is-interactive col-span-12 lg:col-span-8 p-5 lg:p-6 animate-rise-in">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display font-bold text-[14px]">Demand Heatmap · Zone × Hour</h2>
              <span className="text-[10.5px] u-color-text-tertiary">Order volume, last 8 hrs</span>
            </div>
            <div className="overflow-x-auto scroll-thin">
              <table className="w-full min-w-[600px] text-center border-separate u-border-spacing-4px">
                <thead>
                  <tr className="text-[10px] u-color-text-tertiary">
                    <th className="text-start font-semibold ps-1" scope="col">
                      محدوده
                    </th>
                    <th scope="col">11a</th>
                    <th scope="col">12p</th>
                    <th scope="col">1p</th>
                    <th scope="col">2p</th>
                    <th scope="col">3p</th>
                    <th scope="col">4p</th>
                    <th scope="col">5p</th>
                    <th scope="col">6p</th>
                  </tr>
                </thead>
                <tbody className="text-[10px]">
                  <tr>
                    <td className="text-start font-semibold pe-2 whitespace-nowrap">Bayview</td>
                    <td className="rounded p-2 u-background-color-mix-in-srgb-color-primary-500-30-transparen">120</td>
                    <td className="rounded p-2 u-background-color-mix-in-srgb-color-primary-500-55-transparen">240</td>
                    <td className="rounded p-2 bg-[color-mix(in_srgb,var(--color-primary-500)_80%,transparent)] text-[var(--color-neutral-0)]">
                      380
                    </td>
                    <td className="rounded p-2 u-background-color-mix-in-srgb-color-primary-500-40-transparen">180</td>
                    <td className="rounded p-2 u-background-color-mix-in-srgb-color-primary-500-20-transparen">90</td>
                    <td className="rounded p-2 u-background-color-mix-in-srgb-color-primary-500-45-transparen">200</td>
                    <td className="rounded p-2 u-background-color-mix-in-srgb-color-primary-500-90-transparen">420</td>
                    <td className="rounded p-2 u-background-color-mix-in-srgb-color-primary-500-65-transparen">280</td>
                  </tr>
                  <tr>
                    <td className="text-start font-semibold pe-2 whitespace-nowrap">Metro North</td>
                    <td className="rounded p-2 u-background-color-mix-in-srgb-color-primary-500-15-transparen">60</td>
                    <td className="rounded p-2 u-background-color-mix-in-srgb-color-primary-500-35-transparen">150</td>
                    <td className="rounded p-2 u-background-color-mix-in-srgb-color-primary-500-50-transparen">210</td>
                    <td className="rounded p-2 u-background-color-mix-in-srgb-color-primary-500-25-transparen">110</td>
                    <td className="rounded p-2 u-background-color-mix-in-srgb-color-primary-500-10-transparen">40</td>
                    <td className="rounded p-2 u-background-color-mix-in-srgb-color-primary-500-30-transparen">130</td>
                    <td className="rounded p-2 u-background-color-mix-in-srgb-color-primary-500-65-transparen">290</td>
                    <td className="rounded p-2 u-background-color-mix-in-srgb-color-primary-500-55-transparen">230</td>
                  </tr>
                  <tr>
                    <td className="text-start font-semibold pe-2 whitespace-nowrap">Lakeside</td>
                    <td className="rounded p-2 u-background-color-mix-in-srgb-color-primary-500-20-transparen">80</td>
                    <td className="rounded p-2 u-background-color-mix-in-srgb-color-primary-500-45-transparen">190</td>
                    <td className="rounded p-2 bg-[color-mix(in_srgb,var(--color-primary-500)_70%,transparent)]">
                      330
                    </td>
                    <td className="rounded p-2 u-background-color-mix-in-srgb-color-primary-500-40-transparen">170</td>
                    <td className="rounded p-2 u-background-color-mix-in-srgb-color-primary-500-15-transparen">60</td>
                    <td className="rounded p-2 u-background-color-mix-in-srgb-color-primary-500-25-transparen">100</td>
                    <td className="rounded p-2 bg-[color-mix(in_srgb,var(--color-primary-500)_60%,transparent)]">
                      260
                    </td>
                    <td className="rounded p-2 u-background-color-mix-in-srgb-color-primary-500-90-transparen">440</td>
                  </tr>
                  <tr>
                    <td className="text-start font-semibold pe-2 whitespace-nowrap">Harborfront</td>
                    <td className="rounded p-2 u-background-color-mix-in-srgb-color-primary-500-10-transparen">40</td>
                    <td className="rounded p-2 u-background-color-mix-in-srgb-color-primary-500-30-transparen">120</td>
                    <td className="rounded p-2 u-background-color-mix-in-srgb-color-primary-500-45-transparen">190</td>
                    <td className="rounded p-2 u-background-color-mix-in-srgb-color-primary-500-55-transparen">220</td>
                    <td className="rounded p-2 u-background-color-mix-in-srgb-color-primary-500-20-transparen">80</td>
                    <td className="rounded p-2 u-background-color-mix-in-srgb-color-primary-500-15-transparen">60</td>
                    <td className="rounded p-2 u-background-color-mix-in-srgb-color-primary-500-50-transparen">210</td>
                    <td className="rounded p-2 u-background-color-mix-in-srgb-color-primary-500-35-transparen">140</td>
                  </tr>
                  <tr>
                    <td className="text-start font-semibold pe-2 whitespace-nowrap">Uptown Grid</td>
                    <td className="rounded p-2 u-background-color-mix-in-srgb-color-primary-500-12-transparen">50</td>
                    <td className="rounded p-2 bg-[color-mix(in_srgb,var(--color-primary-500)_28%,transparent)]">
                      110
                    </td>
                    <td className="rounded p-2 u-background-color-mix-in-srgb-color-primary-500-48-transparen">200</td>
                    <td className="rounded p-2 u-background-color-mix-in-srgb-color-primary-500-38-transparen">160</td>
                    <td className="rounded p-2 u-background-color-mix-in-srgb-color-primary-500-18-transparen">70</td>
                    <td className="rounded p-2 bg-[color-mix(in_srgb,var(--color-primary-500)_22%,transparent)]">90</td>
                    <td className="rounded p-2 bg-[color-mix(in_srgb,var(--color-primary-500)_58%,transparent)]">
                      250
                    </td>
                    <td className="rounded p-2 bg-[color-mix(in_srgb,var(--color-primary-500)_68%,transparent)]">
                      300
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-[11px] mt-3 flex items-center gap-1.5 u-color-text-tertiary">
              <i className="icon-trending-up text-[12px] u-color-color-success-500" />
              Bayview and Lakeside lead the 6 PM dinner surge · 700+ combined orders/hr
            </p>
          </div>
          <div className="col-span-12 lg:col-span-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
            <div className="rounded-2xl p-[1px] animate-rise-in food-delivery-cta-banner-gradient">
              <div className="rounded-2xl h-full p-5 u-background-surface-raised">
                <p className="text-[11px] u-color-text-tertiary">Platform Revenue Today</p>
                <h2 className="font-display font-extrabold text-[24px] leading-none mt-1 counter-up">$97,240</h2>
                <span className="badge-soft badge-success !text-[10.5px] mt-2 inline-flex">
                  <i className="icon-arrow-up-right text-[9px]" />
                  +16.8% vs yesterday
                </span>
              </div>
            </div>
            <div className="surface-card is-interactive p-5 animate-rise-in">
              <div className="flex items-center justify-between mb-2.5">
                <h2 className="font-display font-bold text-[13px]">Campaign Status</h2>
                <span className="badge-soft badge-success !text-[10px]">3 live</span>
              </div>
              <ul className="space-y-2 text-[11.5px]">
                <li className="flex items-center justify-between py-2">
                  <span>Weekend Free Delivery</span>
                  <span className="font-semibold u-color-color-success-600">+22% orders</span>
                </li>
                <li className="flex items-center justify-between py-2">
                  <span>New User $10 Off</span>
                  <span className="font-semibold u-color-color-success-600">840 redeemed</span>
                </li>
                <li className="flex items-center justify-between py-2">
                  <span>Old Port Flash Deal</span>
                  <span className="font-semibold u-color-color-warning-500">Launching 6 PM</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
        {/* ============ Marketing & Campaign Analytics + Support + FastPass ============ */}
        <div className="bento-grid">
          <div className="surface-card is-interactive col-span-12 lg:col-span-4 p-5 lg:p-6 animate-rise-in">
            <h2 className="font-display font-bold text-[15px] mb-4">Marketing &amp; Campaign Analytics</h2>
            <div className="grid grid-cols-2 gap-2.5">
              <div className="rounded-lg p-2.5 u-background-surface-sunken">
                <p className="text-[9.5px] u-color-text-tertiary">Coupons redeemed</p>
                <p className="font-display font-bold text-[15px] mt-0.5">4,168</p>
              </div>
              <div className="rounded-lg p-2.5 u-background-surface-sunken">
                <p className="text-[9.5px] u-color-text-tertiary">Campaign revenue</p>
                <p className="font-display font-bold text-[15px] mt-0.5">$62.4K</p>
              </div>
              <div className="rounded-lg p-2.5 u-background-surface-sunken">
                <p className="text-[9.5px] u-color-text-tertiary">Referral signups</p>
                <p className="font-display font-bold text-[15px] mt-0.5">612</p>
              </div>
              <div className="rounded-lg p-2.5 u-background-surface-sunken">
                <p className="text-[9.5px] u-color-text-tertiary">App installs</p>
                <p className="font-display font-bold text-[15px] mt-0.5">3,240</p>
              </div>
              <div className="rounded-lg p-2.5 u-background-surface-sunken">
                <p className="text-[9.5px] u-color-text-tertiary">Conversion rate</p>
                <p className="font-display font-bold text-[15px] mt-0.5">18.6%</p>
              </div>
              <div className="rounded-lg p-2.5 u-background-surface-sunken">
                <p className="text-[9.5px] u-color-text-tertiary">CAC</p>
                <p className="font-display font-bold text-[15px] mt-0.5">$6.20</p>
              </div>
            </div>
          </div>
          <div className="surface-card is-interactive col-span-12 sm:col-span-6 lg:col-span-4 p-5 lg:p-6 animate-rise-in">
            <h2 className="font-display font-bold text-[15px] mb-4">Customer Support Center</h2>
            <div className="grid grid-cols-2 gap-2.5">
              <div className="rounded-lg p-2.5 u-background-surface-sunken">
                <p className="text-[9.5px] u-color-text-tertiary">Open tickets</p>
                <p className="font-display font-bold text-[15px] mt-0.5">38</p>
              </div>
              <div className="rounded-lg p-2.5 u-background-surface-sunken">
                <p className="text-[9.5px] u-color-text-tertiary">Resolved today</p>
                <p className="font-display font-bold text-[15px] mt-0.5">214</p>
              </div>
              <div className="rounded-lg p-2.5 u-background-surface-sunken">
                <p className="text-[9.5px] u-color-text-tertiary">Avg response</p>
                <p className="font-display font-bold text-[15px] mt-0.5">2.4 min</p>
              </div>
              <div className="rounded-lg p-2.5 u-background-surface-sunken">
                <p className="text-[9.5px] u-color-text-tertiary">Chat / call vol.</p>
                <p className="font-display font-bold text-[15px] mt-0.5">462</p>
              </div>
            </div>
            <h3 className="text-[11.5px] font-bold uppercase tracking-wide mt-4 mb-2 u-color-text-tertiary">
              Top Issue Categories
            </h3>
            <ul className="space-y-2 text-[11.5px]">
              <li className="flex items-center justify-between py-2">
                <span>Late delivery</span>
                <span className="font-semibold">36%</span>
              </li>
            </ul>
          </div>
          <div className="surface-card is-interactive col-span-12 sm:col-span-6 lg:col-span-4 p-5 lg:p-6 animate-rise-in">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display font-bold text-[15px]">FastPass Membership</h2>
              <span className="badge-soft badge-success !text-[10px]">Premium</span>
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              <div className="rounded-lg p-2.5 u-background-surface-sunken">
                <p className="text-[9.5px] u-color-text-tertiary">Members</p>
                <p className="font-display font-bold text-[15px] mt-0.5">18,420</p>
              </div>
              <div className="rounded-lg p-2.5 u-background-surface-sunken">
                <p className="text-[9.5px] u-color-text-tertiary">Free-delivery orders</p>
                <p className="font-display font-bold text-[15px] mt-0.5">9,860</p>
              </div>
            </div>
            <h3 className="text-[11.5px] font-bold uppercase tracking-wide mt-3.5 mb-2 u-color-text-tertiary">
              Membership Tiers
            </h3>
            <ul className="space-y-1.5">
              <li className="flex items-center justify-between py-1.5 border-b text-[12px] u-border-color-border-subtle">
                <span className="flex items-center gap-1.5">
                  <span className="size-2 rounded-full u-background-color-primary-500" />
                  Basic
                </span>
                <span className="font-semibold">12,640 members</span>
              </li>
              <li className="flex items-center justify-between py-1.5 border-b text-[12px] u-border-color-border-subtle">
                <span className="flex items-center gap-1.5">
                  <span className="size-2 rounded-full u-background-color-accent-500" />
                  Plus
                </span>
                <span className="font-semibold">4,380 members</span>
              </li>
              <li className="flex items-center justify-between py-1.5 text-[12px]">
                <span className="flex items-center gap-1.5">
                  <span className="size-2 rounded-full u-background-color-warning-500" />
                  Elite
                </span>
                <span className="font-semibold">1,400 members</span>
              </li>
            </ul>
          </div>
        </div>
        {/* ============ Marketplace Activity Timeline ============ */}
        <div className="bento-grid">
          <div className="surface-card is-interactive col-span-12 p-5 lg:p-6 animate-rise-in">
            <h2 className="font-display font-bold text-[15px] mb-4">Marketplace Activity Timeline</h2>
            <ol className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-x-6 gap-y-4">
              <li className="relative pt-4 [border-top:2px_solid_var(--color-primary-500)]">
                <span className="absolute -top-[7px] left-0 size-3 rounded-full animate-pulse u-background-color-primary-500" />
                <p className="text-[12px] font-semibold">Order #MP-77201 received</p>
                <p className="text-[10.5px] mt-0.5 u-color-text-tertiary">Nonna's Table, Bayview · just now</p>
              </li>
              <li className="relative pt-4 u-border-top-2px-solid-color-success-500">
                <span className="absolute -top-[7px] left-0 size-3 rounded-full u-background-color-success-500" />
                <p className="text-[12px] font-semibold">Restaurant accepted order</p>
                <p className="text-[10.5px] mt-0.5 u-color-text-tertiary">Golden Dragon Wok · #MP-77198 · 1 min ago</p>
              </li>
              <li className="relative pt-4 [border-top:2px_solid_var(--color-info-500)]">
                <span className="absolute -top-[7px] left-0 size-3 rounded-full u-background-color-info-500" />
                <p className="text-[12px] font-semibold">Rider assigned</p>
                <p className="text-[10.5px] mt-0.5 u-color-text-tertiary">Marcus Webb → #MP-77190 · 3 min ago</p>
              </li>
              <li className="relative pt-4 [border-top:2px_solid_var(--color-warning-500)]">
                <span className="absolute -top-[7px] left-0 size-3 rounded-full u-background-color-warning-500" />
                <p className="text-[12px] font-semibold">Order picked up</p>
                <p className="text-[10.5px] mt-0.5 u-color-text-tertiary">Taco Vivo · Elena Petrova · 6 min ago</p>
              </li>
              <li className="relative pt-4 u-border-top-2px-solid-color-success-500">
                <span className="absolute -top-[7px] left-0 size-3 rounded-full u-background-color-success-500" />
                <p className="text-[12px] font-semibold">Order delivered</p>
                <p className="text-[10.5px] mt-0.5 u-color-text-tertiary">#MP-77179 · Spice Alley Grill · 9 min ago</p>
              </li>
            </ol>
          </div>
        </div>
        {/* ============ Restaurant Growth Matrix (quadrant) ============ */}
        <div className="surface-card is-interactive p-5 lg:p-6 animate-rise-in">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display font-bold text-[15px]">Restaurant Performance Matrix · Growth vs Rating</h2>
            <span className="text-[10.5px] u-color-text-tertiary">Last 30 days</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="rounded-xl p-4 bg-[color-mix(in_srgb,var(--color-success-500)_10%,transparent)] border-[1px_dashed_var(--color-success-500)]">
              <p className="text-[11px] font-bold uppercase tracking-wide mb-2 u-color-color-success-600">
                Stars · High Growth / High Rating
              </p>
              <p className="text-[12px]">Nonna's Table, Sakura Sushi House, Coastal Curry Kitchen</p>
            </div>
            <div className="rounded-xl p-4 bg-[color-mix(in_srgb,var(--color-info-500)_10%,transparent)] border-[1px_dashed_var(--color-info-500)]">
              <p className="text-[11px] font-bold uppercase tracking-wide mb-2 u-color-color-info-500">
                Hidden Gems · Low Growth / High Rating
              </p>
              <p className="text-[12px]">Basque Kitchen, Lakeview Deli, Cedar &amp; Smoke BBQ</p>
            </div>
            <div className="rounded-xl p-4 bg-[color-mix(in_srgb,var(--color-warning-500)_10%,transparent)] border-[1px_dashed_var(--color-warning-500)]">
              <p className="text-[11px] font-bold uppercase tracking-wide mb-2 u-color-color-warning-500">
                Rising · High Growth / Low Rating
              </p>
              <p className="text-[12px]">Golden Dragon Wok, Spice Alley Grill</p>
            </div>
            <div className="rounded-xl p-4 bg-[color-mix(in_srgb,var(--color-danger-500)_10%,transparent)] border-[1px_dashed_var(--color-danger-500)]">
              <p className="text-[11px] font-bold uppercase tracking-wide mb-2 u-color-color-danger-500">
                At Risk · Low Growth / Low Rating
              </p>
              <p className="text-[12px]">Basil &amp; Bloom Cafe, Harbor Grill House</p>
            </div>
          </div>
        </div>
        {/* ============ Advanced Orders Table ============ */}
        <div className="animate-rise-in p-5 lg:p-6 rounded-2xl u-background-surface-raised">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div>
              <h2 className="font-display font-bold text-[15px]">Advanced Orders</h2>
              <p className="text-[11.5px] mt-0.5 u-color-text-tertiary">18,942 orders today · showing latest 5</p>
            </div>
          </div>
          <div className="overflow-x-auto scroll-thin">
            <table className="w-full text-[12.5px] min-w-[1080px]">
              <thead>
                <tr className="text-[10.5px] uppercase tracking-wide text-left text-[var(--text-tertiary)] border-b-[1px_solid_var(--border-subtle)]">
                  <th className="py-2.5 pe-3" scope="col">
                    Order ID
                  </th>
                  <th className="py-2.5 pe-3" scope="col">
                    مشتری
                  </th>
                  <th className="py-2.5 pe-3" scope="col">
                    Restaurant
                  </th>
                  <th className="py-2.5 pe-3" scope="col">
                    Rider
                  </th>
                  <th className="py-2.5 pe-3" scope="col">
                    محدوده
                  </th>
                  <th className="py-2.5 pe-3" scope="col">
                    مقدار
                  </th>
                  <th className="py-2.5 pe-3" scope="col">
                    پرداخت
                  </th>
                  <th className="py-2.5 pe-3" scope="col">
                    وضعیت
                  </th>
                  <th className="py-2.5 pe-3" scope="col">
                    زمان تقریبی
                  </th>
                  <th className="py-2.5 pe-3" scope="col">
                    امتیاز
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr className="u-border-bottom-1px-solid-border-subtle">
                  <td className="py-2.5 pe-3 font-semibold">#MP-77201</td>
                  <td className="py-2.5 pe-3">Hannah Reyes</td>
                  <td className="py-2.5 pe-3">Nonna's Table</td>
                  <td className="py-2.5 pe-3">Marcus Webb</td>
                  <td className="py-2.5 pe-3">Bayview</td>
                  <td className="py-2.5 pe-3 font-semibold">$34.20</td>
                  <td className="py-2.5 pe-3">کارت</td>
                  <td className="py-2.5 pe-3">
                    <span className="badge-soft badge-warning !text-[10px]">در حال آماده‌سازی</span>
                  </td>
                  <td className="py-2.5 pe-3">6:42 PM</td>
                  <td className="py-2.5 pe-3">—</td>
                </tr>
                <tr className="u-border-bottom-1px-solid-border-subtle">
                  <td className="py-2.5 pe-3 font-semibold">#MP-77198</td>
                  <td className="py-2.5 pe-3">Owen Blackwood</td>
                  <td className="py-2.5 pe-3">Golden Dragon Wok</td>
                  <td className="py-2.5 pe-3">Elena Petrova</td>
                  <td className="py-2.5 pe-3">Metro North</td>
                  <td className="py-2.5 pe-3 font-semibold">$19.80</td>
                  <td className="py-2.5 pe-3">Mobile Wallet</td>
                  <td className="py-2.5 pe-3">
                    <span className="badge-soft badge-info !text-[10px]">آماده</span>
                  </td>
                  <td className="py-2.5 pe-3">6:38 PM</td>
                  <td className="py-2.5 pe-3">—</td>
                </tr>
                <tr className="u-border-bottom-1px-solid-border-subtle">
                  <td className="py-2.5 pe-3 font-semibold">#MP-77190</td>
                  <td className="py-2.5 pe-3">Isla Fontaine</td>
                  <td className="py-2.5 pe-3">Taco Vivo</td>
                  <td className="py-2.5 pe-3">Tyler Osei</td>
                  <td className="py-2.5 pe-3">Lakeside</td>
                  <td className="py-2.5 pe-3 font-semibold">$27.40</td>
                  <td className="py-2.5 pe-3">کارت</td>
                  <td className="py-2.5 pe-3">
                    <span className="badge-soft badge-success !text-[10px]">در حال تحویل</span>
                  </td>
                  <td className="py-2.5 pe-3">6:31 PM</td>
                  <td className="py-2.5 pe-3">—</td>
                </tr>
                <tr className="u-border-bottom-1px-solid-border-subtle">
                  <td className="py-2.5 pe-3 font-semibold">#MP-77186</td>
                  <td className="py-2.5 pe-3">Marcus Doyle</td>
                  <td className="py-2.5 pe-3">Sakura Sushi House</td>
                  <td className="py-2.5 pe-3">Priya Nair</td>
                  <td className="py-2.5 pe-3">Harborfront</td>
                  <td className="py-2.5 pe-3 font-semibold">$52.10</td>
                  <td className="py-2.5 pe-3">کارت</td>
                  <td className="py-2.5 pe-3">
                    <span className="badge-soft badge-neutral !text-[10px]">New</span>
                  </td>
                  <td className="py-2.5 pe-3">6:52 PM</td>
                  <td className="py-2.5 pe-3">—</td>
                </tr>
                <tr>
                  <td className="py-2.5 pe-3 font-semibold">#MP-77179</td>
                  <td className="py-2.5 pe-3">Ken Watanabe</td>
                  <td className="py-2.5 pe-3">Spice Alley Grill</td>
                  <td className="py-2.5 pe-3">Ahmed Farouk</td>
                  <td className="py-2.5 pe-3">Uptown Grid</td>
                  <td className="py-2.5 pe-3 font-semibold">$41.90</td>
                  <td className="py-2.5 pe-3">Mobile Wallet</td>
                  <td className="py-2.5 pe-3">
                    <span className="badge-soft badge-success !text-[10px]">تحویل‌شده</span>
                  </td>
                  <td className="py-2.5 pe-3">6:12 PM</td>
                  <td className="py-2.5 pe-3">
                    4.9 <i className="icon-star text-[10px] u-color-color-warning-500" />
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </main>
      <FoodDeliveryModal copilotOpen={copilotOpen} onCopilotClose={() => setCopilotOpen(false)} />
    </>
  );
};

export default FoodDelivery;
