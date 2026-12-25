import type { ApexOptions } from "apexcharts";
import { baseGrid, type ChartPalette } from "../../../../utils/chartPalette";

type ChartSeries = NonNullable<ApexOptions["series"]>;

// Weekly redemptions per coupon.
export const couponUsageSeries: ChartSeries = [
  { name: "SAVE20", data: [120, 145, 132, 168, 190, 176, 210] },
  { name: "WELCOME10", data: [96, 102, 118, 110, 128, 134, 140] },
  { name: "FLASH25", data: [0, 0, 210, 240, 0, 0, 0] },
  { name: "VIP15", data: [40, 44, 41, 48, 52, 55, 58] },
];

export const couponUsageOptions = (c: ChartPalette): ApexOptions => ({
  chart: {
    type: "bar",
    height: 300,
    toolbar: { show: false },
    fontFamily: "Inter, sans-serif",
    foreColor: c.subtleText,
    stacked: false,
  },
  xaxis: {
    categories: ["W1", "W2", "W3", "W4", "W5", "W6", "W7"],
    axisBorder: { show: false },
    axisTicks: { show: false },
    labels: { style: { fontSize: "11px" } },
  },
  yaxis: { labels: { style: { fontSize: "11px" } } },
  grid: baseGrid(c),
  plotOptions: { bar: { columnWidth: "58%", borderRadius: 4, borderRadiusApplication: "end" } },
  colors: [c.primary, c.accent, c.warning, c.info],
  dataLabels: { enabled: false },
  legend: { position: "top", horizontalAlign: "right", fontSize: "11.5px", markers: { size: 5 } },
  tooltip: { shared: true, intersect: false },
});

// Redemptions by customer segment.
export const segmentDonutSeries: ChartSeries = [46, 34, 20];

export const segmentDonutOptions = (c: ChartPalette): ApexOptions => ({
  chart: { type: "donut", height: 220, fontFamily: "Inter, sans-serif" },
  labels: ["Returning", "New", "VIP"],
  colors: [c.primary, c.info, c.accent],
  dataLabels: { enabled: true, style: { fontSize: "10.5px" }, dropShadow: { enabled: false } },
  legend: { show: true, position: "bottom", fontSize: "11.5px", markers: { size: 5 } },
  stroke: { colors: [c.surface], width: 2 },
  plotOptions: {
    pie: {
      donut: {
        size: "70%",
        labels: {
          show: true,
          total: {
            show: true,
            label: "Redemptions",
            fontSize: "11px",
            color: c.subtleText,
            formatter: () => "18,420",
          },
        },
      },
    },
  },
});

// Cumulative revenue: organic vs discount-attributed.
export const revenueImpactSeries: ChartSeries = [
  { name: "Organic Revenue", data: [42, 88, 130, 178, 232, 284, 330, 386, 432, 480, 512] },
  { name: "Discount-Attributed Revenue", data: [12, 30, 52, 79, 112, 148, 190, 232, 280, 325, 356] },
];

export const revenueImpactOptions = (c: ChartPalette): ApexOptions => ({
  chart: {
    type: "area",
    height: 260,
    toolbar: { show: false },
    fontFamily: "Inter, sans-serif",
    foreColor: c.subtleText,
  },
  xaxis: {
    categories: ["Jul 1", "Jul 3", "Jul 5", "Jul 7", "Jul 9", "Jul 11", "Jul 13", "Jul 15", "Jul 17", "Jul 19", "Jul 20"],
    axisBorder: { show: false },
    axisTicks: { show: false },
    labels: { style: { fontSize: "11px" } },
  },
  yaxis: { labels: { formatter: (v) => "$" + v + "K", style: { fontSize: "11px" } } },
  grid: baseGrid(c),
  stroke: { curve: "smooth", width: 2.5 },
  fill: {
    type: "gradient",
    gradient: { shadeIntensity: 1, opacityFrom: 0.35, opacityTo: 0.02, stops: [0, 95, 100] },
  },
  colors: [c.neutral, c.success],
  dataLabels: { enabled: false },
  legend: { position: "top", horizontalAlign: "right", fontSize: "11.5px", markers: { size: 5 } },
  tooltip: { shared: true, intersect: false, y: { formatter: (v) => "$" + v + "K" } },
});

// Revenue generated vs discount cost per campaign.
export const discountRoiSeries: ChartSeries = [
  { name: "Revenue Generated", data: [128, 96, 74, 58, 41] },
  { name: "Discount Cost", data: [26, 19, 22, 12, 9] },
];

export const discountRoiOptions = (c: ChartPalette): ApexOptions => ({
  chart: {
    type: "bar",
    height: 280,
    toolbar: { show: false },
    fontFamily: "Inter, sans-serif",
    foreColor: c.subtleText,
  },
  xaxis: {
    categories: ["SAVE20", "WELCOME10", "FLASH25", "VIP15", "BUNDLE5"],
    axisBorder: { show: false },
    axisTicks: { show: false },
    labels: { style: { fontSize: "11px" } },
  },
  yaxis: { labels: { formatter: (v) => "$" + v + "K", style: { fontSize: "11px" } } },
  grid: baseGrid(c),
  plotOptions: { bar: { columnWidth: "50%", borderRadius: 4, borderRadiusApplication: "end" } },
  colors: [c.primary, c.danger],
  dataLabels: { enabled: false },
  legend: { position: "top", horizontalAlign: "right", fontSize: "11.5px", markers: { size: 5 } },
  tooltip: { shared: true, intersect: false, y: { formatter: (v) => "$" + v + "K" } },
});
