import type { ApexOptions } from "apexcharts";
import type { ChartPalette } from "../../../utils/chartPalette";

type ChartSeries = NonNullable<ApexOptions["series"]>;

export const vatGermanyTrendSeries: ChartSeries = [{ name: "Zahllast", data: [8601, 8894, 9045, 9240] }];

export const vatGermanyTrendOptions = (c: ChartPalette): ApexOptions => ({
  chart: { type: "bar", height: 240, toolbar: { show: false }, fontFamily: "inherit" },
  xaxis: {
    categories: ["Q3 2025", "Q4 2025", "Q1 2026", "Q2 2026"],
    labels: { style: { fontSize: "11px" } },
    axisBorder: { show: false },
    axisTicks: { show: false },
  },
  yaxis: { labels: { style: { fontSize: "11px" }, formatter: (value) => `€${Math.round(value / 1000)}K` } },
  colors: [c.primary],
  plotOptions: { bar: { borderRadius: 5, columnWidth: "45%" } },
  dataLabels: { enabled: false },
  grid: { borderColor: c.border, strokeDashArray: 3 },
  tooltip: { y: { formatter: (value) => `€${value.toLocaleString()}` } },
});
