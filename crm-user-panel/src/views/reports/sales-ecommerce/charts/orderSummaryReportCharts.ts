import type { ApexOptions } from "apexcharts";
import { baseGrid, type ChartPalette } from "../../../../utils/chartPalette";

type ChartSeries = NonNullable<ApexOptions["series"]>;

// Calendar-style order heatmap: one row per weekday, one cell per week.
// Generated once per load, like the template's random fill.
const HEATMAP_DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const HEATMAP_WEEKS = ["W1", "W2", "W3", "W4", "W5", "W6"];

export const orderHeatmapSeries: ChartSeries = HEATMAP_DAYS.map((day) => ({
  name: day,
  data: HEATMAP_WEEKS.map((week) => ({ x: week, y: Math.round(20 + Math.random() * 90) })),
}));

export const orderHeatmapOptions = (c: ChartPalette): ApexOptions => ({
  chart: {
    type: "heatmap",
    height: 260,
    toolbar: { show: false },
    fontFamily: "Inter, sans-serif",
    foreColor: c.subtleText,
  },
  dataLabels: { enabled: false },
  legend: { show: false },
  plotOptions: {
    heatmap: {
      radius: 3,
      colorScale: {
        ranges: [
          { from: 0, to: 30, name: "Low", color: c.border },
          { from: 31, to: 60, name: "Medium", color: c.info },
          { from: 61, to: 85, name: "High", color: c.primary },
          { from: 86, to: 200, name: "Peak", color: c.accent },
        ],
      },
    },
  },
  grid: { borderColor: c.border, padding: { left: 8, right: 8 } },
  tooltip: { y: { formatter: (v) => v + " orders" } },
});

// On-time delivery half gauge.
export const deliveryPerformanceSeries: ChartSeries = [92];

export const deliveryPerformanceOptions = (c: ChartPalette): ApexOptions => ({
  chart: { type: "radialBar", height: 190 },
  colors: [c.success],
  plotOptions: {
    radialBar: {
      startAngle: -90,
      endAngle: 90,
      hollow: { size: "62%" },
      track: { background: c.border },
      dataLabels: {
        name: {
          show: true,
          offsetY: -2,
          color: c.subtleText,
          fontSize: "11px",
          formatter: () => "On-Time",
        },
        value: {
          show: true,
          offsetY: -34,
          color: c.text,
          fontSize: "26px",
          fontWeight: 800,
          formatter: (v) => v + "%",
        },
      },
    },
  },
  stroke: { lineCap: "round" },
});

// Open orders by age.
export const orderAgingSeries: ChartSeries = [{ name: "Orders", data: [186, 94, 42, 11] }];

export const orderAgingOptions = (c: ChartPalette): ApexOptions => ({
  chart: {
    type: "bar",
    height: 220,
    toolbar: { show: false },
    fontFamily: "Inter, sans-serif",
    foreColor: c.subtleText,
  },
  xaxis: {
    categories: ["0-1 day", "2-3 days", "4-7 days", "7+ days"],
    axisBorder: { show: false },
    axisTicks: { show: false },
    labels: { style: { fontSize: "11px" } },
  },
  yaxis: { labels: { style: { fontSize: "11px" } } },
  grid: baseGrid(c),
  plotOptions: { bar: { columnWidth: "48%", borderRadius: 4, distributed: true } },
  colors: [c.success, c.info, c.warning, c.danger],
  legend: { show: false },
  dataLabels: { enabled: false },
  tooltip: { y: { formatter: (v) => v + " orders" } },
});

// Orders per hour of day; the busiest hour is highlighted.
const PEAK_HOURS_DATA = [
  4, 3, 2, 2, 3, 6, 12, 22, 34, 41, 47, 52, 58, 55, 49, 44, 40, 46, 61, 68, 57, 38, 21, 10,
];
const PEAK_INDEX = PEAK_HOURS_DATA.indexOf(Math.max(...PEAK_HOURS_DATA));

export const peakOrderHoursSeries: ChartSeries = [{ name: "Orders", data: PEAK_HOURS_DATA }];

export const peakOrderHoursOptions = (c: ChartPalette): ApexOptions => ({
  chart: {
    type: "bar",
    height: 240,
    toolbar: { show: false },
    fontFamily: "Inter, sans-serif",
    foreColor: c.subtleText,
  },
  xaxis: {
    categories: PEAK_HOURS_DATA.map((_, hour) => (hour % 3 === 0 ? hour + "h" : "")),
    axisBorder: { show: false },
    axisTicks: { show: false },
    labels: { style: { fontSize: "10px" } },
  },
  yaxis: { labels: { style: { fontSize: "11px" } } },
  grid: baseGrid(c),
  plotOptions: { bar: { columnWidth: "60%", borderRadius: 3 } },
  colors: [
    ({ dataPointIndex }: { dataPointIndex: number }) =>
      dataPointIndex === PEAK_INDEX ? c.accent : c.primary,
  ],
  dataLabels: { enabled: false },
  legend: { show: false },
  tooltip: { y: { formatter: (v) => v + " orders" } },
});

// Cancellation reasons.
export const cancellationDonutSeries: ChartSeries = [38, 26, 18, 12, 6];

export const cancellationDonutOptions = (c: ChartPalette): ApexOptions => ({
  chart: { type: "donut", height: 190, fontFamily: "Inter, sans-serif" },
  labels: ["Customer Changed Mind", "Payment Failed", "Out of Stock", "Delivery Delay", "Other"],
  colors: [c.danger, c.warning, c.info, c.neutral, c.accent],
  dataLabels: { enabled: false },
  legend: { show: false },
  stroke: { colors: [c.surface], width: 2 },
  plotOptions: {
    pie: {
      donut: {
        size: "72%",
        labels: {
          show: true,
          total: {
            show: true,
            label: "Cancelled",
            fontSize: "11px",
            color: c.subtleText,
            formatter: () => "3.4%",
          },
        },
      },
    },
  },
});
