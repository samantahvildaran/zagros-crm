import type { ApexOptions } from "apexcharts";

// Charts for the Crypto Analytics dashboard. Colours are CSS variables so they follow the theme without
// re-rendering.

type ChartSeries = NonNullable<ApexOptions["series"]>;

const tertiaryLabel = { fontSize: "9px", colors: "var(--text-tertiary)" };

// Global crypto market cap over the last 12 days ($T).
export const globalTrendSeries: ChartSeries = [
  { name: "Market Cap ($T)", data: [2.18, 2.21, 2.19, 2.26, 2.24, 2.31, 2.29, 2.35, 2.33, 2.38, 2.36, 2.41] },
];

export const globalTrendOptions: ApexOptions = {
  chart: { type: "area", toolbar: { show: false }, sparkline: { enabled: false } },
  xaxis: {
    categories: ["12d", "11d", "10d", "9d", "8d", "7d", "6d", "5d", "4d", "3d", "2d", "Now"],
    labels: { style: tertiaryLabel },
    axisBorder: { show: false },
    axisTicks: { show: false },
  },
  yaxis: { labels: { style: tertiaryLabel } },
  grid: { borderColor: "var(--border-subtle)", strokeDashArray: 3 },
  stroke: { curve: "smooth", width: 2 },
  colors: ["var(--color-primary-500)"],
  fill: { type: "gradient", gradient: { shadeIntensity: 1, opacityFrom: 0.35, opacityTo: 0, stops: [0, 100] } },
  tooltip: { y: { formatter: (value) => `$${value}T` } },
};

// Portfolio value trend ($K).
export const portfolioTrendSeries: ChartSeries = [
  { data: [212, 228, 219, 235, 224, 244, 236, 258, 246, 268, 259, 285] },
];

export const portfolioTrendOptions: ApexOptions = {
  chart: { type: "area", sparkline: { enabled: true } },
  stroke: { curve: "smooth", width: 2 },
  colors: ["#1E9E6B"],
  fill: { type: "gradient", gradient: { shadeIntensity: 1, opacityFrom: 0.45, opacityTo: 0, stops: [0, 100] } },
  tooltip: { enabled: true, y: { formatter: (value) => `$${value}K` } },
};

// DeFi total value locked ($B).
export const defiTvlSeries: ChartSeries = [{ data: [82, 84, 83, 88, 90, 89, 93, 95, 94, 96.4] }];

export const defiTvlOptions: ApexOptions = {
  chart: { type: "area", sparkline: { enabled: true } },
  stroke: { curve: "smooth", width: 2 },
  colors: ["var(--color-primary-500)"],
  fill: { type: "gradient", gradient: { shadeIntensity: 1, opacityFrom: 0.4, opacityTo: 0, stops: [0, 100] } },
  tooltip: { y: { formatter: (value) => `$${value}B` } },
};
