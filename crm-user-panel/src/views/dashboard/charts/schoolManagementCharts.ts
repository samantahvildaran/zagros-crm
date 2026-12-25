import type { ApexOptions } from "apexcharts";
import type { ChartPalette } from "../../../utils/chartPalette";

// Charts for the School Management dashboard.

type ChartSeries = NonNullable<ApexOptions["series"]>;

const axisLabelStyle = { colors: "#98A29B", fontSize: "11px" };

const foreColor = (c: ChartPalette) => (c.mode === "dark" ? c.text : "#373d3f");

// Enrolled students per month.
export const enrollmentTrendSeries: ChartSeries = [
  { name: "Enrolled Students", data: [1146, 1168, 1189, 1205, 1224, 1241, 1259, 1271, 1284] },
];

export const enrollmentTrendOptions: ApexOptions = {
  chart: { type: "bar", toolbar: { show: false } },
  plotOptions: { bar: { borderRadius: 5, columnWidth: "55%" } },
  xaxis: {
    categories: ["Nov", "Dec", "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul"],
    labels: { style: axisLabelStyle },
    axisBorder: { show: false },
    axisTicks: { show: false },
  },
  yaxis: { labels: { style: axisLabelStyle } },
  grid: { borderColor: "var(--border-subtle)", strokeDashArray: 4 },
  colors: ["#2A5CDB"],
  fill: {
    type: "gradient",
    gradient: {
      shade: "light",
      type: "vertical",
      shadeIntensity: 0.3,
      opacityFrom: 1,
      opacityTo: 0.6,
      stops: [0, 100],
    },
  },
  dataLabels: { enabled: false },
  tooltip: { theme: "dark" },
};

// Students by school level.
export const studentDistributionSeries: ChartSeries = [486, 372, 271, 155];

export const studentDistributionOptions = (c: ChartPalette): ApexOptions => ({
  chart: { type: "donut", foreColor: foreColor(c) },
  labels: ["Primary (1-5)", "Middle (6-8)", "Secondary (9-10)", "Senior (11-12)"],
  colors: ["#2A5CDB", "#6D5CE0", "#10B77F", "#F59E0B"],
  legend: { show: false },
  dataLabels: { enabled: false },
  stroke: { width: 2, colors: ["var(--surface-raised)"] },
  plotOptions: {
    pie: {
      donut: {
        size: "72%",
        labels: { show: true, total: { show: true, label: "Total", fontSize: "11px", formatter: () => "1,284" } },
      },
    },
  },
  tooltip: { theme: "dark" },
});

// Library checkouts per week.
export const libraryReadingSeries: ChartSeries = [
  { name: "Checkouts", data: [210, 245, 232, 268, 290, 305, 288, 312] },
];

export const libraryReadingOptions: ApexOptions = {
  chart: { type: "line", sparkline: { enabled: true } },
  stroke: { curve: "smooth", width: 2 },
  colors: ["#6D5CE0"],
  tooltip: { theme: "dark" },
};

// Fee collection this term ($K).
export const financeBreakdownSeries: ChartSeries = [924.6, 218.4, 48.6];

export const financeBreakdownOptions = (c: ChartPalette): ApexOptions => ({
  chart: { type: "donut", foreColor: foreColor(c) },
  labels: ["Collected", "Pending", "Overdue"],
  colors: ["#10B77F", "#F59E0B", "#E23D53"],
  legend: { show: false },
  dataLabels: { enabled: false },
  stroke: { width: 2, colors: ["var(--surface-raised)"] },
  plotOptions: {
    pie: {
      donut: {
        size: "72%",
        labels: { show: true, total: { show: true, label: "Budget Used", fontSize: "10px", formatter: () => "64%" } },
      },
    },
  },
  tooltip: { theme: "dark", y: { formatter: (value) => `$${value}K` } },
});

// Monthly revenue ($K).
export const revenueTrendSeries: ChartSeries = [{ name: "Revenue ($K)", data: [98, 112, 105, 128, 134, 121, 142] }];

export const revenueTrendOptions: ApexOptions = {
  chart: { type: "bar", toolbar: { show: false } },
  plotOptions: { bar: { borderRadius: 4, columnWidth: "55%" } },
  xaxis: {
    categories: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul"],
    labels: { style: axisLabelStyle },
    axisBorder: { show: false },
    axisTicks: { show: false },
  },
  yaxis: { labels: { style: axisLabelStyle } },
  colors: ["#2A5CDB"],
  grid: { borderColor: "var(--border-subtle)", strokeDashArray: 4 },
  dataLabels: { enabled: false },
  tooltip: { theme: "dark", y: { formatter: (value) => `$${value}K` } },
};
