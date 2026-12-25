import type { ApexOptions } from "apexcharts";
import type { ChartPalette } from "../../../utils/chartPalette";

// Charts for the LMS Analytics dashboard. Series colours are CSS variables.

type ChartSeries = NonNullable<ApexOptions["series"]>;

const labelStyle = { fontSize: "10.5px" };

const foreColor = (c: ChartPalette) => (c.mode === "dark" ? c.text : "#373d3f");

// Instructor rating (scaled ×20) and learner satisfaction.
export const instructorSeries: ChartSeries = [
  { name: "Rating (x20)", data: [98, 96, 94, 90] },
  { name: "Satisfaction %", data: [96, 93, 91, 87] },
];

export const instructorOptions = (c: ChartPalette): ApexOptions => ({
  chart: { type: "bar", toolbar: { show: false }, fontFamily: "inherit", foreColor: foreColor(c) },
  xaxis: { categories: ["E. Vasquez", "M. Chen", "S. Mendes", "J. Okafor"], labels: { style: labelStyle } },
  yaxis: { labels: { style: labelStyle } },
  colors: ["var(--color-primary-600)", "var(--color-info-600)"],
  plotOptions: { bar: { borderRadius: 4, columnWidth: "55%" } },
  dataLabels: { enabled: false },
  grid: { strokeDashArray: 4, borderColor: "var(--border-subtle)" },
  legend: { position: "top", horizontalAlign: "right", fontSize: "10.5px" },
  tooltip: { theme: "light" },
});

// Assessment outcomes (%).
export const assessmentSeries: ChartSeries = [82, 12, 6];

export const assessmentOptions = (c: ChartPalette): ApexOptions => ({
  chart: { type: "donut", fontFamily: "inherit", foreColor: foreColor(c) },
  labels: ["Passed", "Retaken", "Failed"],
  colors: ["var(--color-success-600)", "var(--color-warning-600)", "var(--color-danger-600)"],
  dataLabels: { enabled: true, style: { fontSize: "10.5px" } },
  legend: { position: "bottom", fontSize: "11px" },
  stroke: { width: 2 },
  tooltip: { theme: "light" },
});

// Revenue by stream ($K) with marketplace ARR.
export const revenueSeries: ChartSeries = [
  { name: "Subscription", type: "column", data: [620, 680, 710, 760, 810, 860] },
  { name: "Corporate", type: "column", data: [410, 440, 460, 500, 540, 580] },
  { name: "Certification", type: "column", data: [180, 190, 200, 214, 230, 244] },
  { name: "Marketplace ARR", type: "line", data: [1100, 1220, 1300, 1420, 1540, 1680] },
];

export const revenueOptions = (c: ChartPalette): ApexOptions => ({
  chart: { type: "line", toolbar: { show: false }, fontFamily: "inherit", foreColor: foreColor(c) },
  xaxis: { categories: ["Feb", "Mar", "Apr", "May", "Jun", "Jul"], labels: { style: labelStyle } },
  yaxis: { labels: { style: labelStyle, formatter: (value) => `$${value}K` } },
  colors: ["var(--color-primary-600)", "var(--color-info-600)", "var(--color-accent-600)", "var(--color-warning-600)"],
  plotOptions: { bar: { columnWidth: "55%", borderRadius: 4 } },
  stroke: { curve: "smooth", width: [0, 0, 0, 3] },
  dataLabels: { enabled: false },
  grid: { strokeDashArray: 4, borderColor: "var(--border-subtle)" },
  legend: { position: "top", horizontalAlign: "right", fontSize: "10.5px" },
  tooltip: { theme: "light", shared: true },
});
