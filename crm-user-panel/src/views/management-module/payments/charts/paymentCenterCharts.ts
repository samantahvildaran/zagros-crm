import type { ApexOptions } from "apexcharts";
import type { ChartPalette } from "../../../../utils/chartPalette";

type ChartSeries = NonNullable<ApexOptions["series"]>;

export const paymentVolumeSeries: ChartSeries = [
  { name: "Succeeded", data: [38200, 41400, 36800, 44900, 39600, 30200, 48200] },
  { name: "Failed", data: [820, 640, 910, 540, 700, 380, 1120] },
];

export const paymentVolumeOptions = (c: ChartPalette): ApexOptions => ({
  chart: {
    type: "bar",
    height: 260,
    toolbar: { show: false },
    stacked: true,
    fontFamily: "inherit",
  },
  xaxis: {
    categories: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Today"],
    labels: { style: { fontSize: "11px" } },
    axisBorder: { show: false },
    axisTicks: { show: false },
  },
  yaxis: {
    labels: {
      style: { fontSize: "11px" },
      formatter: (value) => `$${Math.round(value / 1000)}K`,
    },
  },
  colors: [c.primary, c.danger],
  plotOptions: { bar: { borderRadius: 4, columnWidth: "48%" } },
  dataLabels: { enabled: false },
  legend: { show: false },
  grid: { borderColor: "var(--border-subtle)", strokeDashArray: 3 },
  tooltip: { y: { formatter: (value) => `$${value.toLocaleString()}` } },
});
