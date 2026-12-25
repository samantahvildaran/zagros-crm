import type { ApexOptions } from "apexcharts";
import type { ChartPalette } from "../../../utils/chartPalette";

// Charts for the Food Delivery dashboard.

type ChartSeries = NonNullable<ApexOptions["series"]>;

const axisLabelStyle = { colors: "#98A29B", fontSize: "10px" };

// Marketplace health: on-time rate, CSAT and rider utilization (%).
export const marketplaceHealthSeries: ChartSeries = [94.6, 96.2, 78.2];

export const marketplaceHealthOptions = (c: ChartPalette): ApexOptions => ({
  chart: { type: "radialBar", foreColor: c.mode === "dark" ? c.text : "#373d3f" },
  plotOptions: {
    radialBar: {
      hollow: { size: "38%" },
      track: { background: "transparent", margin: 8 },
      dataLabels: {
        name: { fontSize: "10px", color: "#98A29B", offsetY: -4 },
        value: { fontSize: "24px", fontWeight: 700, offsetY: 6, formatter: (value) => `${value}` },
        total: { show: true, label: "Health Score", fontSize: "10px", color: "#98A29B", formatter: () => "96" },
      },
    },
  },
  colors: ["#24997C", "#1D7A63", "#165C4A"],
  stroke: { lineCap: "round" },
  labels: ["On-Time", "CSAT", "Utilization"],
});

// Gross merchandise value trend.
export const gmvSparklineSeries: ChartSeries = [{ data: [312, 340, 298, 365, 410, 388, 442, 420, 468, 486] }];

export const gmvSparklineOptions: ApexOptions = {
  chart: { type: "area", sparkline: { enabled: true } },
  stroke: { curve: "smooth", width: 2 },
  fill: { type: "gradient", gradient: { opacityFrom: 0.4, opacityTo: 0 } },
  colors: ["#F5760A"],
  tooltip: { enabled: false },
};

// Orders per hour today.
export const hourlyOrdersSeries: ChartSeries = [
  { name: "Orders", data: [420, 380, 340, 520, 860, 1240, 1620, 1980, 2260, 2940, 2410, 1680] },
];

export const hourlyOrdersOptions: ApexOptions = {
  chart: { type: "area", toolbar: { show: false } },
  xaxis: {
    categories: ["9a", "10a", "11a", "12p", "1p", "2p", "3p", "4p", "5p", "6p", "7p", "8p"],
    labels: { style: axisLabelStyle },
    axisBorder: { show: false },
    axisTicks: { show: false },
  },
  yaxis: { labels: { style: axisLabelStyle } },
  grid: { borderColor: "rgba(148,163,140,.15)", strokeDashArray: 4 },
  stroke: { curve: "smooth", width: 2.5 },
  fill: { type: "gradient", gradient: { opacityFrom: 0.35, opacityTo: 0 } },
  colors: ["#F5760A"],
  dataLabels: { enabled: false },
  tooltip: { theme: "dark" },
};
