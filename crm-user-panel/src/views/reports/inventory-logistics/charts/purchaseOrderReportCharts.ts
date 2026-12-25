import type { ApexOptions } from "apexcharts";
import type { ChartPalette } from "../../../../utils/chartPalette";

type ChartSeries = NonNullable<ApexOptions["series"]>;

export const poVolumeChartSeries: ChartSeries = [{ name: "POs Created", data: [26, 32, 28, 38, 34, 30] }];

export const poVolumeChartOptions = (c: ChartPalette): ApexOptions => ({
      chart: { type: "bar", height: 240, toolbar: { show: false }, fontFamily: "inherit" },
  xaxis: { categories: ["Wk 1", "Wk 2", "Wk 3", "Wk 4", "Wk 5", "Wk 6"], labels: { style: { fontSize: "11px" } }, axisBorder: { show: false }, axisTicks: { show: false } },
      yaxis: { labels: { style: { fontSize: "11px" } } },
      colors: [c.primary],
      plotOptions: { bar: { borderRadius: 5, columnWidth: "48%" } },
      dataLabels: { enabled: false },
      grid: { borderColor: "var(--border-subtle)", strokeDashArray: 3 }
    });

export const poStatusChartSeries: ChartSeries = [18, 32, 146, 7];

export const poStatusChartOptions = (c: ChartPalette): ApexOptions => ({
      chart: { type: "donut", height: 220, fontFamily: "inherit" },
  labels: ["Draft", "Sent", "Received", "Cancelled"],
      colors: [c.neutral, c.primary, c.success, c.danger],
      legend: { position: "bottom", fontSize: "11px" },
      dataLabels: { enabled: false },
      stroke: { width: 1, colors: ["var(--surface-raised)"] }
    });
