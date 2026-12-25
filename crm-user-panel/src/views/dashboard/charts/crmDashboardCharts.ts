import type { ApexOptions } from "apexcharts";
import type { ChartPalette } from "../../../utils/chartPalette";

type ChartSeries = NonNullable<ApexOptions["series"]>;

const PURPLE = "#6d28d9";

const foreColor = (c: ChartPalette) => (c.mode === "dark" ? c.text : "#373d3f");

// Stat strip mini charts.
export const statSparklines = (c: ChartPalette) => ({
  pipeline: { data: [30, 33, 31, 35, 38, 40, 42], color: c.warning, type: "bar" as const },
  deals: { data: [260, 271, 268, 284, 296, 305, 312], color: c.primary, type: "line" as const },
  winRate: { data: [50, 52, 53, 55, 57, 58, 59], color: c.success, type: "line" as const },
});

export const statSparklineOptions = (color: string, type: "bar" | "line"): ApexOptions => ({
  chart: { type, sparkline: { enabled: true } },
  stroke: { curve: "smooth", width: 2 },
  colors: [color],
  plotOptions: { bar: { columnWidth: "55%", borderRadius: 2 } },
  fill: type === "line" ? { type: "gradient", gradient: { opacityFrom: 0.3, opacityTo: 0.02 } } : {},
  tooltip: { enabled: false },
});

// Revenue forecast timeline: actual vs forecast MRR ($K).
export const revenueTrendSeries: ChartSeries = [
  { name: "Actual MRR", data: [142, 151, 158, 163, 171, 178, 184] },
  { name: "Forecast", data: [140, 146, 152, 158, 164, 170, 176] },
];

export const revenueTrendOptions = (c: ChartPalette): ApexOptions => ({
  chart: { type: "line", toolbar: { show: false }, foreColor: foreColor(c) },
  stroke: { curve: "smooth", width: [3, 2.5], dashArray: [0, 5] },
  colors: [PURPLE, c.gray300],
  fill: { type: ["gradient", "solid"], gradient: { opacityFrom: 0.35, opacityTo: 0.02 }, opacity: [1, 1] },
  grid: { borderColor: c.gray300 },
  xaxis: { categories: ["Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug"] },
  legend: { fontSize: "11px", markers: { size: 6 } },
  tooltip: { y: { formatter: (value) => `$${value}K` } },
});

// Deal sources (leads).
export const dealSourcesSeries: ChartSeries = [246, 168, 122, 74, 38];

export const dealSourcesOptions = (c: ChartPalette): ApexOptions => ({
  chart: { type: "donut", toolbar: { show: false }, foreColor: foreColor(c) },
  labels: ["Organic Search", "Referral", "Paid Ads", "Email Campaign", "Events"],
  colors: [PURPLE, c.primary, c.info, c.warning, c.gray300],
  dataLabels: { enabled: false },
  legend: { position: "bottom", fontSize: "10.5px", markers: { size: 7 } },
  plotOptions: {
    pie: {
      donut: {
        size: "68%",
        labels: { show: true, total: { show: true, label: "Leads", fontSize: "11px", formatter: () => "648" } },
      },
    },
  },
  stroke: { width: 2 },
  tooltip: { y: { formatter: (value) => `${value} leads` } },
});

// Revenue by region ($K).
export const regionRevenueSeries: ChartSeries = [{ name: "Revenue", data: [842, 614, 398, 226, 118] }];

export const regionRevenueOptions = (c: ChartPalette): ApexOptions => ({
  chart: { type: "bar", toolbar: { show: false }, foreColor: foreColor(c) },
  plotOptions: { bar: { horizontal: true, borderRadius: 4, barHeight: "50%", distributed: true } },
  dataLabels: {
    enabled: true,
    offsetX: 20,
    style: { fontSize: "11px", fontWeight: 700, colors: [c.primaryText || "#1E293B"] },
    formatter: (value) => `$${value}K`,
  },
  colors: [c.primary, PURPLE, c.info, c.warning, c.gray300],
  legend: { show: false },
  grid: { borderColor: c.gray300, xaxis: { lines: { show: true } }, yaxis: { lines: { show: false } } },
  xaxis: { categories: ["North America", "Europe", "APAC", "LATAM", "MEA"], max: 1000 },
  tooltip: { y: { formatter: (value) => `$${value}K revenue` } },
});
