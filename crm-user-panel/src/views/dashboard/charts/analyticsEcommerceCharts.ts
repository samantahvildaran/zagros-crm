import type { ApexOptions } from "apexcharts";
import type { ChartPalette } from "../../../utils/chartPalette";

// Chart data and options for the Business Intelligence dashboard, built from the current theme palette.

type ChartSeries = NonNullable<ApexOptions["series"]>;

// Operating expense mix ($M).
export const expenseMixSeries: ChartSeries = [2.1, 1.5, 0.9, 0.7];

export const expenseMixOptions = (c: ChartPalette): ApexOptions => ({
  chart: { type: "donut", fontFamily: "inherit" },
  labels: ["Salaries & Benefits", "Sales & Marketing", "Infrastructure", "G&A"],
  colors: [c.primary, c.info, c.accent, c.neutral],
  stroke: { width: 2, colors: [c.surface] },
  legend: {
    show: true,
    position: "bottom",
    horizontalAlign: "left",
    fontSize: "11.5px",
    markers: { offsetY: 1 },
    itemMargin: { horizontal: 8, vertical: 4 },
  },
  dataLabels: { enabled: false },
  tooltip: { y: { formatter: (value) => `$${value}M` } },
  plotOptions: {
    pie: {
      donut: {
        size: "72%",
        labels: {
          show: true,
          name: { show: true, fontSize: "11.5px", offsetY: -4 },
          value: { show: true, fontSize: "20px", fontWeight: "bold", offsetY: 2, formatter: (value) => `$${value}M` },
          total: {
            show: true,
            fontSize: "10.5px",
            label: "Total spend",
            color: c.subtleText,
            fontWeight: "normal",
            formatter: (w) =>
              `$${w.globals.seriesTotals.reduce((sum: number, value: number) => sum + value, 0).toFixed(1)}M`,
          },
        },
      },
    },
  },
});

// Revenue vs expenses, quarter over quarter ($M).
export const quarterlySeries: ChartSeries = [
  { name: "Revenue", data: [15.2, 16.1, 16.5, 18.6] },
  { name: "Expenses", data: [11.6, 11.9, 12.1, 12.4] },
];

export const quarterlyOptions = (c: ChartPalette): ApexOptions => ({
  chart: { type: "bar", toolbar: { show: false }, fontFamily: "inherit" },
  xaxis: { categories: ["Q4 2025", "Q1 2026", "Q2 2026", "Q3 2026"], labels: { style: { fontSize: "10.5px" } } },
  yaxis: { labels: { style: { fontSize: "10.5px" }, formatter: (value) => `$${value}M` } },
  colors: [c.primary500, c.neutral],
  plotOptions: { bar: { columnWidth: "55%", borderRadius: 4 } },
  dataLabels: { enabled: false },
  grid: { strokeDashArray: 4, borderColor: c.border },
  legend: { show: true, position: "top", horizontalAlign: "right", fontSize: "11.5px" },
  tooltip: { y: { formatter: (value) => `$${value}M` } },
});
