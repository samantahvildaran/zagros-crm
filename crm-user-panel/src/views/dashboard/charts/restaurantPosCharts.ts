import type { ApexOptions } from "apexcharts";
import type { ChartPalette } from "../../../utils/chartPalette";

// Charts for the Restaurant POS dashboard.

type ChartSeries = NonNullable<ApexOptions["series"]>;

const foreColor = (c: ChartPalette) => (c.mode === "dark" ? c.text : "#373d3f");

// Service performance score on the dark hero panel (value shown in the page markup).
export const performanceGaugeSeries: ChartSeries = [94];

export const performanceGaugeOptions: ApexOptions = {
  chart: { type: "radialBar", sparkline: { enabled: true } },
  plotOptions: {
    radialBar: {
      startAngle: -130,
      endAngle: 130,
      hollow: { size: "72%" },
      track: { background: "rgba(255,255,255,0.08)", strokeWidth: "100%" },
      dataLabels: { name: { show: false }, value: { show: false } },
    },
  },
  colors: ["#7FE0C4"],
  fill: {
    type: "gradient",
    gradient: {
      shade: "dark",
      type: "horizontal",
      shadeIntensity: 0.4,
      gradientToColors: ["#4C8CF5"],
      inverseColors: false,
      opacityFrom: 1,
      opacityTo: 1,
      stops: [0, 100],
    },
  },
  stroke: { lineCap: "round" },
};

// Revenue through the day ($).
export const heroSparklineSeries: ChartSeries = [
  { name: "Revenue", data: [820, 940, 880, 1120, 1340, 1210, 1480, 1620, 1590, 1780, 1940, 2010] },
];

export const heroSparklineOptions: ApexOptions = {
  chart: { type: "area", sparkline: { enabled: true } },
  stroke: { curve: "smooth", width: 2 },
  fill: { type: "gradient", gradient: { opacityFrom: 0.45, opacityTo: 0.02 } },
  colors: ["#7FE0C4"],
  tooltip: { enabled: true, theme: "dark", y: { formatter: (value) => `$${value}` } },
};

// Revenue this week vs last week ($).
export const weeklyRevenueSeries: ChartSeries = [
  { name: "This week", data: [6200, 5800, 6900, 7100, 7600, 8412, 8100] },
  { name: "Last week", data: [5900, 5600, 6400, 6800, 7000, 7360, 7480] },
];

export const weeklyRevenueOptions = (c: ChartPalette): ApexOptions => ({
  chart: { type: "line", toolbar: { show: false }, foreColor: foreColor(c) },
  xaxis: { categories: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"] },
  stroke: { curve: "smooth", width: [3, 2], dashArray: [0, 4] },
  colors: ["#24997C", "#9AA3AC"],
  dataLabels: { enabled: false },
  legend: { show: true, position: "top", horizontalAlign: "right" },
  tooltip: { y: { formatter: (value) => `$${value.toLocaleString()}` } },
});

// Today's sales by category ($).
export const categorySplitSeries: ChartSeries = [5890, 1680, 842];

export const categorySplitOptions = (c: ChartPalette): ApexOptions => ({
  chart: { type: "donut", foreColor: foreColor(c) },
  labels: ["Food", "Beverage", "Dessert"],
  colors: ["#24997C", "#4C8CF5", "#F5A524"],
  legend: { show: true, position: "bottom" },
  dataLabels: { enabled: true, formatter: (value) => `${Number(value).toFixed(0)}%` },
  plotOptions: {
    pie: { donut: { labels: { show: true, total: { show: true, label: "Total", formatter: () => "$8,412" } } } },
  },
});

// Units sold today by dish.
export const topDishesSeries: ChartSeries = [{ name: "Units sold", data: [86, 74, 68, 61, 54] }];

export const topDishesOptions = (c: ChartPalette): ApexOptions => ({
  chart: { type: "bar", toolbar: { show: false }, foreColor: foreColor(c) },
  plotOptions: { bar: { horizontal: true, borderRadius: 3, barHeight: "55%" } },
  xaxis: { categories: ["Margherita", "Cheeseburger", "Ribeye 12oz", "Pad Thai", "Caesar Salad"] },
  colors: ["#24997C"],
  dataLabels: { enabled: true, style: { fontSize: "10px" } },
});
