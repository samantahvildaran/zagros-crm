import { useState } from "react";
import Chart from "react-apexcharts";
import Breadcrumb from "../../components/breadcrumb/breadcrumb";
import ImageWithBasePath from "../../components/image-with-base-path";
import { routeEfficiencyOptions, routeEfficiencySeries } from "./charts/logisticsDashboardCharts";
import LogisticsDashboardModal from "./modal/logisticsDashboardModal";

const shipmentIds = ["SHP-88213", "SHP-88220", "SHP-88231", "SHP-88244", "SHP-88309"];

const LogisticsDashboard = () => {
  const [copilotOpen, setCopilotOpen] = useState(false);
  const [shipmentOpen, setShipmentOpen] = useState(false);
  const [selectedShipments, setSelectedShipments] = useState<string[]>([]);
  const allShipmentsSelected = selectedShipments.length === shipmentIds.length;

  const toggleShipment = (id: string) =>
    setSelectedShipments((ids) => (ids.includes(id) ? ids.filter((shipment) => shipment !== id) : [...ids, id]));

  return (
    <>
      <Breadcrumb title="لجستیک" />
      <main className="p-4 lg:p-6 space-y-6 max-w-full mx-auto w-full">
        {/* ============ Logistics Operations Overview + Executive KPI Grid ============ */}
        <div className="bento-grid">
          {/* Operations Overview (executive, premium treatment) */}
          <div className="surface-card is-interactive col-span-12 lg:col-span-4 !p-0 overflow-hidden animate-rise-in relative text-[#fff] logi-cx-1">
            {/* ambient glow accents */}
            <div className="absolute pointer-events-none w-[220px] h-[220px] top-[-60px] right-[-60px] logi-cx-2" />
            <div className="absolute pointer-events-none w-[160px] h-[160px] bottom-[-50px] left-[-40px] opacity-[0.25] logi-cx-3" />
            <div className="relative p-5">
              <div className="flex items-center justify-between mb-1">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-wide text-[#fff] opacity-[0.85]">
                    Live · updated 8s ago
                  </p>
                  <h2 className="font-display font-bold text-[15px] tracking-tight mt-0.5 text-[#fff]">
                    Operations Health Score
                  </h2>
                </div>
                <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold px-2 py-1 rounded-full u-background-rgb-255-255-255-0-14">
                  <span className="relative flex size-1.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 u-background-color-success-400" />
                    <span className="relative inline-flex rounded-full size-1.5 u-background-color-success-400" />
                  </span>
                  Optimal
                </span>
              </div>
              {/* Centerpiece gauge */}
              <div className="flex flex-col items-center text-center mt-4">
                <div className="relative shrink-0 w-[152px] h-[152px]">
                  <div className="rounded-full grid place-items-center w-full h-full logi-cx-4">
                    <div className="rounded-full flex flex-col items-center justify-center w-[122px] h-[122px] logi-cx-5">
                      <span className="font-display font-bold text-[36px] leading-none tracking-tight counter-up">
                        98
                        <span className="text-[16px] font-semibold opacity-70">%</span>
                      </span>
                      <span className="text-[9.5px] font-semibold uppercase tracking-wide opacity-60 mt-1.5">
                        Health Index
                      </span>
                    </div>
                  </div>
                  <span className="absolute grid place-items-center size-7 rounded-full top-[8px] right-[4px] bg-[var(--color-success-400)] [box-shadow:0_0_0_4px_rgb(255_255_255_/_0.12)]">
                    <i className="icon-trending-up text-[12px] text-[#063] text-[var(--color-primary-900,_#063)]" />
                  </span>
                </div>
                <p className="text-[11px] font-medium opacity-80 mt-3 max-w-[220px] flex items-center gap-1.5 justify-center">
                  <i className="icon-sparkles text-[11px] shrink-0" />
                  All corridors within SLA tolerance
                </p>
              </div>
              {/* Metric breakdown, editorial list style */}
              <div className="mt-5 pt-4 space-y-2.5 u-border-top-1px-solid-rgb-255-255-255-0-12">
                <div className="flex items-center gap-2.5">
                  <span className="text-[10px] font-semibold opacity-70 w-[74px] shrink-0">به‌موقع</span>
                  <div className="flex-1 rounded-full h-1.5 u-background-rgb-255-255-255-0-12">
                    <div className="h-1.5 rounded-full w-[96.4%] bg-[var(--color-success-400)]" />
                  </div>
                  <span className="font-display font-bold text-[12px] w-9 text-end shrink-0">96.4%</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <span className="text-[10px] font-semibold opacity-70 w-[74px] shrink-0">Fleet Util.</span>
                  <div className="flex-1 rounded-full h-1.5 u-background-rgb-255-255-255-0-12">
                    <div className="h-1.5 rounded-full w-[88%] bg-[#fff]" />
                  </div>
                  <span className="font-display font-bold text-[12px] w-9 text-end shrink-0">88%</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <span className="text-[10px] font-semibold opacity-70 w-[74px] shrink-0">انبار</span>
                  <div className="flex-1 rounded-full h-1.5 u-background-rgb-255-255-255-0-12">
                    <div className="h-1.5 rounded-full w-[76%] bg-[var(--color-warning-400)]" />
                  </div>
                  <span className="font-display font-bold text-[12px] w-9 text-end shrink-0">76%</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <span className="text-[10px] font-semibold opacity-70 w-[74px] shrink-0">SC Efficiency</span>
                  <div className="flex-1 rounded-full h-1.5 u-background-rgb-255-255-255-0-12">
                    <div className="h-1.5 rounded-full w-[93.2%] bg-[var(--color-success-400)]" />
                  </div>
                  <span className="font-display font-bold text-[12px] w-9 text-end shrink-0">93.2%</span>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2.5 mt-4">
                <div className="rounded-xl p-3 u-background-rgb-255-255-255-0-08_backdrop-filter-blur-6px">
                  <p className="font-display font-bold text-[17px] leading-none counter-up">
                    4.7
                    <span className="text-[11px] font-semibold opacity-60">/5</span>
                  </p>
                  <p className="text-[9.5px] opacity-70 mt-1">CSAT Score</p>
                </div>
                <div className="rounded-xl p-3 u-background-rgb-255-255-255-0-08_backdrop-filter-blur-6px">
                  <p className="font-display font-bold text-[17px] leading-none counter-up">142</p>
                  <p className="text-[9.5px] opacity-70 mt-1">Countries served</p>
                </div>
              </div>
            </div>
          </div>
          {/* Executive KPI Cards (12, premium editorial grid) */}
          <div className="col-span-12 lg:col-span-8 grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-3">
            <article className="surface-card is-interactive p-4 animate-rise-in relative overflow-hidden">
              <span className="grid place-items-center size-8 rounded-lg mb-2.5 u-background-color-mix-in-oklab-color-primary-500-14-transpare">
                <i className="icon-package text-[14px] u-color-color-primary-600" />
              </span>
              <h2 className="text-[10.5px] font-semibold u-color-text-tertiary">Total Shipments</h2>
              <p className="font-display font-bold text-[21px] mt-1 tracking-tight counter-up">18,942</p>
              <p className="text-[10.5px] mt-1 flex items-center gap-1 u-color-color-success-600">
                <i className="icon-trending-up text-[11px]" />
                +6.2% vs last week
              </p>
            </article>
            <article className="surface-card is-interactive p-4 animate-rise-in relative overflow-hidden">
              <span className="grid place-items-center size-8 rounded-lg mb-2.5 u-background-color-mix-in-oklab-color-info-500-14-transparent">
                <i className="icon-truck text-[14px] u-color-color-info-600" />
              </span>
              <h2 className="text-[10.5px] font-semibold u-color-text-tertiary">Active Deliveries</h2>
              <p className="font-display font-bold text-[21px] mt-1 tracking-tight counter-up">4,286</p>
              <p className="text-[10.5px] mt-1 u-color-text-tertiary">Target 4,500 · 95%</p>
            </article>
            <article className="surface-card is-interactive p-4 animate-rise-in relative overflow-hidden">
              <span className="grid place-items-center size-8 rounded-lg mb-2.5 bg-[color-mix(in_oklab,_var(--color-accent-500,_var(--color-primary-500))_14%,_transparent)]">
                <i className="icon-ship text-[14px] u-color-color-accent-600-var-color-primary-600" />
              </span>
              <h2 className="text-[10.5px] font-semibold u-color-text-tertiary">Orders in Transit</h2>
              <p className="font-display font-bold text-[21px] mt-1 tracking-tight counter-up">1,842</p>
              <p className="text-[10.5px] mt-1 u-color-text-tertiary">Ocean, air &amp; ground</p>
            </article>
            <article className="surface-card is-interactive p-4 animate-rise-in relative overflow-hidden">
              <span className="grid place-items-center size-8 rounded-lg mb-2.5 u-background-color-mix-in-oklab-color-success-500-14-transpare-2">
                <i className="icon-package-check text-[14px] u-color-color-success-600" />
              </span>
              <h2 className="text-[10.5px] font-semibold u-color-text-tertiary">Delivered Today</h2>
              <p className="font-display font-bold text-[21px] mt-1 tracking-tight counter-up">3,061</p>
              <p className="text-[10.5px] mt-1 flex items-center gap-1 u-color-color-success-600">
                <i className="icon-trending-up text-[11px]" />
                +2.1% vs yesterday
              </p>
            </article>
            <article className="surface-card is-interactive p-4 animate-rise-in relative overflow-hidden">
              <span className="grid place-items-center size-8 rounded-lg mb-2.5 u-background-color-mix-in-oklab-color-warning-500-14-transpare">
                <i className="icon-clock text-[14px] u-color-color-warning-600" />
              </span>
              <h2 className="text-[10.5px] font-semibold u-color-text-tertiary">Pending Pickups</h2>
              <p className="font-display font-bold text-[21px] mt-1 tracking-tight counter-up">412</p>
              <p className="text-[10.5px] mt-1 u-color-text-tertiary">9 flagged priority</p>
            </article>
            <article className="surface-card is-interactive p-4 animate-rise-in relative overflow-hidden">
              <span className="grid place-items-center size-8 rounded-lg mb-2.5 u-background-color-mix-in-oklab-color-info-500-14-transparent">
                <i className="icon-warehouse text-[14px] u-color-color-info-600" />
              </span>
              <h2 className="text-[10.5px] font-semibold u-color-text-tertiary">Warehouse Util.</h2>
              <p className="font-display font-bold text-[21px] mt-1 tracking-tight counter-up">76%</p>
              <div className="h-1.5 rounded-full overflow-hidden mt-2 u-background-surface-sunken">
                <div className="h-full rounded-full w-[76%] bg-[var(--color-info-500)]" />
              </div>
            </article>
            <article className="surface-card is-interactive p-4 animate-rise-in relative overflow-hidden">
              <span className="grid place-items-center size-8 rounded-lg mb-2.5 u-background-color-mix-in-oklab-color-success-500-14-transpare-2">
                <i className="icon-truck text-[14px] u-color-color-success-600" />
              </span>
              <h2 className="text-[10.5px] font-semibold u-color-text-tertiary">Fleet Availability</h2>
              <p className="font-display font-bold text-[21px] mt-1 tracking-tight counter-up">88%</p>
              <p className="text-[10.5px] mt-1 u-color-text-tertiary">274 / 312 units</p>
            </article>
            <article className="surface-card is-interactive p-4 animate-rise-in relative overflow-hidden">
              <span className="grid place-items-center size-8 rounded-lg mb-2.5 u-background-color-mix-in-oklab-color-primary-500-14-transpare">
                <i className="icon-timer text-[14px] u-color-color-primary-600" />
              </span>
              <h2 className="text-[10.5px] font-semibold u-color-text-tertiary">Avg. Delivery Time</h2>
              <p className="font-display font-bold text-[21px] mt-1 tracking-tight counter-up">2.3d</p>
              <p className="text-[10.5px] mt-1 flex items-center gap-1 u-color-color-success-600">
                <i className="icon-trending-down text-[11px]" />
                -0.4d improved
              </p>
            </article>
            <article className="surface-card is-interactive p-4 animate-rise-in relative overflow-hidden">
              <span className="grid place-items-center size-8 rounded-lg mb-2.5 u-background-color-mix-in-oklab-color-warning-500-14-transpare">
                <i className="icon-dollar-sign text-[14px] u-color-color-warning-600" />
              </span>
              <h2 className="text-[10.5px] font-semibold u-color-text-tertiary">Transport Cost</h2>
              <p className="font-display font-bold text-[21px] mt-1 tracking-tight counter-up">
                $2.14<span className="text-[11px]">/mi</span>
              </p>
              <p className="text-[10.5px] mt-1 u-color-text-tertiary">$684K MTD</p>
            </article>
            <article className="surface-card is-interactive p-4 animate-rise-in relative overflow-hidden">
              <span className="grid place-items-center size-8 rounded-lg mb-2.5 u-background-color-mix-in-oklab-color-danger-500-14-transparen-2">
                <i className="icon-fuel text-[14px] u-color-color-danger-600" />
              </span>
              <h2 className="text-[10.5px] font-semibold u-color-text-tertiary">Fuel Consumption</h2>
              <p className="font-display font-bold text-[21px] mt-1 tracking-tight counter-up">
                12,480<span className="text-[11px]"> gal</span>
              </p>
              <p className="text-[10.5px] mt-1 u-color-text-tertiary">6.1 mpg fleet avg.</p>
            </article>
            <article className="surface-card is-interactive p-4 animate-rise-in relative overflow-hidden">
              <span className="grid place-items-center size-8 rounded-lg mb-2.5 u-background-color-mix-in-oklab-color-success-500-14-transpare-2">
                <i className="icon-smile text-[14px] u-color-color-success-600" />
              </span>
              <h2 className="text-[10.5px] font-semibold u-color-text-tertiary">رضایت مشتری</h2>
              <p className="font-display font-bold text-[21px] mt-1 tracking-tight counter-up">
                4.7<span className="text-[11px]">/5</span>
              </p>
              <p className="text-[10.5px] mt-1 u-color-text-tertiary">2,140 responses</p>
            </article>
            <article className="surface-card is-interactive p-4 animate-rise-in relative overflow-hidden">
              <span className="grid place-items-center size-8 rounded-lg mb-2.5 u-background-color-mix-in-oklab-color-primary-500-14-transpare">
                <i className="icon-globe text-[14px] u-color-color-primary-600" />
              </span>
              <h2 className="text-[10.5px] font-semibold u-color-text-tertiary">Global Ops Score</h2>
              <p className="font-display font-bold text-[21px] mt-1 tracking-tight counter-up">93.2</p>
              <p className="text-[10.5px] mt-1 flex items-center gap-1 u-color-color-success-600">
                <i className="icon-trending-up text-[11px]" />
                +1.8 pts
              </p>
            </article>
          </div>
        </div>
        {/* ============ Bento Row 1: Global Shipment Map (focal) + right stack ============ */}
        <div className="bento-grid">
          {/* Global Shipment Map */}
          <div className="surface-card is-interactive col-span-12 lg:col-span-8 p-0 overflow-hidden animate-rise-in">
            <div className="flex items-center justify-between p-5 pb-0">
              <div>
                <h2 className="font-display font-bold text-[15px] flex items-center gap-2">
                  Global Shipment Map
                  <span className="badge-soft badge-success !text-[10px]">1,842 in transit</span>
                </h2>
                <p className="text-[11px] mt-0.5 u-color-text-tertiary">
                  Live positions · ocean, air &amp; ground legs
                </p>
              </div>
              <div className="flex items-center gap-1.5">
                <button type="button" className="header-icon-btn" aria-label="Collapse panel">
                  <i className="icon-chevron-up text-[13px]" />
                </button>
                <button type="button" className="header-icon-btn" aria-label="Resize panel">
                  <i className="icon-maximize-2 text-[13px]" />
                </button>
              </div>
            </div>
            <div className="relative m-5 mt-3 rounded-xl overflow-hidden h-[340px] [border:1px_solid_var(--border-subtle)]">
              {/* Google Maps embed (no API key required) */}
              <iframe
                className="absolute inset-0 w-full h-full [border:0] [filter:grayscale(0.15)_contrast(1.05)]"
                title="Map of global shipment routes"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                src="https://maps.google.com/maps?q=0,20&z=2&output=embed"
              ></iframe>
              {/* dark scrim so overlay labels stay legible */}
              <div className="absolute inset-0 pointer-events-none logi-cx-6" />
              {/* animated pins */}
              <span className="absolute top-[26%] left-[12%]">
                <span className="relative flex size-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 u-background-color-warning-400" />
                  <span className="relative inline-flex rounded-full size-2.5 border-2 u-background-color-warning-400_border-color-fff" />
                </span>
                <span className="absolute top-4 start-1/2 -translate-x-1/2 text-[9px] font-semibold whitespace-nowrap px-1.5 py-0.5 rounded u-background-rgb-0-0-0-0-35_color-fff">
                  Los Angeles
                </span>
              </span>
              <span className="absolute top-[52%] left-[26%]">
                <span className="relative flex size-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 u-background-color-success-400" />
                  <span className="relative inline-flex rounded-full size-2.5 border-2 bg-[var(--color-success-400)] [border-color:#fff]" />
                </span>
                <span className="absolute top-4 start-1/2 -translate-x-1/2 text-[9px] font-semibold whitespace-nowrap px-1.5 py-0.5 rounded u-background-rgb-0-0-0-0-35_color-fff">
                  Santos
                </span>
              </span>
              <span className="absolute top-[20%] left-[50%]">
                <span className="relative flex size-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 bg-[#fff]" />
                  <span className="relative inline-flex rounded-full size-2.5 border-2 bg-[#fff] [border-color:rgb(255_255_255_/_0.6)]" />
                </span>
                <span className="absolute top-4 start-1/2 -translate-x-1/2 text-[9px] font-semibold whitespace-nowrap px-1.5 py-0.5 rounded u-background-rgb-0-0-0-0-35_color-fff">
                  Rotterdam
                </span>
              </span>
              <span className="absolute top-[48%] left-[62%]">
                <span className="relative flex size-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 u-background-color-danger-400" />
                  <span className="relative inline-flex rounded-full size-2.5 border-2 bg-[var(--color-danger-400)] [border-color:#fff]" />
                </span>
                <span className="absolute top-4 start-1/2 -translate-x-1/2 text-[9px] font-semibold whitespace-nowrap px-1.5 py-0.5 rounded u-background-rgb-0-0-0-0-35_color-fff">
                  Dubai
                </span>
              </span>
              <span className="absolute top-[30%] left-[74%]">
                <span className="relative flex size-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 u-background-color-info-400" />
                  <span className="relative inline-flex rounded-full size-2.5 border-2 bg-[var(--color-info-400)] [border-color:#fff]" />
                </span>
                <span className="absolute top-4 start-1/2 -translate-x-1/2 text-[9px] font-semibold whitespace-nowrap px-1.5 py-0.5 rounded u-background-rgb-0-0-0-0-35_color-fff">
                  Shanghai
                </span>
              </span>
              <span className="absolute top-[60%] left-[88%]">
                <span className="relative flex size-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 u-background-color-warning-400" />
                  <span className="relative inline-flex rounded-full size-2.5 border-2 u-background-color-warning-400_border-color-fff" />
                </span>
                <span className="absolute top-4 start-1/2 -translate-x-1/2 text-[9px] font-semibold whitespace-nowrap px-1.5 py-0.5 rounded u-background-rgb-0-0-0-0-35_color-fff">
                  Sydney
                </span>
              </span>
              {/* legend */}
              <div className="absolute bottom-2.5 start-2.5 flex items-center gap-2.5 text-[9.5px] font-semibold px-2.5 py-1.5 rounded-lg bg-[rgb(0_0_0_/_0.3)] text-[#fff] [backdrop-filter:blur(6px)]">
                <span className="flex items-center gap-1">
                  <span className="size-1.5 rounded-full u-background-color-success-400" />
                  On time
                </span>
                <span className="flex items-center gap-1">
                  <span className="size-1.5 rounded-full u-background-color-warning-400" />
                  با تأخیر
                </span>
                <span className="flex items-center gap-1">
                  <span className="size-1.5 rounded-full u-background-color-danger-400" />
                  Exception
                </span>
              </div>
              <button
                type="button"
                className="absolute top-2.5 end-2.5 text-[10px] font-semibold px-2.5 py-1.5 rounded-lg is-interactive bg-[rgb(255_255_255_/_0.15)] text-[#fff] [backdrop-filter:blur(6px)]"
                onClick={() => setShipmentOpen(true)}
              >
                View shipment →
              </button>
            </div>
          </div>
          {/* Right stack: Fleet Status + Active Alerts */}
          <div className="col-span-12 lg:col-span-4 grid grid-cols-1 gap-4">
            {/* Fleet Status Overview */}
            <article className="surface-card is-interactive p-5 animate-rise-in">
              <div className="flex items-center justify-between mb-3">
                <h2 className="font-display font-bold text-[13.5px]">Fleet Status Overview</h2>
                <span className="badge-soft badge-info !text-[10px]">312 units</span>
              </div>
              <div className="grid grid-cols-4 gap-2 text-center">
                <div className="rounded-lg p-2 u-background-surface-sunken">
                  <p className="font-display font-bold text-[16px] u-color-color-success-600 counter-up">218</p>
                  <p className="text-[9.5px] mt-0.5 u-color-text-tertiary">Moving</p>
                </div>
                <div className="rounded-lg p-2 u-background-surface-sunken">
                  <p className="font-display font-bold text-[16px] u-color-color-info-600 counter-up">54</p>
                  <p className="text-[9.5px] mt-0.5 u-color-text-tertiary">Loading</p>
                </div>
                <div className="rounded-lg p-2 u-background-surface-sunken">
                  <p className="font-display font-bold text-[16px] u-color-color-warning-600 counter-up">28</p>
                  <p className="text-[9.5px] mt-0.5 u-color-text-tertiary">Idle</p>
                </div>
                <div className="rounded-lg p-2 u-background-surface-sunken">
                  <p className="font-display font-bold text-[16px] u-color-color-danger-600 counter-up">12</p>
                  <p className="text-[9.5px] mt-0.5 u-color-text-tertiary">Maint.</p>
                </div>
              </div>
            </article>
            {/* Active Alerts Panel */}
            <article className="surface-card is-interactive p-5 animate-rise-in flex-1">
              <div className="flex items-center justify-between mb-3">
                <h2 className="font-display font-bold text-[13.5px] flex items-center gap-2">
                  Active Alerts
                  <span className="relative flex size-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 u-background-color-danger-500" />
                    <span className="relative inline-flex rounded-full size-2 u-background-color-danger-500" />
                  </span>
                </h2>
                <span className="badge-soft badge-danger !text-[10px]">5 open</span>
              </div>
              <ul className="space-y-2">
                <li className="flex items-start gap-2.5 p-2 rounded-lg u-background-color-mix-in-oklab-color-danger-500-8-transparent">
                  <i className="icon-thermometer-snowflake text-[13px] mt-0.5 shrink-0 u-color-color-danger-600" />
                  <div className="min-w-0 flex-1">
                    <p className="text-[11.5px] font-semibold">Reefer temp breach — TRK-4471</p>
                    <p className="text-[10px] u-color-text-tertiary">-2.1°C above threshold · 3m ago</p>
                  </div>
                </li>
                <li className="flex items-start gap-2.5 p-2 rounded-lg u-background-color-mix-in-oklab-color-warning-500-8-transparen">
                  <i className="icon-clock-alert text-[13px] mt-0.5 shrink-0 u-color-color-warning-600" />
                  <div className="min-w-0 flex-1">
                    <p className="text-[11.5px] font-semibold">ETA slip — SHP-88213</p>
                    <p className="text-[10px] u-color-text-tertiary">Now 4h behind schedule · 12m ago</p>
                  </div>
                </li>
                <li className="flex items-start gap-2.5 p-2 rounded-lg u-background-color-mix-in-oklab-color-warning-500-8-transparen">
                  <i className="icon-fuel text-[13px] mt-0.5 shrink-0 u-color-color-warning-600" />
                  <div className="min-w-0 flex-1">
                    <p className="text-[11.5px] font-semibold">Low fuel — TRK-2209</p>
                    <p className="text-[10px] u-color-text-tertiary">9% remaining, nearest depot 42km · 20m ago</p>
                  </div>
                </li>
                <li className="flex items-start gap-2.5 p-2 rounded-lg u-background-color-mix-in-oklab-color-danger-500-8-transparent">
                  <i className="icon-package-x text-[13px] mt-0.5 shrink-0 u-color-color-danger-600" />
                  <div className="min-w-0 flex-1">
                    <p className="text-[11.5px] font-semibold">Customs hold — CNT-90142</p>
                    <p className="text-[10px] u-color-text-tertiary">Documentation mismatch · 41m ago</p>
                  </div>
                </li>
              </ul>
            </article>
          </div>
        </div>
        {/* ============ Bento Row 2: Warehouse Capacity / Vehicle Tracking / Route Optimizer ============ */}
        <div className="bento-grid">
          {/* Warehouse Capacity Monitor */}
          <div className="surface-card is-interactive col-span-12 lg:col-span-4 p-5 animate-rise-in">
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-display font-bold text-[14px]">Warehouse Capacity Monitor</h2>
              <button type="button" className="header-icon-btn" aria-label="جمع‌شونده">
                <i className="icon-chevron-down text-[12px]" />
              </button>
            </div>
            <div className="space-y-3">
              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[12px] font-medium">DC-Memphis (TN)</span>
                  <span className="text-[11.5px] font-semibold u-color-color-danger-600">94%</span>
                </div>
                <div className="h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
                  <div className="h-full rounded-full w-[94%] bg-[var(--color-danger-500)]" />
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[12px] font-medium">DC-Rotterdam (NL)</span>
                  <span className="text-[11.5px] font-semibold u-color-color-warning-600">81%</span>
                </div>
                <div className="h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
                  <div className="h-full rounded-full w-[81%] bg-[var(--color-warning-500)]" />
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[12px] font-medium">DC-Singapore</span>
                  <span className="text-[11.5px] font-semibold">67%</span>
                </div>
                <div className="h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
                  <div className="h-full rounded-full w-[67%] bg-[var(--color-info-500)]" />
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[12px] font-medium">DC-Dallas (TX)</span>
                  <span className="text-[11.5px] font-semibold u-color-color-success-600">42%</span>
                </div>
                <div className="h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
                  <div className="h-full rounded-full u-width-42_background-color-success-500" />
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[12px] font-medium">DC-Atlanta (GA)</span>
                  <span className="text-[11.5px] font-semibold">58%</span>
                </div>
                <div className="h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
                  <div className="h-full rounded-full w-[58%] bg-[var(--color-info-500)]" />
                </div>
              </div>
            </div>
          </div>
          {/* Vehicle Live Tracking */}
          <div className="surface-card is-interactive col-span-12 lg:col-span-4 p-5 animate-rise-in">
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-display font-bold text-[14px]">Vehicle Live Tracking</h2>
              <span className="badge-soft badge-success !text-[10px]">زنده</span>
            </div>
            <ul className="space-y-1 -mx-1.5 max-h-[212px] overflow-y-auto scroll-thin">
              <li className="flex items-center gap-3 px-1.5 py-2 rounded-lg hover:bg-[var(--surface-sunken)]">
                <span className="relative flex size-2 shrink-0">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 u-background-color-success-500" />
                  <span className="relative inline-flex rounded-full size-2 u-background-color-success-500" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[12px] font-semibold truncate">TRK-4471 · I-40 near Amarillo</span>
                  <span className="block text-[10.5px] u-color-text-tertiary">62 mph · last ping 4s ago</span>
                </span>
              </li>
              <li className="flex items-center gap-3 px-1.5 py-2 rounded-lg hover:bg-[var(--surface-sunken)]">
                <span className="relative flex size-2 shrink-0">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 u-background-color-success-500" />
                  <span className="relative inline-flex rounded-full size-2 u-background-color-success-500" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[12px] font-semibold truncate">TRK-2209 · A1 approaching Antwerp</span>
                  <span className="block text-[10.5px] u-color-text-tertiary">48 mph · last ping 9s ago</span>
                </span>
              </li>
              <li className="flex items-center gap-3 px-1.5 py-2 rounded-lg hover:bg-[var(--surface-sunken)]">
                <span className="size-2 rounded-full shrink-0 u-background-color-warning-500" />
                <span className="min-w-0 flex-1">
                  <span className="block text-[12px] font-semibold truncate">
                    TRK-3390 · Idling at Dock 12, DC-Memphis
                  </span>
                  <span className="block text-[10.5px] u-color-text-tertiary">0 mph · last ping 1m ago</span>
                </span>
              </li>
              <li className="flex items-center gap-3 px-1.5 py-2 rounded-lg hover:bg-[var(--surface-sunken)]">
                <span className="relative flex size-2 shrink-0">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 u-background-color-success-500" />
                  <span className="relative inline-flex rounded-full size-2 u-background-color-success-500" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[12px] font-semibold truncate">VAN-1187 · M25 near Heathrow</span>
                  <span className="block text-[10.5px] u-color-text-tertiary">39 mph · last ping 6s ago</span>
                </span>
              </li>
              <li className="flex items-center gap-3 px-1.5 py-2 rounded-lg hover:bg-[var(--surface-sunken)]">
                <span className="size-2 rounded-full shrink-0 u-background-color-danger-500" />
                <span className="min-w-0 flex-1">
                  <span className="block text-[12px] font-semibold truncate">
                    TRK-5502 · Signal lost, last seen I-10
                  </span>
                  <span className="block text-[10.5px] u-color-text-tertiary">GPS offline · 14m ago</span>
                </span>
              </li>
            </ul>
          </div>
          {/* Delivery Route Optimizer */}
          <div className="surface-card is-interactive col-span-12 lg:col-span-4 p-5 animate-rise-in">
            <h2 className="font-display font-bold text-[14px] mb-3">Delivery Route Optimizer</h2>
            <div className="grid grid-cols-2 gap-2.5">
              <div className="rounded-lg p-3 u-background-surface-sunken">
                <p className="text-[10px] font-bold uppercase tracking-wide u-color-text-tertiary">قبل</p>
                <p className="font-display font-bold text-[18px] mt-1">6h 40m</p>
                <p className="text-[10.5px] u-color-text-tertiary">14 stops · 212 mi</p>
              </div>
              <div className="rounded-lg p-3 bg-[color-mix(in_oklab,_var(--color-success-500)_12%,_transparent)]">
                <p className="text-[10px] font-bold uppercase tracking-wide u-color-color-success-600">After (AI)</p>
                <p className="font-display font-bold text-[18px] mt-1 u-color-color-success-600">5h 05m</p>
                <p className="text-[10.5px] u-color-text-tertiary">14 stops · 176 mi</p>
              </div>
            </div>
            <div className="ai-callout rounded-xl p-3 mt-3">
              <p className="text-[11.5px] leading-snug font-medium">
                Reordering stops 4–9 saves <strong>95 minutes</strong> and <strong>36 miles</strong> on Route R-118
                today.
              </p>
            </div>
            <button type="button" className="btn btn-outline !text-[11.5px] w-full mt-3">
              Apply Optimized Route
            </button>
          </div>
        </div>
        {/* ============ Bento Row 3: Dispatch Queue / Warehouse Utilization heatmap / Loading Docks / Shipment Timeline ============ */}
        <div className="bento-grid">
          {/* Dispatch Queue */}
          <div className="surface-card is-interactive col-span-12 lg:col-span-3 p-5 animate-rise-in">
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-display font-bold text-[14px]">Dispatch Queue</h2>
              <span className="badge-soft badge-warning !text-[10px]">9 pending</span>
            </div>
            <ul className="space-y-2">
              <li className="flex items-center gap-2.5 p-2.5 rounded-lg u-background-surface-sunken_border-inline-start-3px-solid-colo-4">
                <span className="grid place-items-center size-7 rounded-md shrink-0 text-[10px] font-bold bg-[color-mix(in_oklab,_var(--color-danger-500)_16%,_transparent)] text-[var(--color-danger-600)]">
                  P1
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-[11.5px] font-semibold truncate">SHP-88213 · Cold chain</p>
                  <p className="text-[10px] flex items-center gap-1 u-color-color-success-600">
                    <i className="icon-check-circle text-[10px]" />
                    Dock 4 · ready now
                  </p>
                </div>
              </li>
              <li className="flex items-center gap-2.5 p-2.5 rounded-lg u-background-surface-sunken_border-inline-start-3px-solid-colo">
                <span className="grid place-items-center size-7 rounded-md shrink-0 text-[10px] font-bold u-background-color-mix-in-oklab-color-warning-500-16-transpare">
                  P2
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-[11.5px] font-semibold truncate">SHP-88220 · Retail restock</p>
                  <p className="text-[10px] u-color-text-tertiary">Dock 7 · ready in 12m</p>
                </div>
              </li>
              <li className="flex items-center gap-2.5 p-2.5 rounded-lg u-background-surface-sunken_border-inline-start-3px-solid-bord">
                <span className="grid place-items-center size-7 rounded-md shrink-0 text-[10px] font-bold u-background-surface-raised_color-text-tertiary">
                  P3
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-[11.5px] font-semibold truncate">SHP-88231 · Standard freight</p>
                  <p className="text-[10px] u-color-text-tertiary">Dock 2 · ready in 40m</p>
                </div>
              </li>
            </ul>
          </div>
          {/* Warehouse Utilization Heatmap (per-zone) */}
          <div className="surface-card is-interactive col-span-12 lg:col-span-4 p-5 animate-rise-in">
            <h2 className="font-display font-bold text-[14px] mb-1">Warehouse Utilization</h2>
            <p className="text-[11px] mb-3 u-color-text-tertiary">Zone occupancy · DC-Memphis</p>
            <div className="grid grid-cols-6 gap-1">
              <div className="aspect-square rounded u-background-color-danger-500" title="Zone A1" />
              <div className="aspect-square rounded u-background-color-danger-400" title="Zone A2" />
              <div className="aspect-square rounded u-background-color-warning-500" title="Zone A3" />
              <div className="aspect-square rounded u-background-color-warning-400" title="Zone A4" />
              <div className="aspect-square rounded u-background-color-success-400" title="Zone A5" />
              <div className="aspect-square rounded u-background-color-success-500" title="Zone A6" />
              <div className="aspect-square rounded u-background-color-danger-400" />
              <div className="aspect-square rounded u-background-color-warning-500" />
              <div className="aspect-square rounded u-background-color-warning-400" />
              <div className="aspect-square rounded u-background-color-success-500" />
              <div className="aspect-square rounded u-background-color-success-600" />
              <div className="aspect-square rounded u-background-color-success-400" />
              <div className="aspect-square rounded u-background-color-warning-500" />
              <div className="aspect-square rounded u-background-color-warning-400" />
              <div className="aspect-square rounded u-background-color-success-400" />
              <div className="aspect-square rounded u-background-color-success-500" />
              <div className="aspect-square rounded u-background-color-success-600" />
              <div className="aspect-square rounded u-background-color-success-500" />
            </div>
            <div className="flex items-center justify-between mt-3 text-[10px] u-color-text-tertiary">
              <span className="flex items-center gap-1">
                <span className="size-1.5 rounded-full u-background-color-danger-500" />
                Overloaded
              </span>
              <span className="flex items-center gap-1">
                <span className="size-1.5 rounded-full u-background-color-warning-500" />
                زیاد
              </span>
              <span className="flex items-center gap-1">
                <span className="size-1.5 rounded-full u-background-color-success-500" />
                Optimal
              </span>
            </div>
          </div>
          {/* Loading Dock Status */}
          <div className="surface-card is-interactive col-span-12 lg:col-span-5 p-5 animate-rise-in">
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-display font-bold text-[14px]">Loading Dock Status</h2>
              <span className="text-[10.5px] font-semibold u-color-text-tertiary">DC-Memphis</span>
            </div>
            <div className="grid grid-cols-3 gap-2.5 text-center mb-3.5">
              <div className="rounded-lg p-2 u-background-surface-sunken">
                <p className="font-display font-bold text-[15px] u-color-color-success-600">5</p>
                <p className="text-[9px] u-color-text-tertiary">Loading</p>
              </div>
              <div className="rounded-lg p-2 u-background-surface-sunken">
                <p className="font-display font-bold text-[15px] u-color-color-warning-600">2</p>
                <p className="text-[9px] u-color-text-tertiary">در صف</p>
              </div>
              <div className="rounded-lg p-2 u-background-surface-sunken">
                <p className="font-display font-bold text-[15px] u-color-color-danger-600">2</p>
                <p className="text-[9px] u-color-text-tertiary">Blocked</p>
              </div>
            </div>
            <div className="grid grid-cols-4 sm:grid-cols-6 gap-2">
              <span className="badge-soft badge-danger justify-center !text-[10.5px] py-1.5">Dock 1</span>
              <span className="badge-soft badge-success justify-center !text-[10.5px] py-1.5">Dock 2</span>
              <span className="badge-soft badge-success justify-center !text-[10.5px] py-1.5">Dock 3</span>
              <span className="badge-soft badge-warning justify-center !text-[10.5px] py-1.5">Dock 4</span>
              <span className="badge-soft badge-neutral justify-center !text-[10.5px] py-1.5">Dock 5</span>
              <span className="badge-soft badge-success justify-center !text-[10.5px] py-1.5">Dock 6</span>
              <span className="badge-soft badge-warning justify-center !text-[10.5px] py-1.5">Dock 7</span>
              <span className="badge-soft badge-neutral justify-center !text-[10.5px] py-1.5">Dock 8</span>
              <span className="badge-soft badge-success justify-center !text-[10.5px] py-1.5">Dock 9</span>
              <span className="badge-soft badge-success justify-center !text-[10.5px] py-1.5">Dock 10</span>
              <span className="badge-soft badge-danger justify-center !text-[10.5px] py-1.5">Dock 11</span>
              <span className="badge-soft badge-neutral justify-center !text-[10.5px] py-1.5">Dock 12</span>
            </div>
            <div className="flex items-center gap-3 mt-3 text-[10px] u-color-text-tertiary">
              <span className="flex items-center gap-1">
                <span className="size-1.5 rounded-full u-background-color-success-500" />
                Loading
              </span>
              <span className="flex items-center gap-1">
                <span className="size-1.5 rounded-full u-background-color-warning-500" />
                در صف
              </span>
              <span className="flex items-center gap-1">
                <span className="size-1.5 rounded-full u-background-color-danger-500" />
                Blocked
              </span>
              <span className="flex items-center gap-1">
                <span className="size-1.5 rounded-full u-background-color-neutral-400" />
                رایگان
              </span>
            </div>
            <div className="flex items-center justify-between mt-3.5 pt-3 text-[10.5px] u-border-top-1px-solid-border-subtle_color-text-tertiary">
              <span className="flex items-center gap-1.5">
                <i className="icon-clock text-[11px]" />
                Avg. dock turnaround <strong className="u-color-text-primary-inherit">34 min</strong>
              </span>
              <span className="flex items-center gap-1.5">
                <i className="icon-package-check text-[11px]" />
                128 trucks processed today
              </span>
            </div>
          </div>
        </div>
        {/* ============ Bento Row 4: Shipment Timeline / Delivery Heatmap / Fulfillment Funnel ============ */}
        <div className="bento-grid">
          {/* Shipment Timeline (vertical) */}
          <div className="surface-card is-interactive col-span-12 lg:col-span-4 p-5 animate-rise-in">
            <h2 className="font-display font-bold text-[14px] mb-4">Shipment Timeline — SHP-88213</h2>
            <ol className="relative border-s-2 ps-4 space-y-5 u-border-color-border-subtle">
              <li className="relative">
                <span className="absolute -start-[21px] top-0.5 size-3 rounded-full u-background-color-success-500" />
                <p className="text-[12px] font-semibold">Picked up · Memphis DC</p>
                <p className="text-[10.5px] u-color-text-tertiary">Jul 20, 6:12 AM</p>
              </li>
              <li className="relative">
                <span className="absolute -start-[21px] top-0.5 size-3 rounded-full u-background-color-warning-500" />
                <p className="text-[12px] font-semibold">Delay flagged — weather reroute</p>
                <p className="text-[10.5px] u-color-text-tertiary">Jul 21, 3:10 PM</p>
              </li>
              <li className="relative">
                <span className="absolute -start-[21px] top-0.5 size-3 rounded-full u-background-surface-sunken_border-2px-solid-border-default" />
                <p className="text-[12px] font-semibold u-color-text-tertiary">در حال تحویل</p>
                <p className="text-[10.5px] u-color-text-tertiary">ETA Jul 22, 4:30 PM</p>
              </li>
              <li className="relative">
                <span className="absolute -start-[21px] top-0.5 size-3 rounded-full u-background-surface-sunken_border-2px-solid-border-default" />
                <p className="text-[12px] font-semibold u-color-text-tertiary">تحویل‌شده</p>
                <p className="text-[10.5px] u-color-text-tertiary">در انتظار</p>
              </li>
            </ol>
          </div>
          {/* Delivery Heatmap (day x region) */}
          <div className="surface-card is-interactive col-span-12 lg:col-span-5 p-5 animate-rise-in">
            <h2 className="font-display font-bold text-[14px] mb-1">Delivery Heatmap</h2>
            <p className="text-[11px] mb-3 u-color-text-tertiary">On-time delivery rate by region &amp; day</p>
            <div className="overflow-x-auto scroll-thin">
              <div className="grid grid-cols-8 gap-1 min-w-[380px] text-center">
                <div />
                <div className="text-[9.5px] font-semibold u-color-text-tertiary">دوشنبه</div>
                <div className="text-[9.5px] font-semibold u-color-text-tertiary">سه‌شنبه</div>
                <div className="text-[9.5px] font-semibold u-color-text-tertiary">چهارشنبه</div>
                <div className="text-[9.5px] font-semibold u-color-text-tertiary">پنجشنبه</div>
                <div className="text-[9.5px] font-semibold u-color-text-tertiary">جمعه</div>
                <div className="text-[9.5px] font-semibold u-color-text-tertiary">شنبه</div>
                <div className="text-[9.5px] font-semibold u-color-text-tertiary">یکشنبه</div>
                <div className="text-[9.5px] font-semibold text-right pe-1 u-color-text-tertiary">NA</div>
                <div className="aspect-square rounded u-background-color-success-600" />
                <div className="aspect-square rounded u-background-color-success-500" />
                <div className="aspect-square rounded u-background-color-success-600" />
                <div className="aspect-square rounded u-background-color-warning-400" />
                <div className="aspect-square rounded u-background-color-success-500" />
                <div className="aspect-square rounded u-background-color-success-400" />
                <div className="aspect-square rounded u-background-color-success-300" />
                <div className="text-[9.5px] font-semibold text-right pe-1 u-color-text-tertiary">EU</div>
                <div className="aspect-square rounded u-background-color-success-500" />
                <div className="aspect-square rounded u-background-color-warning-400" />
                <div className="aspect-square rounded u-background-color-success-400" />
                <div className="aspect-square rounded u-background-color-success-500" />
                <div className="aspect-square rounded u-background-color-danger-400" />
                <div className="aspect-square rounded u-background-color-success-300" />
                <div className="aspect-square rounded u-background-color-success-400" />
                <div className="text-[9.5px] font-semibold text-right pe-1 u-color-text-tertiary">APAC</div>
                <div className="aspect-square rounded u-background-color-success-400" />
                <div className="aspect-square rounded u-background-color-success-500" />
                <div className="aspect-square rounded u-background-color-success-600" />
                <div className="aspect-square rounded u-background-color-success-600" />
                <div className="aspect-square rounded u-background-color-warning-500" />
                <div className="aspect-square rounded u-background-color-success-500" />
                <div className="aspect-square rounded u-background-color-success-400" />
              </div>
            </div>
          </div>
          {/* Order Fulfillment Flow (stepped funnel) */}
          <div className="surface-card is-interactive col-span-12 lg:col-span-3 p-5 animate-rise-in">
            <h2 className="font-display font-bold text-[14px] mb-3">Order Fulfillment Flow</h2>
            <div className="space-y-1.5">
              <div className="rounded-md py-1.5 px-2.5 text-[11px] font-semibold flex items-center justify-between w-[100%] bg-[var(--color-primary-600)] text-[#fff]">
                <span>Order placed</span>
                <span>5,120</span>
              </div>
              <div className="rounded-md py-1.5 px-2.5 text-[11px] font-semibold flex items-center justify-between mx-auto w-[92%] bg-[var(--color-primary-500)] text-[#fff]">
                <span>Picked</span>
                <span>4,710</span>
              </div>
              <div className="rounded-md py-1.5 px-2.5 text-[11px] font-semibold flex items-center justify-between mx-auto w-[82%] bg-[var(--color-info-500)] text-[#fff]">
                <span>Packed</span>
                <span>4,192</span>
              </div>
              <div className="rounded-md py-1.5 px-2.5 text-[11px] font-semibold flex items-center justify-between mx-auto w-[70%] bg-[var(--color-info-600)] text-[#fff]">
                <span>Dispatched</span>
                <span>3,584</span>
              </div>
              <div className="rounded-md py-1.5 px-2.5 text-[11px] font-semibold flex items-center justify-between mx-auto u-width-60_background-color-success-500_color-fff">
                <span>تحویل‌شده</span>
                <span>3,061</span>
              </div>
            </div>
            <p className="text-[10.5px] mt-3 u-color-text-tertiary">59.8% end-to-end conversion · avg. 2.3 days</p>
          </div>
        </div>
        {/* ============ Bento Row 5: Carrier & Customs Command Panel (new concept: unified table + timeline rail) ============ */}
        <div className="bento-grid">
          {/* Carrier leaderboard, table-style instead of ring gauges */}
          <div className="surface-card is-interactive col-span-12 lg:col-span-7 p-5 animate-rise-in">
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-display font-bold text-[14px]">Carrier &amp; Inventory Command Panel</h2>
              <span className="badge-soft badge-info !text-[10px]">زنده</span>
            </div>
            <table className="w-full text-[12px] border-collapse">
              <thead>
                <tr className="text-[10px] font-semibold uppercase tracking-wide u-color-text-tertiary">
                  <th className="text-start pb-2 font-semibold" scope="col">
                    حمل‌کننده
                  </th>
                  <th className="text-start pb-2 font-semibold" scope="col">
                    Mode
                  </th>
                  <th className="text-end pb-2 font-semibold" scope="col">
                    ارسال‌ها
                  </th>
                  <th className="text-end pb-2 font-semibold" scope="col">
                    امتیاز
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t u-border-color-border-subtle">
                  <td className="py-2 font-semibold">Maersk Line</td>
                  <td className="py-2 u-color-text-tertiary">Ocean</td>
                  <td className="py-2 text-end">842</td>
                  <td className="py-2 text-end">
                    <span className="badge-soft badge-success !text-[10px]">96</span>
                  </td>
                </tr>
                <tr className="border-t u-border-color-border-subtle">
                  <td className="py-2 font-semibold">FedEx Freight</td>
                  <td className="py-2 u-color-text-tertiary">Ground</td>
                  <td className="py-2 text-end">1,204</td>
                  <td className="py-2 text-end">
                    <span className="badge-soft badge-success !text-[10px]">91</span>
                  </td>
                </tr>
                <tr className="border-t u-border-color-border-subtle">
                  <td className="py-2 font-semibold">DHL Global Forwarding</td>
                  <td className="py-2 u-color-text-tertiary">Air</td>
                  <td className="py-2 text-end">610</td>
                  <td className="py-2 text-end">
                    <span className="badge-soft badge-warning !text-[10px]">84</span>
                  </td>
                </tr>
                <tr className="border-t u-border-color-border-subtle">
                  <td className="py-2 font-semibold">Regional Express Co.</td>
                  <td className="py-2 u-color-text-tertiary">Ground</td>
                  <td className="py-2 text-end">318</td>
                  <td className="py-2 text-end">
                    <span className="badge-soft badge-danger !text-[10px]">68</span>
                  </td>
                </tr>
              </tbody>
            </table>
            <div className="flex items-center justify-between mt-4 pt-3 u-border-top-1px-solid-border-subtle">
              <p className="text-[11px] font-semibold flex items-center gap-1.5">
                <span className="relative flex size-1.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 u-background-color-info-500" />
                  <span className="relative inline-flex rounded-full size-1.5 u-background-color-info-500" />
                </span>
                Inventory pulse
              </p>
              <p className="text-[10.5px] u-color-text-tertiary">Updated 8s ago</p>
            </div>
            <div className="flex items-center gap-2 mt-2 overflow-x-auto scroll-thin pb-1">
              <span className="shrink-0 inline-flex items-center gap-1.5 text-[11px] font-medium rounded-full px-2.5 py-1 u-background-surface-sunken">
                <i className="icon-arrow-down-to-line text-[11px] u-color-color-success-600" />
                +1,200 SKU-4471 · Memphis
              </span>
              <span className="shrink-0 inline-flex items-center gap-1.5 text-[11px] font-medium rounded-full px-2.5 py-1 u-background-surface-sunken">
                <i className="icon-arrow-up-from-line text-[11px] u-color-color-danger-600" />
                -340 SKU-1029 · Dallas
              </span>
              <span className="shrink-0 inline-flex items-center gap-1.5 text-[11px] font-medium rounded-full px-2.5 py-1 u-background-surface-sunken">
                <i className="icon-refresh-cw text-[11px] u-color-color-warning-600" />
                Cycle count · Singapore
              </span>
            </div>
          </div>
          {/* Customs clearance, vertical timeline instead of checklist */}
          <div className="surface-card is-interactive col-span-12 lg:col-span-5 p-5 animate-rise-in">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display font-bold text-[14px]">Customs Clearance Timeline</h2>
              <span className="text-[10.5px] font-semibold u-color-text-tertiary">CNT-90112</span>
            </div>
            <ol className="relative ms-1.5 ps-4 space-y-4 u-border-inline-start-2px-solid-border-subtle">
              <li className="relative">
                <span className="absolute -start-[21px] top-0.5 size-3 rounded-full border-2 u-background-color-success-500_border-color-surface-raised" />
                <p className="text-[12px] font-semibold">Documents submitted</p>
                <p className="text-[10.5px] u-color-text-tertiary">Today, 5:40 AM</p>
              </li>
              <li className="relative">
                <span className="absolute -start-[21px] top-0.5 size-3 rounded-full border-2 u-background-color-success-500_border-color-surface-raised" />
                <p className="text-[12px] font-semibold">Duties assessed</p>
                <p className="text-[10.5px] u-color-text-tertiary">Today, 6:12 AM</p>
              </li>
              <li className="relative">
                <span className="absolute -start-[21px] top-0.5 size-3 rounded-full border-2 u-background-color-info-500_border-color-surface-raised" />
                <p className="text-[12px] font-semibold">Inspection scheduled</p>
                <p className="text-[10.5px] u-color-text-tertiary">Awaiting slot</p>
              </li>
              <li className="relative">
                <span className="absolute -start-[21px] top-0.5 size-3 rounded-full border-2 u-background-color-danger-500_border-color-surface-raised" />
                <p className="text-[12px] font-semibold">Held — doc mismatch</p>
                <p className="text-[10.5px] u-color-text-tertiary">CNT-90142 · needs action</p>
              </li>
              <li className="relative opacity-50">
                <span className="absolute -start-[21px] top-0.5 size-3 rounded-full border-2 bg-[var(--surface-sunken)] [border-color:var(--surface-raised)]" />
                <p className="text-[12px] font-semibold">Released to carrier</p>
                <p className="text-[10.5px] u-color-text-tertiary">—</p>
              </li>
            </ol>
          </div>
        </div>
        {/* ============ Bento Row 7: Ops Feed (new concept — unified activity rail + roster/actions) ============ */}
        <div className="bento-grid">
          {/* Unified activity timeline: events + exceptions merged, most recent first */}
          <div className="surface-card is-interactive col-span-12 lg:col-span-7 p-5 animate-rise-in">
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-display font-bold text-[14px]">Live Operations Feed</h2>
              <span className="relative flex size-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 u-background-color-info-500" />
                <span className="relative inline-flex rounded-full size-2 u-background-color-info-500" />
              </span>
            </div>
            <ul className="space-y-1">
              <li className="flex items-center gap-3 p-2 rounded-lg hover:bg-[var(--surface-sunken)]">
                <span className="grid place-items-center size-7 rounded-lg shrink-0 bg-[color-mix(in_oklab,_var(--color-danger-500)_12%,_transparent)]">
                  <i className="icon-map-pin-off text-[12px] u-color-color-danger-600" />
                </span>
                <span className="min-w-0 flex-1 text-[12px]">
                  Address unreachable — <strong>SHP-88214</strong>
                </span>
                <span className="badge-soft badge-danger !text-[10px] shrink-0">زیاد</span>
              </li>
              <li className="flex items-center gap-3 p-2 rounded-lg hover:bg-[var(--surface-sunken)]">
                <span className="grid place-items-center size-7 rounded-lg shrink-0 u-background-color-mix-in-oklab-color-primary-500-12-transpare">
                  <i className="icon-truck text-[12px] u-color-color-primary-600" />
                </span>
                <span className="min-w-0 flex-1 text-[12px]">
                  <strong>TRK-4471</strong> departed Memphis DC
                </span>
                <span className="text-[10px] shrink-0 u-color-text-tertiary">2m ago</span>
              </li>
              <li className="flex items-center gap-3 p-2 rounded-lg hover:bg-[var(--surface-sunken)]">
                <span className="grid place-items-center size-7 rounded-lg shrink-0 u-background-color-mix-in-oklab-color-warning-500-12-transpare">
                  <i className="icon-package-x text-[12px] u-color-color-warning-600" />
                </span>
                <span className="min-w-0 flex-1 text-[12px]">
                  Damaged in transit — <strong>SHP-88276</strong>
                </span>
                <span className="badge-soft badge-danger !text-[10px] shrink-0">زیاد</span>
              </li>
              <li className="flex items-center gap-3 p-2 rounded-lg hover:bg-[var(--surface-sunken)]">
                <span className="grid place-items-center size-7 rounded-lg shrink-0 u-background-color-mix-in-oklab-color-info-500-12-transparent">
                  <i className="icon-ship text-[12px] u-color-color-info-600" />
                </span>
                <span className="min-w-0 flex-1 text-[12px]">
                  Vessel <strong>MV Horizon</strong> docked at Rotterdam
                </span>
                <span className="text-[10px] shrink-0 u-color-text-tertiary">14m ago</span>
              </li>
              <li className="flex items-center gap-3 p-2 rounded-lg hover:bg-[var(--surface-sunken)]">
                <span className="grid place-items-center size-7 rounded-lg shrink-0 u-background-color-mix-in-oklab-color-warning-500-12-transpare">
                  <i className="icon-cloud-rain text-[12px] u-color-color-warning-600" />
                </span>
                <span className="min-w-0 flex-1 text-[12px]">
                  Weather hold — <strong>SHP-88301</strong>
                </span>
                <span className="badge-soft badge-warning !text-[10px] shrink-0">متوسط</span>
              </li>
              <li className="flex items-center gap-3 p-2 rounded-lg hover:bg-[var(--surface-sunken)]">
                <span className="grid place-items-center size-7 rounded-lg shrink-0 u-background-color-mix-in-oklab-color-primary-500-12-transpare">
                  <i className="icon-package-check text-[12px] u-color-color-primary-600" />
                </span>
                <span className="min-w-0 flex-1 text-[12px]">
                  <strong>1,204 parcels</strong> sorted at Dallas hub
                </span>
                <span className="text-[10px] shrink-0 u-color-text-tertiary">22m ago</span>
              </li>
              <li className="flex items-center gap-3 p-2 rounded-lg hover:bg-[var(--surface-sunken)]">
                <span className="grid place-items-center size-7 rounded-lg shrink-0 u-background-color-mix-in-oklab-color-warning-500-12-transpare">
                  <i className="icon-alert-triangle text-[12px] u-color-color-warning-600" />
                </span>
                <span className="min-w-0 flex-1 text-[12px]">Route R-118 rerouted for storm</span>
                <span className="text-[10px] shrink-0 u-color-text-tertiary">31m ago</span>
              </li>
              <li className="flex items-center gap-3 p-2 rounded-lg hover:bg-[var(--surface-sunken)]">
                <span className="grid place-items-center size-7 rounded-lg shrink-0 u-background-color-mix-in-oklab-color-primary-500-12-transpare">
                  <i className="icon-truck text-[12px] u-color-color-primary-600" />
                </span>
                <span className="min-w-0 flex-1 text-[12px]">
                  <strong>TRK-4488</strong> arrived at Denver DC
                </span>
                <span className="text-[10px] shrink-0 u-color-text-tertiary">38m ago</span>
              </li>
              <li className="flex items-center gap-3 p-2 rounded-lg hover:bg-[var(--surface-sunken)]">
                <span className="grid place-items-center size-7 rounded-lg shrink-0 u-background-color-mix-in-oklab-color-info-500-12-transparent">
                  <i className="icon-file-check text-[12px] u-color-color-info-600" />
                </span>
                <span className="min-w-0 flex-1 text-[12px]">
                  Customs cleared — <strong>SHP-88295</strong>
                </span>
                <span className="text-[10px] shrink-0 u-color-text-tertiary">45m ago</span>
              </li>
            </ul>
          </div>
          {/* Right rail: driver roster strip + AI-driven next actions */}
          <div className="col-span-12 lg:col-span-5 grid grid-cols-1 gap-4">
            <article className="surface-card is-interactive p-5 animate-rise-in">
              <div className="flex items-center justify-between mb-3">
                <h2 className="font-display font-bold text-[13.5px]">Driver Roster</h2>
                <span className="badge-soft badge-primary !text-[10px]">47 on shift</span>
              </div>
              <div className="flex items-center -space-x-2">
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-11.jpg"
                  className="size-9 rounded-full border-2 u-border-color-surface-raised"
                  alt="On-shift staff member profile photo"
                />
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-22.jpg"
                  className="size-9 rounded-full border-2 u-border-color-surface-raised"
                  alt="On-shift staff member profile photo"
                />
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-03.jpg"
                  className="size-9 rounded-full border-2 u-border-color-surface-raised"
                  alt="On-shift staff member profile photo"
                />
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-14.jpg"
                  className="size-9 rounded-full border-2 u-border-color-surface-raised"
                  alt="On-shift staff member profile photo"
                />
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-05.jpg"
                  className="size-9 rounded-full border-2 u-border-color-surface-raised"
                  alt="On-shift staff member profile photo"
                />
                <span className="size-9 rounded-full grid place-items-center text-[10px] font-bold border-2 bg-[var(--surface-sunken)] text-[var(--text-tertiary)] [border-color:var(--surface-raised)]">
                  +42
                </span>
              </div>
              <div className="flex h-1.5 rounded-full overflow-hidden mt-4 u-background-surface-sunken">
                <div className="h-full w-[80.9%] bg-[var(--color-success-500)]" />
                <div className="h-full w-[12.8%] bg-[var(--color-warning-500)]" />
                <div className="h-full w-[6.3%] bg-[var(--color-danger-500)]" />
              </div>
              <div className="flex items-center justify-between gap-2 mt-2.5 text-[10.5px] u-color-text-tertiary">
                <span className="flex items-center gap-1.5">
                  <span className="size-1.5 rounded-full u-background-color-success-500" />
                  38 on route
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="size-1.5 rounded-full u-background-color-warning-500" />6 on break
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="size-1.5 rounded-full u-background-color-danger-500" />3 off duty
                </span>
              </div>
            </article>
            <article className="surface-card is-interactive p-5 animate-rise-in rounded-2xl flex-1 relative overflow-hidden">
              <div className="absolute -top-10 -end-10 size-32 rounded-full opacity-[0.15] blur-2xl pointer-events-none u-background-linear-gradient-135deg-color-primary-600-color-ac" />
              <div className="flex items-center justify-between relative">
                <div className="flex items-center gap-2.5">
                  <span className="grid place-items-center size-8 rounded-lg shrink-0 u-background-linear-gradient-135deg-color-primary-600-color-ac">
                    <i className="icon-sparkles text-[13px]" />
                  </span>
                  <div>
                    <h3 className="font-display font-bold text-[13px]">دستیار هوش مصنوعی</h3>
                    <p className="text-[10px] u-color-text-tertiary">Next best actions</p>
                  </div>
                </div>
                <span className="badge-soft badge-primary !text-[10px]">
                  <span className="relative flex size-1.5 me-1">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-60 u-background-color-primary-500" />
                    <span className="relative inline-flex rounded-full size-1.5 u-background-color-primary-500" />
                  </span>
                  2 live
                </span>
              </div>
              <div className="ai-callout rounded-xl p-3 mt-3.5 flex items-center justify-between gap-3 relative">
                <p className="text-[11px] font-medium leading-snug">Est. impact if applied today</p>
                <p className="text-[12.5px] font-display font-bold shrink-0">$340 · 2.1d saved</p>
              </div>
              <ul className="space-y-2 mt-3 relative">
                <li className="flex items-start gap-2.5 text-[11.5px] p-2.5 rounded-xl u-border-1px-solid-border-subtle hover:bg-[var(--surface-sunken)] transition-colors">
                  <span className="grid place-items-center size-7 rounded-lg shrink-0 mt-0.5 u-background-color-mix-in-oklab-color-primary-500-12-transpare">
                    <i className="icon-merge text-[12px] u-color-color-primary-600" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="font-medium leading-snug">
                      Consolidate SHP-88220 &amp; SHP-88231 — same postcode cluster
                    </p>
                    <p className="text-[10px] u-color-text-tertiary mt-0.5 flex items-center gap-1">
                      <i className="icon-trending-down text-[10px] u-color-color-success-600" />
                      Est. savings $340
                    </p>
                  </div>
                  <button
                    type="button"
                    className="shrink-0 text-[10px] font-semibold px-2.5 py-1.5 rounded-lg text-white u-background-linear-gradient-135deg-color-primary-600-color-ac"
                  >
                    اعمال
                  </button>
                </li>
                <li className="flex items-start gap-2.5 text-[11.5px] p-2.5 rounded-xl u-border-1px-solid-border-subtle hover:bg-[var(--surface-sunken)] transition-colors">
                  <span className="grid place-items-center size-7 rounded-lg shrink-0 mt-0.5 u-background-color-mix-in-oklab-color-warning-500-12-transpare">
                    <i className="icon-clock text-[12px] u-color-color-warning-600" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="font-medium leading-snug">
                      Shift DC-Singapore outbound to evening slot — avoid port congestion
                    </p>
                    <p className="text-[10px] u-color-text-tertiary mt-0.5 flex items-center gap-1">
                      <i className="icon-shield-check text-[10px] u-color-color-success-600" />
                      Avoids ~2.1d delay
                    </p>
                  </div>
                  <button
                    type="button"
                    className="shrink-0 text-[10px] font-semibold px-2.5 py-1.5 rounded-lg text-white u-background-linear-gradient-135deg-color-primary-600-color-ac"
                  >
                    اعمال
                  </button>
                </li>
              </ul>
              <button
                type="button"
                className="block w-full text-center text-[10.5px] font-semibold mt-3 u-color-color-primary-600 relative"
                onClick={() => setCopilotOpen(true)}
              >
                View all recommendations
              </button>
            </article>
          </div>
        </div>
        {/* ============ Bento Row 9: Route Optimization Center / Supply Chain Analytics ============ */}
        <div className="bento-grid">
          {/* Route Optimization Center */}
          <div className="surface-card is-interactive col-span-12 lg:col-span-5 p-5 animate-rise-in">
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-display font-bold text-[14px]">Route Optimization Center</h2>
              <span className="badge-soft badge-primary !text-[10px]">AI-assisted</span>
            </div>
            <div className="grid grid-cols-4 gap-2.5 text-center mb-3">
              <div className="rounded-lg p-2 u-background-surface-sunken">
                <p className="font-display font-bold text-[15px]">184</p>
                <p className="text-[9px] u-color-text-tertiary">Routes optimized</p>
              </div>
              <div className="rounded-lg p-2 u-background-surface-sunken">
                <p className="font-display font-bold text-[15px] u-color-color-success-600">2,140mi</p>
                <p className="text-[9px] u-color-text-tertiary">Distance saved</p>
              </div>
              <div className="rounded-lg p-2 u-background-surface-sunken">
                <p className="font-display font-bold text-[15px] u-color-color-success-600">$9,860</p>
                <p className="text-[9px] u-color-text-tertiary">Fuel saved</p>
              </div>
              <div className="rounded-lg p-2 u-background-surface-sunken">
                <p className="font-display font-bold text-[15px]">93%</p>
                <p className="text-[9px] u-color-text-tertiary">Route efficiency</p>
              </div>
            </div>
            <div className="u-height-150px">
              <Chart type="bar" height={150} options={routeEfficiencyOptions} series={routeEfficiencySeries} />
            </div>
            <ul className="space-y-1.5 mt-3">
              <li className="flex items-center justify-between text-[11.5px]">
                <span className="flex items-center gap-1.5">
                  <i className="icon-alert-triangle text-[12px] u-color-color-warning-500" />
                  Traffic alert · I-40 Amarillo
                </span>
                <span className="text-[10.5px] u-color-text-tertiary">+18 min</span>
              </li>
              <li className="flex items-center justify-between text-[11.5px]">
                <span className="flex items-center gap-1.5">
                  <i className="icon-cloud-rain text-[12px] u-color-color-info-500" />
                  Road conditions · A1 Antwerp
                </span>
                <span className="text-[10.5px] u-color-text-tertiary">Wet, reduced speed</span>
              </li>
            </ul>
          </div>
          {/* Supply Chain Analytics */}
          <div className="surface-card is-interactive col-span-12 lg:col-span-7 p-5 lg:p-6 animate-rise-in relative overflow-hidden">
            <span className="absolute -top-16 -end-10 size-40 rounded-full pointer-events-none bg-[var(--color-primary-500)] opacity-[.10] blur-[48px]" />
            <div className="relative flex items-center justify-between mb-1">
              <div className="flex items-center gap-2.5">
                <span className="grid place-items-center size-9 rounded-xl shrink-0 bg-[linear-gradient(135deg,var(--color-primary-500),var(--color-primary-700))]">
                  <i className="icon-network text-[16px] leading-none u-color-fff" />
                </span>
                <h2 className="font-display font-bold text-[14px]">Supply Chain Analytics</h2>
              </div>
              <span className="badge-soft badge-primary !text-[10px]">
                <span className="size-1.5 rounded-full u-background-currentcolor" />5 dimensions
              </span>
            </div>
            <p className="text-[10.5px] mb-4 u-color-text-tertiary">
              Current performance vs. target across the network
            </p>
            <div className="relative space-y-3">
              <div>
                <div className="flex items-center justify-between text-[11.5px] mb-1">
                  <span className="font-medium">Supplier Reliability</span>
                  <span className="flex items-center gap-1.5">
                    <span className="font-display font-bold text-[12.5px]">92</span>
                    <span className="flex items-center gap-0.5 text-[10px] font-semibold u-color-color-danger-600">
                      <i className="icon-arrow-down text-[9px]" />3 vs target
                    </span>
                  </span>
                </div>
                <div className="h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
                  <div className="h-full rounded-full w-[92%] bg-[var(--color-primary-500)]" />
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between text-[11.5px] mb-1">
                  <span className="font-medium">Lead Time</span>
                  <span className="flex items-center gap-1.5">
                    <span className="font-display font-bold text-[12.5px]">84</span>
                    <span className="flex items-center gap-0.5 text-[10px] font-semibold u-color-color-danger-600">
                      <i className="icon-arrow-down text-[9px]" />6 vs target
                    </span>
                  </span>
                </div>
                <div className="h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
                  <div className="h-full rounded-full w-[84%] bg-[var(--color-primary-500)]" />
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between text-[11.5px] mb-1">
                  <span className="font-medium">Demand Accuracy</span>
                  <span className="flex items-center gap-1.5">
                    <span className="font-display font-bold text-[12.5px]">76</span>
                    <span className="flex items-center gap-0.5 text-[10px] font-semibold u-color-color-danger-600">
                      <i className="icon-arrow-down text-[9px]" />9 vs target
                    </span>
                  </span>
                </div>
                <div className="h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
                  <div className="h-full rounded-full w-[76%] bg-[var(--color-warning-500)]" />
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between text-[11.5px] mb-1">
                  <span className="font-medium">Vendor Rating</span>
                  <span className="flex items-center gap-1.5">
                    <span className="font-display font-bold text-[12.5px]">90</span>
                    <span className="flex items-center gap-0.5 text-[10px] font-semibold u-color-color-danger-600">
                      <i className="icon-arrow-down text-[9px]" />2 vs target
                    </span>
                  </span>
                </div>
                <div className="h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
                  <div className="h-full rounded-full w-[90%] bg-[var(--color-primary-500)]" />
                </div>
              </div>
            </div>
            <div className="relative grid grid-cols-2 gap-3 mt-5 pt-4 border-t u-border-color-border-subtle">
              <div className="rounded-xl p-3.5 bg-[linear-gradient(135deg,rgba(36,153,124,0.12),rgba(36,153,124,0.02))] [border:1px_solid_rgba(36,153,124,0.16)]">
                <p className="text-[9.5px] font-semibold uppercase tracking-wide u-color-text-tertiary">
                  Avg. Lead Time
                </p>
                <p className="font-display font-extrabold text-[19px] mt-1">
                  6.8<span className="text-[11px] font-semibold opacity-70">d</span>
                </p>
              </div>
              <div className="rounded-xl p-3.5 bg-[linear-gradient(135deg,rgba(232,131,15,0.12),rgba(232,131,15,0.02))] [border:1px_solid_rgba(232,131,15,0.16)]">
                <p className="text-[9.5px] font-semibold uppercase tracking-wide u-color-text-tertiary">
                  Inventory Turnover
                </p>
                <p className="font-display font-extrabold text-[19px] mt-1 u-color-color-accent-600">
                  4.2<span className="text-[11px] font-semibold opacity-70">x</span>
                </p>
              </div>
            </div>
          </div>
        </div>
        {/* ============ Advanced Logistics Table ============ */}
        <div className="surface-card !p-0 overflow-hidden animate-rise-in">
          <div className="flex flex-wrap items-center justify-between gap-3 p-5 pb-3">
            <div>
              <h2 className="font-display font-bold text-[15px]">Shipment Operations Ledger</h2>
              <p className="text-[11px] mt-0.5 u-color-text-tertiary">
                Search, filter &amp; manage every active shipment
              </p>
            </div>
          </div>
          <div className="overflow-x-auto scroll-thin">
            <table className="data-table w-full min-w-[1080px]">
              <thead>
                <tr>
                  <th className="w-8" scope="col">
                    <input
                      type="checkbox"
                      className="form-checkbox"
                      aria-label="Select all shipments"
                      checked={allShipmentsSelected}
                      onChange={() => setSelectedShipments(allShipmentsSelected ? [] : shipmentIds)}
                    />
                  </th>
                  <th scope="col">Shipment ID</th>
                  <th scope="col">مشتری</th>
                  <th scope="col">حمل‌کننده</th>
                  <th scope="col">Origin → Destination</th>
                  <th scope="col">وضعیت</th>
                  <th scope="col">اولویت</th>
                  <th scope="col">خودرو</th>
                  <th scope="col">Driver</th>
                  <th scope="col">زمان تقریبی</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <input
                      type="checkbox"
                      className="form-checkbox"
                      aria-label="Select SHP-88213"
                      checked={selectedShipments.includes("SHP-88213")}
                      onChange={() => toggleShipment("SHP-88213")}
                    />
                  </td>
                  <td className="font-semibold">SHP-88213</td>
                  <td className="u-color-text-tertiary">Nova Components Ltd</td>
                  <td>FedEx Freight</td>
                  <td className="u-color-text-tertiary">Memphis → Denver</td>
                  <td>
                    <span className="badge-soft badge-warning">با تأخیر</span>
                  </td>
                  <td>
                    <span className="badge-soft badge-danger !text-[10px]">P1</span>
                  </td>
                  <td>TRK-4471</td>
                  <td>J. Alvarez</td>
                  <td className="u-color-text-tertiary">Jul 22, 4:30 PM</td>
                </tr>
                <tr>
                  <td>
                    <input
                      type="checkbox"
                      className="form-checkbox"
                      aria-label="Select SHP-88220"
                      checked={selectedShipments.includes("SHP-88220")}
                      onChange={() => toggleShipment("SHP-88220")}
                    />
                  </td>
                  <td className="font-semibold">SHP-88220</td>
                  <td className="u-color-text-tertiary">Cedarline Textiles</td>
                  <td>DHL Global Forwarding</td>
                  <td className="u-color-text-tertiary">Dallas → Austin</td>
                  <td>
                    <span className="badge-soft badge-success">در حال حمل</span>
                  </td>
                  <td>
                    <span className="badge-soft badge-warning !text-[10px]">P2</span>
                  </td>
                  <td>TRK-2209</td>
                  <td>M. Chen</td>
                  <td className="u-color-text-tertiary">Jul 23, 11:00 AM</td>
                </tr>
                <tr>
                  <td>
                    <input
                      type="checkbox"
                      className="form-checkbox"
                      aria-label="Select SHP-88231"
                      checked={selectedShipments.includes("SHP-88231")}
                      onChange={() => toggleShipment("SHP-88231")}
                    />
                  </td>
                  <td className="font-semibold">SHP-88231</td>
                  <td className="u-color-text-tertiary">Solstice Electronics</td>
                  <td>Maersk Line</td>
                  <td className="u-color-text-tertiary">Shanghai → LA</td>
                  <td>
                    <span className="badge-soft badge-info">Customs</span>
                  </td>
                  <td>
                    <span className="badge-soft badge-neutral !text-[10px]">P3</span>
                  </td>
                  <td>CNT-90112</td>
                  <td>—</td>
                  <td className="u-color-text-tertiary">Jul 25, 8:00 AM</td>
                </tr>
                <tr>
                  <td>
                    <input
                      type="checkbox"
                      className="form-checkbox"
                      aria-label="Select SHP-88244"
                      checked={selectedShipments.includes("SHP-88244")}
                      onChange={() => toggleShipment("SHP-88244")}
                    />
                  </td>
                  <td className="font-semibold">SHP-88244</td>
                  <td className="u-color-text-tertiary">Lumio Home Goods</td>
                  <td>FedEx Freight</td>
                  <td className="u-color-text-tertiary">Rotterdam → Hamburg</td>
                  <td>
                    <span className="badge-soft badge-success">تحویل‌شده</span>
                  </td>
                  <td>
                    <span className="badge-soft badge-neutral !text-[10px]">P3</span>
                  </td>
                  <td>VAN-1187</td>
                  <td>S. Novak</td>
                  <td className="u-color-text-tertiary">Jul 21, 2:15 PM</td>
                </tr>
                <tr>
                  <td>
                    <input
                      type="checkbox"
                      className="form-checkbox"
                      aria-label="Select SHP-88309"
                      checked={selectedShipments.includes("SHP-88309")}
                      onChange={() => toggleShipment("SHP-88309")}
                    />
                  </td>
                  <td className="font-semibold">SHP-88309</td>
                  <td className="u-color-text-tertiary">Nova Components Ltd</td>
                  <td>DHL Global Forwarding</td>
                  <td className="u-color-text-tertiary">Shanghai → LA</td>
                  <td>
                    <span className="badge-soft badge-danger">Exception</span>
                  </td>
                  <td>
                    <span className="badge-soft badge-danger !text-[10px]">P1</span>
                  </td>
                  <td>TRK-5502</td>
                  <td>D. Okoye</td>
                  <td className="u-color-text-tertiary">Jul 24, 6:45 PM</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </main>
      <LogisticsDashboardModal
        copilotOpen={copilotOpen}
        onCopilotClose={() => setCopilotOpen(false)}
        shipmentOpen={shipmentOpen}
        onShipmentClose={() => setShipmentOpen(false)}
      />
    </>
  );
};

export default LogisticsDashboard;
