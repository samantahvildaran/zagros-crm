import type { ApexOptions } from "apexcharts";
import type { ChartPalette } from "../../../../utils/chartPalette";

type ChartSeries = NonNullable<ApexOptions["series"]>;

export const timeTrackingTrendChartSeries: ChartSeries = [{ name: "Hours", data: [32, 36, 34, 40, 38, 44, 42] }];

export const timeTrackingTrendChartOptions = (c: ChartPalette): ApexOptions => ({
      chart: { type: "area", height: 260, toolbar: { show: false }, fontFamily: "inherit" },
  xaxis: { categories: ["Jul 15", "Jul 16", "Jul 17", "Jul 18", "Jul 19", "Jul 20", "Jul 21"], labels: { style: { fontSize: "11px" } }, axisBorder: { show: false }, axisTicks: { show: false } },
      yaxis: { labels: { style: { fontSize: "11px" } } },
      colors: [c.primary],
      stroke: { curve: "smooth", width: 2.5 },
      fill: { type: "gradient", gradient: { shadeIntensity: 1, opacityFrom: 0.35, opacityTo: 0.02, stops: [0, 100] } },
      dataLabels: { enabled: false },
      grid: { borderColor: "var(--border-subtle)", strokeDashArray: 3 }
    });

export const timeTrackingProjectChartSeries: ChartSeries = [62, 54, 48, 42, 36.5];

export const timeTrackingProjectChartOptions = (c: ChartPalette): ApexOptions => ({
      chart: { type: "donut", height: 220, fontFamily: "inherit" },
  labels: ["Atlas CRM", "Nimbus Mobile", "Orion Billing", "Vertex Design", "Helios Migration"],
      colors: [c.primary, c.info, c.accent, c.success, c.neutral],
      legend: { position: "bottom", fontSize: "11px" },
      dataLabels: { enabled: false },
      stroke: { width: 1, colors: ["var(--surface-raised)"] }
    });
