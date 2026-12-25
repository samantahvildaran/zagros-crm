import type { ApexOptions } from "apexcharts";
import type { ChartPalette } from "../../../utils/chartPalette";

// Charts for the SEO Analytics dashboard.

type ChartSeries = NonNullable<ApexOptions["series"]>;

const foreColor = (c: ChartPalette) => (c.mode === "dark" ? c.text : "#373d3f");

// Spotlight keyword position (dashed = forecast).
export const spotlightSeries: ChartSeries = [{ data: [14, 12, 13, 9, 8, 6, 5, 3] }];

export const spotlightOptions: ApexOptions = {
  chart: { type: "line", sparkline: { enabled: true } },
  stroke: { width: 2.5, curve: "smooth", dashArray: [0, 0, 0, 0, 0, 4, 4, 4] },
  colors: ["#4ADE80"],
  tooltip: { enabled: false },
};

// Best–worst SERP position per weekday.
export const weeklyRankRangeSeries: ChartSeries = [
  {
    data: [
      { x: "Mon", y: [3, 9] },
      { x: "Tue", y: [5, 11] },
      { x: "Wed", y: [2, 16] },
      { x: "Thu", y: [4, 10] },
      { x: "Fri", y: [6, 8] },
      { x: "Sat", y: [9, 18] },
      { x: "Sun", y: [7, 14] },
    ],
  },
];

export const weeklyRankRangeOptions = (c: ChartPalette): ApexOptions => ({
  chart: { type: "rangeBar", toolbar: { show: false }, foreColor: foreColor(c) },
  plotOptions: { bar: { horizontal: true, barHeight: "18%", rangeBarGroupRows: true, borderRadius: 4 } },
  // `reversed` isn't in ApexCharts' x-axis typings; kept.
  xaxis: {
    reversed: true,
    title: { text: "SERP Position (lower is better)", style: { fontSize: "10px", color: "var(--text-tertiary)" } },
    labels: { style: { fontSize: "10px" } },
  } as ApexOptions["xaxis"],
  yaxis: { labels: { style: { fontSize: "11px" } } },
  colors: ["#3B82F6"],
  grid: { strokeDashArray: 4, borderColor: "var(--border-subtle)" },
  dataLabels: { enabled: false },
  tooltip: { y: { formatter: (value) => `Position ${value}` } },
});

// Organic sessions: actual and projected.
export const forecastSeries: ChartSeries = [
  { name: "Actual", data: [156000, 172000, 186400, null, null, null, null] },
  { name: "Projected", data: [null, null, 186400, 204000, 221000, 236000, 248000] },
];

export const forecastOptions = (c: ChartPalette): ApexOptions => ({
  chart: {
    type: "area",
    toolbar: { show: false },
    sparkline: { enabled: false },
    animations: { enabled: true },
    foreColor: foreColor(c),
  },
  stroke: { width: [2.5, 2.5], curve: "smooth", dashArray: [0, 5] },
  fill: { type: "gradient", gradient: { shadeIntensity: 1, opacityFrom: 0.35, opacityTo: 0.02, stops: [0, 90] } },
  colors: ["#187F65", "#8B5CF6"],
  xaxis: {
    categories: ["May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov"],
    labels: { style: { fontSize: "9.5px" } },
    axisBorder: { show: false },
    axisTicks: { show: false },
  },
  yaxis: { show: false },
  grid: { show: false, padding: { left: 4, right: 4, top: 0, bottom: 0 } },
  legend: { show: false },
  dataLabels: { enabled: false },
  markers: { size: 0, hover: { size: 4 } },
  tooltip: { y: { formatter: (value) => (value ? `${(value / 1000).toFixed(0)}K sessions` : "") } },
  annotations: {
    xaxis: [
      {
        x: "Jul",
        borderColor: "var(--border-default)",
        strokeDashArray: 3,
        label: {
          text: "Today",
          style: { fontSize: "9px", background: "var(--surface-sunken)", color: "var(--text-tertiary)" },
        },
      },
    ],
  },
});

// SERP feature placements per month.
export const serpTrendSeries: ChartSeries = [{ name: "Placements", data: [612, 648, 671, 705, 733, 757] }];

export const serpTrendOptions = (c: ChartPalette): ApexOptions => ({
  chart: { type: "area", toolbar: { show: false }, foreColor: foreColor(c) },
  xaxis: {
    categories: ["Feb", "Mar", "Apr", "May", "Jun", "Jul"],
    labels: { style: { fontSize: "9.5px" } },
    axisBorder: { show: false },
    axisTicks: { show: false },
  },
  yaxis: { show: false },
  stroke: { width: 2, curve: "smooth" },
  fill: { type: "gradient", gradient: { opacityFrom: 0.35, opacityTo: 0.02 } },
  colors: ["var(--color-success-500)"],
  dataLabels: { enabled: false },
  grid: { show: false, padding: { left: 0, right: 0, top: 0, bottom: 0 } },
  tooltip: { y: { formatter: (value) => `${value} placements` } },
});
