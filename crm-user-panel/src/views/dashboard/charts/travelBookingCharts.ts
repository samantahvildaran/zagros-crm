import type { ApexOptions } from "apexcharts";
import type { ChartPalette } from "../../../utils/chartPalette";

// Charts for the Travel Booking dashboard.

type ChartSeries = NonNullable<ApexOptions["series"]>;

const foreColor = (c: ChartPalette) => (c.mode === "dark" ? c.text : "#373d3f");

// KPI card sparklines.
export const kpiSparklines = [
  { data: [12, 18, 14, 22, 19, 26, 24], color: "#0ea5e9" },
  { data: [8, 12, 10, 16, 13, 18, 17], color: "#38bdf8" },
  { data: [10, 9, 14, 12, 18, 20, 22], color: "#fb923c" },
  { data: [4, 6, 5, 9, 12, 14, 16], color: "#f59e0b" },
  { data: [9, 8, 7, 8, 6, 7, 6], color: "#34d399" },
  { data: [3, 4, 4, 5, 6, 6, 7], color: "#38bdf8" },
];

export const kpiSparklineOptions = (color: string): ApexOptions => ({
  chart: { type: "area", sparkline: { enabled: true } },
  stroke: { width: 1.5, curve: "smooth" },
  fill: { opacity: 0.25 },
  colors: [color],
  tooltip: { enabled: false },
});

// AI signal gauges (attach rates %, supplier score).
export const signalGauges = {
  insurance: { value: 61, color: "#0ea5e9", suffix: "%" },
  bundle: { value: 48, color: "#38bdf8", suffix: "%" },
  transfer: { value: 34, color: "#fb923c", suffix: "%" },
  supplier: { value: 92, color: "#34d399", suffix: "" },
};

export const signalGaugeOptions = (c: ChartPalette, gauge: { color: string; suffix: string }): ApexOptions => ({
  chart: { type: "radialBar", sparkline: { enabled: true }, foreColor: foreColor(c) },
  plotOptions: {
    radialBar: {
      hollow: { size: "55%" },
      dataLabels: {
        name: { show: false },
        value: { offsetY: 6, fontSize: "13px", fontWeight: 700, formatter: (value) => `${value}${gauge.suffix}` },
      },
    },
  },
  colors: [gauge.color],
});

// Confirmed vs pending bookings over the last 14 days.
export const bookingTrendSeries: ChartSeries = [
  {
    name: "Confirmed",
    data: [2980, 3120, 3040, 3310, 3480, 3260, 3690, 3540, 3610, 3720, 3480, 3800, 3690, 3900],
  },
  { name: "Pending", data: [180, 210, 195, 220, 240, 205, 214, 230, 218, 226, 240, 210, 214, 205] },
];

export const bookingTrendOptions = (c: ChartPalette): ApexOptions => ({
  chart: { type: "area", toolbar: { show: false }, foreColor: foreColor(c) },
  xaxis: {
    categories: [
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
      "Jul 22",
      "Jul 23",
      "Jul 24",
    ],
    labels: { style: { fontSize: "10px" } },
  },
  yaxis: { labels: { style: { fontSize: "10px" } } },
  stroke: { width: 2, curve: "smooth" },
  fill: { type: "gradient", gradient: { opacityFrom: 0.35, opacityTo: 0.02 } },
  colors: ["#0ea5e9", "#fb923c"],
  dataLabels: { enabled: false },
  legend: { fontSize: "11px" },
  grid: { strokeDashArray: 4 },
});

// Customer journey stage health (%).
export const journeyStageSeries: ChartSeries = [{ name: "Journey Stage Health", data: [92, 84, 76, 68, 88, 94] }];

export const journeyStageOptions = (c: ChartPalette): ApexOptions => ({
  chart: { type: "bar", toolbar: { show: false }, foreColor: foreColor(c) },
  plotOptions: { bar: { horizontal: true, borderRadius: 4, barHeight: "55%", distributed: true } },
  xaxis: {
    categories: ["Awareness", "Search", "Consideration", "Booking", "Loyalty", "Advocacy"],
    labels: { style: { fontSize: "10px" } },
  },
  colors: ["#0ea5e9", "#38bdf8", "#fb923c", "#f59e0b", "#34d399", "#a78bfa"],
  dataLabels: { enabled: true, style: { fontSize: "10px" } },
  legend: { show: false },
});
