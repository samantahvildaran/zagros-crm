import type { ApexOptions } from "apexcharts";
import { baseGrid, type ChartPalette } from "../../../../utils/chartPalette";

type ChartSeries = NonNullable<ApexOptions["series"]>;

// Recovery trend sparkline.
export const recoveryTrendSeries: ChartSeries = [
  { name: "Recovery Rate", data: [22.4, 23.1, 24.8, 25.6, 26.2, 27.4, 26.9, 27.8, 28.6] },
];

export const recoveryTrendOptions = (c: ChartPalette): ApexOptions => ({
  chart: { type: "area", height: 70, sparkline: { enabled: true } },
  stroke: { curve: "smooth", width: 2 },
  colors: [c.success],
  fill: { type: "gradient", gradient: { opacityFrom: 0.3, opacityTo: 0 } },
  tooltip: { theme: "dark", y: { formatter: (v) => v + "%" } },
});

// Lost revenue area with a dashed potential-recovery line.
export const lostRevenueSeries: ChartSeries = [
  {
    name: "Lost Revenue",
    type: "area",
    data: [24800, 26100, 25400, 28900, 31200, 29800, 33500, 35100, 34200, 37800, 38900],
  },
  {
    name: "Potential Recovery",
    type: "line",
    data: [7100, 7500, 7300, 8300, 8900, 8500, 9600, 10000, 9800, 10800, 11100],
  },
];

export const lostRevenueOptions = (c: ChartPalette): ApexOptions => ({
  chart: {
    type: "area",
    height: 220,
    toolbar: { show: false },
    fontFamily: "Inter, sans-serif",
    foreColor: c.subtleText,
  },
  xaxis: {
    categories: ["Jul 1", "Jul 3", "Jul 5", "Jul 7", "Jul 9", "Jul 11", "Jul 13", "Jul 15", "Jul 17", "Jul 19", "Jul 20"],
    axisBorder: { show: false },
    axisTicks: { show: false },
    labels: { style: { fontSize: "10.5px" } },
  },
  yaxis: {
    labels: { formatter: (v) => "$" + Math.round(v / 1000) + "K", style: { fontSize: "10.5px" } },
  },
  grid: baseGrid(c),
  stroke: { curve: "smooth", width: [2.5, 2], dashArray: [0, 5] },
  fill: {
    type: ["gradient", "solid"],
    gradient: { shadeIntensity: 1, opacityFrom: 0.35, opacityTo: 0, stops: [0, 95, 100] },
  },
  colors: [c.danger, c.success],
  markers: { size: 0 },
  dataLabels: { enabled: false },
  legend: { show: true, fontSize: "11.5px", labels: { colors: c.text }, markers: { size: 6 } },
  tooltip: { shared: true, intersect: false, y: { formatter: (v) => "$" + v.toLocaleString() } },
});

// Abandonment by device.
export const deviceDonutSeries: ChartSeries = [61, 29, 10];

export const deviceDonutOptions = (c: ChartPalette): ApexOptions => ({
  chart: { type: "donut", height: 200, fontFamily: "Inter, sans-serif" },
  labels: ["Mobile", "Desktop", "Tablet"],
  colors: [c.danger, c.primary, c.warning],
  dataLabels: { enabled: true, style: { fontSize: "10.5px" } },
  legend: { show: true, position: "bottom", fontSize: "11.5px", labels: { colors: c.text } },
  stroke: { colors: [c.surface], width: 2 },
  plotOptions: {
    pie: {
      donut: {
        size: "68%",
        labels: {
          show: true,
          total: {
            show: true,
            label: "Abandoned",
            fontSize: "11px",
            color: c.subtleText,
            formatter: () => "18.4K",
          },
        },
      },
    },
  },
});

// Abandonment rate by browser.
export const browserBarSeries: ChartSeries = [
  { name: "Abandonment Rate", data: [58.2, 71.4, 66.8, 62.1] },
];

export const browserBarOptions = (c: ChartPalette): ApexOptions => ({
  chart: {
    type: "bar",
    height: 220,
    toolbar: { show: false },
    fontFamily: "Inter, sans-serif",
    foreColor: c.subtleText,
  },
  xaxis: {
    categories: ["Chrome", "Safari", "Firefox", "Edge"],
    labels: { formatter: (v) => v + "%", style: { fontSize: "10.5px" } },
    axisBorder: { show: false },
    axisTicks: { show: false },
  },
  yaxis: { labels: { style: { fontSize: "11px" } } },
  grid: { ...baseGrid(c), yaxis: { lines: { show: false } } },
  plotOptions: { bar: { horizontal: true, borderRadius: 4, barHeight: "55%", distributed: true } },
  colors: [c.primary, c.danger, c.accent, c.info],
  dataLabels: {
    enabled: true,
    formatter: (v) => v + "%",
    style: { fontSize: "10.5px", colors: [c.text] },
    offsetX: 20,
  },
  legend: { show: false },
  tooltip: { y: { formatter: (v) => v + "%" } },
});
