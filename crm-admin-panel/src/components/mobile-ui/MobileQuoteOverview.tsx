"use client";

import dynamic from "next/dynamic";
import type { ApexOptions } from "apexcharts";
const Chart = dynamic(() => import("react-apexcharts"), { ssr: false });
export type QuoteOverview = { totalRial: number; count: number; averageRial: number; thisMonth: number; weeks: Array<{ label: string; totalRial: number }> };
const count = (value: number) => value.toLocaleString("fa-IR");
const money = (value: number) => `${value.toLocaleString("fa-IR", { maximumFractionDigits: 0 })} ریال`;

export default function MobileQuoteOverview({ overview }: { overview: QuoteOverview }) {
  const total = overview.totalRial, thisMonth = overview.thisMonth;
  const weeklyBuckets = overview.weeks.map(week => ({ label: week.label, value: week.totalRial }));
  const weeklySeries = [{ name: "ارزش پیش‌فاکتورها", data: weeklyBuckets.map(bucket => bucket.value) }];
  const weeklyOptions: ApexOptions = {
    chart: {
      type: "area",
      height: 190,
      toolbar: { show: false },
      zoom: { enabled: false },
      sparkline: { enabled: false },
      fontFamily: "inherit",
      foreColor: "rgba(255,255,255,0.88)",
      animations: { speed: 450 },
    },
    colors: ["#ffffff"],
    stroke: {
      curve: "straight",
      width: 3,
      lineCap: "round",
    },
    fill: {
      type: "gradient",
      gradient: {
        shade: "dark",
        type: "vertical",
        shadeIntensity: 0,
        opacityFrom: 0.38,
        opacityTo: 0.02,
        stops: [0, 100],
        colorStops: [
          [
            { offset: 0, color: "rgba(255,255,255,0.72)", opacity: 0.44 },
            { offset: 100, color: "rgba(255,255,255,0)", opacity: 0.02 },
          ],
        ],
      },
    },
    markers: {
      size: 0,
      hover: { size: 4 },
    },
    dataLabels: { enabled: false },
    legend: { show: false },
    tooltip: {
      theme: "light",
      y: {
        formatter: value => value == null ? "—" : money(value),
      },
    },
    grid: {
      show: false,
      padding: { top: 4, right: 0, bottom: -8, left: 0 },
    },
    xaxis: {
      categories: weeklyBuckets.map(bucket => bucket.label),
      labels: {
        show: true,
        style: {
          colors: Array.from({ length: weeklyBuckets.length }, () => "rgba(255,255,255,0.78)"),
          fontSize: "10px",
          fontWeight: 500,
        },
        trim: false,
      },
      axisBorder: { show: false },
      axisTicks: { show: false },
      crosshairs: { show: false },
      tooltip: { enabled: false },
    },
    yaxis: { show: false },
  };

  return (
    <article
      className="mobile-user-quote-card relative flex min-w-0 flex-col overflow-hidden p-4 lg:p-5"
      style={{
        background: "linear-gradient(135deg, #0b5d51 0%, #0f7a67 48%, #1f9a79 100%)",
        color: "#ffffff",
      }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage: "linear-gradient(rgba(255,255,255,0.09) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.08) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />

      <div className="relative z-10 flex h-full flex-col">
        <header className="flex flex-wrap items-center justify-between gap-2"><h2 className="font-display text-[14px] font-bold text-white">ارزش کل پیش‌فاکتورها</h2><span className="rounded-md bg-[rgba(255,247,230,0.16)] px-2.5 py-1 text-[11px] font-semibold text-[#fff0c9] shadow-sm ring-1 ring-[rgba(255,255,255,0.08)]"><svg className="uq-icon ml-1" aria-hidden="true"
 
  xmlns="http://www.w3.org/2000/svg"
  width="1em"
  height="1em"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  strokeWidth="2"
  strokeLinecap="round"
  strokeLinejoin="round"
>
  <path d="M13.744 17.736a6 6 0 1 1-7.48-7.48" />
  <path d="M15 6h1v4" />
  <path d="m6.134 14.768.866-.5 2 3.464" />
  <circle cx="16" cy="8" r="6" />
</svg>ریال</span></header>
        <p className="mt-6 [overflow-wrap:anywhere] font-display text-[22px] font-extrabold leading-relaxed text-white">{money(total)}</p>
        <p className="mt-2 text-[11px] leading-6 text-[rgba(255,255,255,0.84)]">مجموع ارزش پیش‌فاکتورهای ثبت‌شده در سیستم</p>
        <dl className="mt-5 grid grid-cols-3 divide-x divide-x-reverse rounded-lg border border-[rgba(255,255,255,0.08)] bg-[rgba(255,255,255,0.10)] py-4 text-center backdrop-blur-sm">
          {[{ label: "ثبت‌شده", value: count(overview.count) }, { label: "میانگین ارزش", value: money(overview.averageRial) }, { label: "این ماه", value: count(thisMonth) }].map(item => <div key={item.label} className="min-w-0 px-2"><dt className="text-[10px] text-[rgba(255,255,255,0.72)]">{item.label}</dt><dd className="mt-2 [overflow-wrap:anywhere] text-[11px] font-bold text-white">{item.value}</dd></div>)}
        </dl>

        <div className="mt-5 min-h-[180px] rounded-xl border border-[rgba(255,255,255,0.10)] bg-[rgba(0,0,0,0.08)] px-2 pt-3">
          <Chart options={weeklyOptions} series={weeklySeries} type="area" height={180} />
        </div>


      </div>
    </article>
  );
}
