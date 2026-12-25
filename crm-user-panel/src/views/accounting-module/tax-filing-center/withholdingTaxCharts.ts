import type { ApexOptions } from "apexcharts";
import type { ChartPalette } from "../../../utils/chartPalette";

type ChartSeries = NonNullable<ApexOptions["series"]>;

const axisLabelStyle = { colors: "#98A29B", fontSize: "10.5px" };

export const whtTrendSeries: ChartSeries = [
  { name: "Withheld", data: [32.4, 36.8, 41.86, 39.2] },
  { name: "Remitted", data: [32.4, 36.8, 22.1, 0] },
];

export const whtTrendOptions = (c: ChartPalette): ApexOptions => ({
  chart: { type: "bar", stacked: false, toolbar: { show: false } },
  xaxis: {
    categories: ["Q3 2025", "Q4 2025", "Q1 2026", "Q2 2026 (est.)"],
    labels: { style: axisLabelStyle },
    axisBorder: { show: false },
    axisTicks: { show: false },
  },
  yaxis: { labels: { style: axisLabelStyle, formatter: (value) => `S$${value}K` } },
  grid: { borderColor: c.border, strokeDashArray: 4 },
  plotOptions: { bar: { columnWidth: "55%", borderRadius: 3 } },
  colors: [c.accent, c.primary],
  legend: { show: false },
  dataLabels: { enabled: false },
  tooltip: { theme: "dark", y: { formatter: (value) => `S$${value}K` } },
});

export const whtCategorySeries: ChartSeries = [10880, 6494, 8910, 4395];

export const whtCategoryOptions = (c: ChartPalette): ApexOptions => ({
  chart: { type: "donut", height: 240 },
  labels: ["Technical Services", "Royalties", "Director's Fees", "Interest"],
  colors: [c.primary, c.accent, c.info, c.warning],
  legend: { position: "bottom", fontSize: "11px", markers: { size: 6 } },
  dataLabels: { enabled: false },
  plotOptions: {
    pie: {
      donut: {
        size: "68%",
        labels: { show: true, total: { show: true, label: "Total", fontSize: "11px", formatter: () => "S$30.7K" } },
      },
    },
  },
  tooltip: { theme: "dark", y: { formatter: (value) => `S$${value}` } },
});
