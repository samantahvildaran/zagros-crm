import type { ApexOptions } from "apexcharts";
import type { ChartPalette } from "../../../../utils/chartPalette";

type ChartSeries = NonNullable<ApexOptions["series"]>;

const sparkOptions = (color: string, height: number, width?: number): ApexOptions => ({
  chart: { type: "line", height, width, sparkline: { enabled: true } },
  stroke: { width: 2, curve: "smooth" },
  colors: [color],
  tooltip: { enabled: false },
});

// KPI sparklines above the sessions chart.
export const kpiSparks = (c: ChartPalette) => [
  { id: "sessions", data: [92, 98, 90, 105, 112, 108, 128], color: c.primary500 },
  { id: "users", data: [70, 74, 71, 80, 84, 82, 92], color: c.info },
  { id: "bounce", data: [39, 40, 41, 40, 42, 41, 43], color: c.danger },
  { id: "duration", data: [2.9, 3.0, 3.1, 3.0, 3.2, 3.3, 3.4], color: c.warning },
];

export const kpiSparkOptions = (color: string) => sparkOptions(color, 36);

// Landing-page row sparklines.
export const rowSparks = (c: ChartPalette) => [
  { data: [14, 16, 15, 18, 20, 19, 22], color: c.success },
  { data: [10, 9, 11, 13, 12, 14, 13], color: c.success },
  { data: [8, 8, 9, 7, 8, 9, 10], color: c.danger },
  { data: [6, 7, 6, 8, 9, 8, 10], color: c.success },
  { data: [5, 6, 5, 6, 7, 6, 7], color: c.success },
];

// Referrer row sparklines.
export const refSparks = (c: ChartPalette) => [
  { data: [40, 44, 42, 46, 45, 48, 48], color: c.success },
  { data: [10, 12, 11, 13, 12, 13, 12], color: c.success },
  { data: [6, 7, 8, 7, 8, 8, 8], color: c.success },
  { data: [5, 5, 6, 6, 5, 6, 6], color: c.success },
  { data: [2, 3, 3, 3, 4, 3, 3], color: c.success },
];

export const rowSparkOptions = (color: string) => sparkOptions(color, 26, 90);

export const liveSeries: ChartSeries = [{ data: [180, 210, 195, 230, 260, 240, 247] }];

export const liveOptions = (c: ChartPalette): ApexOptions => ({
  chart: { type: "area", height: 54, sparkline: { enabled: true } },
  stroke: { width: 2, curve: "smooth" },
  fill: {
    type: "gradient",
    gradient: { shadeIntensity: 1, opacityFrom: 0.4, opacityTo: 0.05 },
  },
  colors: [c.success],
  tooltip: { enabled: false },
});

export const trafficAreaSeries: ChartSeries = [
  {
    name: "Sessions",
    data: [3120, 3380, 3210, 3540, 3890, 4120, 3980, 4260, 4510, 4380, 4720, 5040],
  },
  {
    name: "Users",
    data: [2240, 2410, 2320, 2510, 2760, 2900, 2810, 3020, 3180, 3090, 3340, 3560],
  },
];

export const trafficAreaOptions = (c: ChartPalette): ApexOptions => ({
  chart: {
    type: "area",
    height: 268,
    toolbar: { show: false },
    fontFamily: "inherit",
    foreColor: c.mode === "dark" ? c.text : "#373d3f",
  },
  xaxis: {
    categories: [
      "Jun 21",
      "Jun 24",
      "Jun 27",
      "Jun 30",
      "Jul 3",
      "Jul 6",
      "Jul 9",
      "Jul 12",
      "Jul 15",
      "Jul 18",
      "Jul 21",
      "Jul 24",
    ],
    labels: { style: { fontSize: "10.5px" } },
    axisBorder: { show: false },
    axisTicks: { show: false },
  },
  yaxis: { labels: { style: { fontSize: "10.5px" } } },
  grid: { borderColor: c.border, strokeDashArray: 3 },
  stroke: { width: 2.5, curve: "smooth" },
  fill: {
    type: "gradient",
    gradient: { shadeIntensity: 1, opacityFrom: 0.35, opacityTo: 0.03 },
  },
  colors: [c.primary500, c.warning],
  legend: { show: false },
  dataLabels: { enabled: false },
  tooltip: { theme: c.mode },
});
