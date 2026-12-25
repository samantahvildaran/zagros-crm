import type { ApexOptions } from "apexcharts";
import { baseGrid, chartFontFamily, type ChartPalette } from "../../../utils/chartPalette";

type ChartSeries = NonNullable<ApexOptions["series"]>;

// Chart data and options for the Ecommerce dashboard, built from the current theme palette.

export const kpiSparklines = {
  revenue: [42, 46, 44, 51, 55, 53, 60, 64, 61, 68, 72, 76],
  orders: [28, 34, 31, 38, 42, 39, 45],
  averageOrderValue: [110, 114, 112, 119, 122, 120, 126, 128],
};

export const productSparklines: { data: number[]; trend: "up" | "down" }[] = [
  { data: [12, 18, 15, 22, 20, 26, 28], trend: "up" },
  { data: [20, 22, 19, 24, 23, 26, 27], trend: "up" },
  { data: [18, 16, 17, 14, 15, 12, 11], trend: "down" },
  { data: [10, 12, 11, 14, 15, 16, 17], trend: "up" },
  { data: [9, 8, 9, 7, 6, 6, 5], trend: "down" },
];

const legend = (c: ChartPalette): ApexOptions["legend"] => ({
  position: "bottom",
  fontSize: "11.5px",
  labels: { colors: c.text },
  markers: { size: 6 },
});

const quadrantLabel = (x: number, y: number, text: string, c: ChartPalette) => ({
  x,
  y,
  marker: { size: 0 },
  label: { text, borderWidth: 0, style: { fontSize: "9.5px", color: c.subtleText, background: "transparent" } },
});

// Section 6: marketing budget vs ROI quadrant.
export const marketingBubbleSeries: ChartSeries = [
  { name: "Google Ads", data: [[48.2, 345]] },
  { name: "Facebook Ads", data: [[36.5, 290]] },
  { name: "Email Campaign", data: [[4.8, 1335]] },
  { name: "Affiliate", data: [[21, 278]] },
];

export const marketingBubbleOptions = (c: ChartPalette): ApexOptions => ({
  chart: { type: "scatter", toolbar: { show: false }, fontFamily: chartFontFamily, foreColor: c.subtleText, zoom: { enabled: false } },
  markers: { size: 8, strokeWidth: 0 },
  xaxis: {
    type: "numeric",
    min: 0,
    max: 55,
    title: { text: "Budget ($K)", style: { fontSize: "10.5px", color: c.subtleText } },
    labels: { style: { colors: c.subtleText } },
    axisBorder: { show: false },
    axisTicks: { show: false },
  },
  yaxis: {
    min: 0,
    max: 1450,
    title: { text: "ROI (%)", style: { fontSize: "10.5px", color: c.subtleText } },
    labels: { style: { colors: c.subtleText } },
  },
  grid: baseGrid(c),
  colors: [c.info, c.primary, c.warning, c.accent],
  dataLabels: { enabled: false },
  legend: legend(c),
  tooltip: { shared: false, y: { formatter: (value) => `${value}% ROI` } },
  annotations: {
    xaxis: [{ x: 28, borderColor: c.subtleText, strokeDashArray: 4, opacity: 0.35 }],
    yaxis: [{ y: 320, borderColor: c.subtleText, strokeDashArray: 4, opacity: 0.35 }],
    points: [
      quadrantLabel(10, 1400, "High ROI · Low Spend", c),
      quadrantLabel(45, 1400, "High ROI · High Spend", c),
      quadrantLabel(10, 60, "Low ROI · Low Spend", c),
      quadrantLabel(45, 60, "Low ROI · High Spend", c),
    ],
  },
});

// Section 9: average hours spent in each order stage.
const TIMELINE_BASE = new Date("2026-07-01").getTime();
const DAY_MS = 86400000;
const hoursElapsed = (value: number) => Math.round((value - TIMELINE_BASE) / 3600000);

export const orderTimelineSeries: ChartSeries = [
  {
    data: [
      { x: "Pending", y: [TIMELINE_BASE, TIMELINE_BASE + 0.4 * DAY_MS] },
      { x: "Processing", y: [TIMELINE_BASE + 0.4 * DAY_MS, TIMELINE_BASE + 1.1 * DAY_MS] },
      { x: "Shipped", y: [TIMELINE_BASE + 1.1 * DAY_MS, TIMELINE_BASE + 3.6 * DAY_MS] },
      { x: "Delivered", y: [TIMELINE_BASE + 3.6 * DAY_MS, TIMELINE_BASE + 4.2 * DAY_MS] },
    ],
  },
];

export const orderTimelineOptions = (c: ChartPalette): ApexOptions => ({
  chart: { type: "rangeBar", toolbar: { show: false }, fontFamily: chartFontFamily, foreColor: c.subtleText },
  plotOptions: { bar: { horizontal: true, borderRadius: 4, barHeight: "45%", distributed: true } },
  colors: [c.neutral, c.info, c.accent, c.success],
  xaxis: {
    type: "datetime",
    min: TIMELINE_BASE,
    labels: { formatter: (value) => `${hoursElapsed(Number(value))}h`, style: { colors: c.subtleText } },
    axisBorder: { show: false },
    axisTicks: { show: false },
  },
  yaxis: { labels: { style: { fontSize: "11.5px" } } },
  grid: { ...baseGrid(c), yaxis: { lines: { show: false } } },
  dataLabels: { enabled: false },
  legend: { show: false },
  tooltip: { x: { formatter: (value) => `${hoursElapsed(Number(value))}h elapsed` } },
});

// Section 10: monthly refund value with trend line.
export const refundTrendSeries: ChartSeries = [
  { name: "Refunds", type: "bar", data: [18.2, 21.4, 19.8, 24.1, 22.6, 26.3, 23.9, 21.1] },
  { name: "Trend", type: "line", data: [18.2, 21.4, 19.8, 24.1, 22.6, 26.3, 23.9, 21.1] },
];

export const refundTrendOptions = (c: ChartPalette): ApexOptions => ({
  chart: { type: "line", toolbar: { show: false }, fontFamily: chartFontFamily, foreColor: c.subtleText },
  xaxis: {
    categories: ["Dec", "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul"],
    axisBorder: { show: false },
    axisTicks: { show: false },
  },
  yaxis: { labels: { formatter: (value) => `$${value.toFixed(0)}K` } },
  grid: baseGrid(c),
  plotOptions: { bar: { columnWidth: "55%", borderRadius: 4 } },
  stroke: { width: [0, 3], curve: "smooth" },
  colors: [`${c.danger}55`, c.danger],
  markers: { size: 4, strokeWidth: 2, strokeColors: "#fff" },
  dataLabels: { enabled: false },
  legend: { show: false },
  tooltip: { shared: true, y: { formatter: (value) => `$${value}K` } },
});
