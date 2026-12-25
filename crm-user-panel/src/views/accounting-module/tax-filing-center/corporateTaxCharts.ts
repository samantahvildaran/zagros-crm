import type { ApexOptions } from "apexcharts";
import type { ChartPalette } from "../../../utils/chartPalette";

type ChartSeries = NonNullable<ApexOptions["series"]>;

const axisLabelStyle = { colors: "#98A29B", fontSize: "10.5px" };

export const taxProvisionSeries: ChartSeries = [
  { name: "Current Tax", data: [312, 340, 366, 398] },
  { name: "Deferred Tax", data: [96, 88, 104, 138] },
];

export const taxProvisionOptions = (c: ChartPalette): ApexOptions => ({
  chart: { type: "bar", stacked: true, toolbar: { show: false } },
  xaxis: {
    categories: ["Q1 2026", "Q2 2026", "Q3 2026 (est.)", "Q4 2026 (est.)"],
    labels: { style: axisLabelStyle },
    axisBorder: { show: false },
    axisTicks: { show: false },
  },
  yaxis: { labels: { style: axisLabelStyle, formatter: (value) => `$${value}K` } },
  grid: { borderColor: c.border, strokeDashArray: 4 },
  plotOptions: { bar: { columnWidth: "45%", borderRadius: 3 } },
  colors: [c.primary, c.accent],
  legend: { show: false },
  dataLabels: { enabled: false },
  tooltip: { theme: "dark", y: { formatter: (value) => `$${value}K` } },
});

export const taxJurisdictionSeries: ChartSeries = [842, 399, 226, 185, 121, 69];

export const taxJurisdictionOptions = (c: ChartPalette): ApexOptions => ({
  chart: { type: "donut", height: 240 },
  labels: ["United States", "United Kingdom", "Canada", "Singapore", "Germany", "Australia"],
  colors: [c.primary, c.info, c.accent, c.warning, c.success, c.danger],
  legend: { position: "bottom", fontSize: "11px", markers: { size: 6 } },
  dataLabels: { enabled: false },
  plotOptions: {
    pie: {
      donut: {
        size: "68%",
        labels: { show: true, total: { show: true, label: "Total", fontSize: "11px", formatter: () => "$1.84M" } },
      },
    },
  },
  tooltip: { theme: "dark", y: { formatter: (value) => `$${value}K` } },
});
