import type { ApexOptions } from "apexcharts";
import { baseGrid, type ChartPalette } from "../../../../utils/chartPalette";

type ChartSeries = NonNullable<ApexOptions["series"]>;

// Customer lifetime value, all customers vs the VIP segment.
export const clvHeroSeries: ChartSeries = [
  { name: "Avg. CLV", data: [412, 438, 455, 470, 462, 489, 512, 534, 548, 561, 579, 604] },
  {
    name: "VIP Segment CLV",
    data: [980, 1020, 1065, 1110, 1096, 1148, 1205, 1260, 1298, 1332, 1380, 1442],
  },
];

export const clvHeroOptions = (c: ChartPalette): ApexOptions => ({
  chart: {
    type: "area",
    height: 300,
    toolbar: { show: false },
    fontFamily: "Inter, sans-serif",
    foreColor: c.subtleText,
  },
  xaxis: {
    categories: ["Aug", "Sep", "Oct", "Nov", "Dec", "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul"],
    axisBorder: { show: false },
    axisTicks: { show: false },
    labels: { style: { fontSize: "11px" } },
  },
  yaxis: { labels: { style: { fontSize: "11px" }, formatter: (v) => "$" + v } },
  grid: baseGrid(c),
  stroke: { curve: "smooth", width: 2.5 },
  fill: {
    type: "gradient",
    gradient: { shadeIntensity: 1, opacityFrom: 0.35, opacityTo: 0, stops: [0, 90, 100] },
  },
  colors: [c.primary, c.accent],
  markers: { size: 0 },
  dataLabels: { enabled: false },
  legend: {
    show: true,
    fontSize: "11.5px",
    position: "top",
    horizontalAlign: "right",
    markers: { size: 5 },
  },
  tooltip: { shared: true, intersect: false, y: { formatter: (v) => "$" + v.toLocaleString() } },
});

// Customers by segment.
export const segmentationDonutSeries: ChartSeries = [312, 486, 158, 94, 61];

export const segmentationDonutOptions = (c: ChartPalette): ApexOptions => ({
  chart: { type: "donut", height: 220, fontFamily: "Inter, sans-serif" },
  labels: ["New", "Returning", "VIP", "At-Risk", "Churned"],
  colors: [c.info, c.primary, c.accent, c.warning, c.danger],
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
            label: "Customers",
            fontSize: "11px",
            color: c.subtleText,
            formatter: () => "1,111",
          },
        },
      },
    },
  },
});

// Purchase frequency histogram.
export const purchaseFrequencySeries: ChartSeries = [
  { name: "Customers", data: [386, 298, 224, 132, 71] },
];

export const purchaseFrequencyOptions = (c: ChartPalette): ApexOptions => ({
  chart: {
    type: "bar",
    height: 260,
    toolbar: { show: false },
    fontFamily: "Inter, sans-serif",
    foreColor: c.subtleText,
  },
  xaxis: {
    categories: ["1 order", "2-3 orders", "4-6 orders", "7-10 orders", "10+ orders"],
    axisBorder: { show: false },
    axisTicks: { show: false },
    labels: { style: { fontSize: "11px" } },
  },
  yaxis: { labels: { style: { fontSize: "11px" } } },
  grid: baseGrid(c),
  plotOptions: { bar: { borderRadius: 6, columnWidth: "52%", distributed: true } },
  colors: [c.primary, c.info, c.accent, c.warning, c.success],
  dataLabels: { enabled: false },
  legend: { show: false },
  tooltip: { y: { formatter: (v) => v + " customers" } },
});

// Preferred categories.
export const preferredCategoriesSeries: ChartSeries = [
  { name: "Customers", data: [428, 356, 301, 244, 189, 122] },
];

export const preferredCategoriesOptions = (c: ChartPalette): ApexOptions => ({
  chart: {
    type: "bar",
    height: 260,
    toolbar: { show: false },
    fontFamily: "Inter, sans-serif",
    foreColor: c.subtleText,
  },
  xaxis: {
    categories: ["Electronics", "Fashion", "Home & Living", "Beauty", "Sports", "Groceries"],
    axisBorder: { show: false },
    axisTicks: { show: false },
    labels: { style: { fontSize: "11px" } },
  },
  yaxis: { labels: { style: { fontSize: "11.5px" } } },
  grid: { ...baseGrid(c), xaxis: { lines: { show: true } }, yaxis: { lines: { show: false } } },
  plotOptions: { bar: { borderRadius: 5, horizontal: true, barHeight: "55%" } },
  colors: [c.primary],
  dataLabels: { enabled: false },
  legend: { show: false },
  tooltip: { y: { formatter: (v) => v + " customers" } },
});
