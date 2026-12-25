import type { ApexOptions } from "apexcharts";
import type { ChartPalette } from "../../../utils/chartPalette";

// Charts for the Accounting dashboard. Grid lines and the gauge track use CSS variables and axis labels a
// fixed grey.

type ChartSeries = NonNullable<ApexOptions["series"]>;

const axisLabelStyle = { colors: "#98A29B", fontSize: "10.5px" };

const foreColor = (c: ChartPalette) => (c.mode === "dark" ? c.text : "#373d3f");

export const accountingSparklines = (c: ChartPalette) => ({
  gl: { color: c.primary, data: [140, 144, 146, 149, 151, 153, 156] },
  journal: { color: c.info, data: [4400, 4520, 4600, 4680, 4740, 4790, 4812] },
  health: { color: c.primary, data: [91, 93, 92, 95, 94, 96, 97] },
  balanceSheet: { color: c.primary, data: [1644, 1668, 1690, 1702, 1718, 1730] },
  incomeStatement: { color: c.success, data: [240, 244, 251, 253, 258, 261] },
  cashFlow: { color: c.warning, data: [423, 418, 409, 415, 407, 412] },
});

// Accounting health score.
export const healthGaugeSeries: ChartSeries = [97];

export const healthGaugeOptions = (c: ChartPalette): ApexOptions => ({
  chart: { type: "radialBar", fontFamily: "inherit", foreColor: foreColor(c) },
  colors: [c.success],
  plotOptions: {
    radialBar: {
      hollow: { size: "68%" },
      track: { background: "var(--surface-sunken)" },
      dataLabels: {
        name: { show: false },
        value: { fontSize: "24px", fontWeight: 800, offsetY: 8, formatter: (value) => `${value}%` },
      },
    },
  },
});

// General ledger activity: daily debits vs credits over the last 14 days ($K).
export const glOverviewSeries: ChartSeries = [
  { name: "Debits", data: [182, 164, 198, 176, 210, 158, 96, 190, 172, 204, 188, 166, 212, 180] },
  { name: "Credits", data: [174, 170, 190, 182, 202, 150, 88, 196, 168, 198, 192, 172, 206, 176] },
];

export const glOverviewOptions = (c: ChartPalette): ApexOptions => ({
  chart: { type: "bar", stacked: true, toolbar: { show: false }, foreColor: foreColor(c) },
  xaxis: {
    categories: [
      "Jul 8",
      "Jul 9",
      "Jul 10",
      "Jul 11",
      "Jul 12",
      "Jul 13",
      "Jul 14",
      "Jul 15",
      "Jul 16",
      "Jul 17",
      "Jul 18",
      "Jul 19",
      "Jul 20",
      "Jul 21",
    ],
    labels: { style: axisLabelStyle },
    axisBorder: { show: false },
    axisTicks: { show: false },
  },
  yaxis: { labels: { style: axisLabelStyle, formatter: (value) => `$${value}K` } },
  grid: { borderColor: "var(--border-subtle)", strokeDashArray: 4 },
  plotOptions: { bar: { columnWidth: "55%", borderRadius: 3 } },
  colors: [c.primary, c.accent],
  legend: { position: "top", horizontalAlign: "right", fontSize: "11px" },
  dataLabels: { enabled: false },
  tooltip: { theme: "dark", y: { formatter: (value) => `$${value}K` } },
});

// General ledger balance by account class.
export const glDonutSeries: ChartSeries = [853320, 257950, 612800, 842960, 231480];

export const glDonutOptions = (c: ChartPalette): ApexOptions => ({
  chart: { type: "donut", foreColor: foreColor(c) },
  labels: ["Assets", "Liabilities", "Equity", "Revenue", "Expenses"],
  colors: [c.primary, c.danger, c.accent, c.success, c.info],
  // ApexCharts' default white segment gap, matched to the card in dark mode.
  stroke: { colors: [c.mode === "dark" ? c.surface : "#fff"] },
  legend: { position: "bottom", fontSize: "11px" },
  dataLabels: { enabled: false },
  plotOptions: {
    pie: {
      donut: {
        size: "68%",
        labels: { show: true, total: { show: true, label: "Total", fontSize: "11px", formatter: () => "$2.80M" } },
      },
    },
  },
  tooltip: { theme: "dark", y: { formatter: (value) => `$${Number(value).toLocaleString()}` } },
});
