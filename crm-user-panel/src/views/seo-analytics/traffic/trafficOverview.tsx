import { useState } from "react";
import Chart from "react-apexcharts";
import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import ExportModal from "../../../components/import-export/ExportModal";
import { useChartPalette } from "../../../hooks/useChartPalette";
import { all_routes } from "../../../routes/all_routes";
import {
  kpiSparkOptions,
  kpiSparks,
  liveOptions,
  liveSeries,
  refSparks,
  rowSparkOptions,
  rowSparks,
  trafficAreaOptions,
  trafficAreaSeries,
} from "./charts/trafficOverviewCharts";
import { LandingPagesModal } from "./trafficModal";
import {
  LANDING_PAGES,
  OVERVIEW_REFERRERS,
  TIME_RANGES,
  TOP_ACTIVE_PAGES,
  TRAFFIC_KPIS,
} from "./trafficData";

const GLASS_BTN =
  "btn !text-[12.5px] font-semibold u-background-rgba-255-255-255-0-08_color-fff_border-1px-solid";

const TrafficOverview = () => {
  const [range, setRange] = useState("30D");
  const [landingOpen, setLandingOpen] = useState(false);
  const [exportOpen, setExportOpen] = useState(false);
  const palette = useChartPalette();

  const sparks = kpiSparks(palette);
  const landingSparks = rowSparks(palette);
  const referrerSparks = refSparks(palette);

  return (
    <>
      <Breadcrumb title="Traffic Overview" />
      <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
        <article className="rounded-2xl relative overflow-hidden animate-rise-in u-background-radial-gradient-120-160-at-0-0-1e1b4b-0f172a-55_b">
          <div className="absolute inset-0 pointer-events-none opacity-30 u-background-image-radial-gradient-circle-at-1px-1px-rgba-255" />
          <div className="absolute -right-16 -top-24 rounded-full pointer-events-none u-width-320px_height-320px_background-color-mix-in-oklab-color" />
          <div className="absolute -left-10 -bottom-24 rounded-full pointer-events-none u-width-260px_height-260px_background-color-mix-in-oklab-color" />
          <div className="relative flex flex-wrap items-center justify-between gap-4 p-5 lg:p-6">
            <div className="min-w-[240px]">
              <span className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[10.5px] font-bold tracking-wide bg-[rgba(255,255,255,0.08)] text-[rgba(255,255,255,0.85)]">
                <span className="relative flex size-1.5">
                  <span className="absolute inline-flex h-full w-full rounded-full opacity-75 animate-ping u-background-color-success-500" />
                  <span className="relative inline-flex rounded-full size-1.5 u-background-color-success-500" />
                </span>
                LIVE &middot; dreamsadmin.com
              </span>
              <h1 className="font-display font-extrabold text-[22px] lg:text-[25px] mt-3 leading-tight u-color-fff">
                Traffic Overview
              </h1>
              <p className="text-[12.5px] mt-1.5 u-color-rgba-255-255-255-0-6">
                A full picture of how visitors find, use and convert on your
                site &mdash; last 30 days vs. prior period.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <div className="hidden sm:flex items-center gap-1 rounded-lg p-1 bg-[rgba(255,255,255,0.06)] border-[1px] border-solid border-[rgba(255,255,255,0.1)]">
                {TIME_RANGES.map((option) => (
                  <button
                    key={option}
                    type="button"
                    className={
                      option === range
                        ? "px-2.5 py-1.5 rounded-md text-[11.5px] font-semibold bg-[rgba(255,255,255,0.14)] text-[#fff]"
                        : "px-2.5 py-1.5 rounded-md text-[11.5px] font-semibold u-color-rgba-255-255-255-0-55"
                    }
                    onClick={() => setRange(option)}
                  >
                    {option}
                  </button>
                ))}
              </div>
              <Link to={all_routes.trafficSources} className={GLASS_BTN}>
                <i className="icon-share-2 text-[13px]" />
                Sources
              </Link>
              <button
                type="button"
                className={GLASS_BTN}
                onClick={() => setLandingOpen(true)}
              >
                <i className="icon-file-text text-[13px]" />
                Landing Pages
              </button>
              <button
                type="button"
                className="btn !text-[13px] font-semibold u-background-linear-gradient-135deg-color-accent-500-color-pri"
                onClick={() => setExportOpen(true)}
              >
                <i className="icon-download text-[13px]" />
                خروجی
              </button>
            </div>
          </div>
        </article>

        <div className="grid grid-cols-2 xl:grid-cols-4 gap-3.5">
          {TRAFFIC_KPIS.map((kpi, index) => (
            <div
              key={kpi.label}
              className="surface-card p-4 relative overflow-hidden is-interactive"
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wide text-tertiary">
                    {kpi.label}
                  </p>
                  <p className="text-[22px] font-display font-extrabold mt-1">
                    {kpi.value}
                  </p>
                  <p
                    className={`text-[11px] mt-1 inline-flex items-center gap-1 font-semibold ${kpi.deltaClass}`}
                  >
                    <i className="icon-trending-up text-[11px]" />
                    {kpi.delta}
                  </p>
                </div>
                <span
                  className={`grid place-items-center rounded-lg shrink-0 w-[34px] h-[34px] ${kpi.chip}`}
                >
                  <i className={`${kpi.icon} text-[15px]`} />
                </span>
              </div>
              <div className="mt-2 u-height-36px">
                <Chart
                  options={kpiSparkOptions(sparks[index].color)}
                  series={[{ data: sparks[index].data }]}
                  type="line"
                  height={36}
                />
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-3.5">
          <div className="xl:col-span-8">
            <div className="surface-card p-5">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <div>
                  <h2 className="font-display font-bold text-[14.5px]">
                    Sessions Over Time
                  </h2>
                  <p className="text-[11.5px] mt-0.5 text-tertiary">
                    Jun 21 &ndash; Jul 21, 2026
                  </p>
                </div>
                <div className="flex items-center gap-3 text-[11.5px]">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="size-2 rounded-full u-background-color-primary-500" />
                    Sessions
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="size-2 rounded-full u-background-color-accent-500" />
                    کاربران
                  </span>
                </div>
              </div>
              <Chart
                options={trafficAreaOptions(palette)}
                series={trafficAreaSeries}
                type="area"
                height={268}
              />
            </div>
          </div>

          <div className="xl:col-span-4">
            <div className="surface-card p-5 h-full flex flex-col">
              <div className="flex items-center justify-between mb-1">
                <h2 className="font-display font-bold text-[14.5px]">
                  Live Visitors
                </h2>
                <span className="badge-soft badge-success !text-[10px]">
                  <span className="relative flex size-1.5">
                    <span className="absolute inline-flex h-full w-full rounded-full opacity-75 animate-ping u-background-color-success-500" />
                    <span className="relative inline-flex rounded-full size-1.5 u-background-color-success-500" />
                  </span>
                  Realtime
                </span>
              </div>
              <p className="font-display font-extrabold text-[32px] leading-none mt-2">
                247
              </p>
              <p className="text-[11.5px] mt-1 text-tertiary">
                active on site right now
              </p>
              <div className="mt-3 h-[54px]">
                <Chart
                  options={liveOptions(palette)}
                  series={liveSeries}
                  type="area"
                  height={54}
                />
              </div>
              <div className="h-px my-4 u-background-border-subtle" />
              <p className="text-[11px] font-semibold uppercase tracking-wide mb-2.5 text-tertiary">
                Top Active Pages
              </p>
              <div className="space-y-2.5 text-[12.5px]">
                {TOP_ACTIVE_PAGES.map((entry) => (
                  <div
                    key={entry.page}
                    className="flex items-center justify-between"
                  >
                    <span className="font-medium truncate">{entry.page}</span>
                    <span className="font-semibold text-tertiary">
                      {entry.visitors}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="surface-card p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="font-display font-bold text-[14.5px]">
                Top Landing Pages
              </h2>
              <p className="text-[11.5px] mt-0.5 text-tertiary">
                Highest-traffic entry points this period
              </p>
            </div>
            <button
              type="button"
              className="btn btn-outline !text-[12px]"
              onClick={() => setLandingOpen(true)}
            >
              مشاهده همه
              <i className="icon-arrow-right text-[12px]" />
            </button>
          </div>
          <div className="overflow-x-auto scroll-thin">
            <table className="data-table w-full min-w-[640px]">
              <thead>
                <tr>
                  <th scope="col">Page</th>
                  <th scope="col">Sessions</th>
                  <th scope="col">نرخ پرش</th>
                  <th scope="col">Avg. Time</th>
                  <th scope="col">روند</th>
                </tr>
              </thead>
              <tbody>
                {LANDING_PAGES.map((row, index) => (
                  <tr key={row.page}>
                    <td className="font-semibold">{row.page}</td>
                    <td>{row.sessions}</td>
                    <td>{row.bounceRate}</td>
                    <td>{row.avgTime}</td>
                    <td>
                      <div className="u-height-26px_width-90px">
                        <Chart
                          options={rowSparkOptions(landingSparks[index].color)}
                          series={[{ data: landingSparks[index].data }]}
                          type="line"
                          height={26}
                          width={90}
                        />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="surface-card !p-0 overflow-hidden">
          <div className="flex items-center justify-between p-5 pb-3">
            <div>
              <h2 className="font-display font-bold text-[14.5px]">
                Top Referrers
              </h2>
              <p className="text-[11.5px] mt-0.5 text-tertiary">
                External sites sending the most traffic
              </p>
            </div>
            <Link
              to={all_routes.trafficSources}
              className="btn btn-outline !text-[12px]"
            >
              All Sources
              <i className="icon-arrow-right text-[12px]" />
            </Link>
          </div>
          <div className="overflow-x-auto scroll-thin">
            <table className="data-table w-full min-w-[600px]">
              <thead>
                <tr>
                  <th scope="col">منبع</th>
                  <th scope="col">Sessions</th>
                  <th scope="col">نرخ پرش</th>
                  <th scope="col">Conversions</th>
                  <th scope="col">روند</th>
                </tr>
              </thead>
              <tbody>
                {OVERVIEW_REFERRERS.map((row, index) => (
                  <tr key={row.source}>
                    <td className="font-semibold">{row.source}</td>
                    <td>{row.sessions}</td>
                    <td>{row.bounceRate}</td>
                    <td className="u-color-color-success-600 font-semibold">
                      {row.conversions}
                    </td>
                    <td>
                      <div className="u-height-26px_width-90px">
                        <Chart
                          options={rowSparkOptions(referrerSparks[index].color)}
                          series={[{ data: referrerSparks[index].data }]}
                          type="line"
                          height={26}
                          width={90}
                        />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>

      <LandingPagesModal
        open={landingOpen}
        onClose={() => setLandingOpen(false)}
      />
      <ExportModal
        open={exportOpen}
        onClose={() => setExportOpen(false)}
        entity="Traffic"
      />
    </>
  );
};

export default TrafficOverview;
