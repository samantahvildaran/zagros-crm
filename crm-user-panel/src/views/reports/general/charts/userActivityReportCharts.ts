import type { ApexOptions } from "apexcharts";
import type { ChartPalette } from "../../../../utils/chartPalette";

type ChartSeries = NonNullable<ApexOptions["series"]>;

export const uarTrendChartSeries: ChartSeries = [{ name: "Active Users", data: [1420, 1510, 1480, 1620, 1690, 1580, 1842] }];

export const uarTrendChartOptions = (c: ChartPalette): ApexOptions => ({
      chart: { type: "area", height: 260, toolbar: { show: false }, fontFamily: "inherit" },
  xaxis: { categories: ["Jul 16", "Jul 17", "Jul 18", "Jul 19", "Jul 20", "Jul 21", "Jul 22"], labels: { style: { fontSize: "11px" } }, axisBorder: { show: false }, axisTicks: { show: false } },
      yaxis: { labels: { style: { fontSize: "11px" } } },
      colors: [c.primary],
      stroke: { curve: "smooth", width: 2.5 },
      fill: { type: "gradient", gradient: { shadeIntensity: 1, opacityFrom: 0.35, opacityTo: 0.02, stops: [0, 100] } },
      dataLabels: { enabled: false },
      grid: { borderColor: "var(--border-subtle)", strokeDashArray: 3 }
    });

export const uarModuleChartSeries: ChartSeries = [32, 26, 18, 15, 9];

export const uarModuleChartOptions = (c: ChartPalette): ApexOptions => ({
      chart: { type: "donut", height: 110, width: 110, fontFamily: "inherit" },
  labels: ["Billing", "Support", "Reports", "Inventory", "Other"],
      colors: [c.primary, c.info, c.accent, c.success, c.neutral],
      legend: { show: false },
      dataLabels: { enabled: false },
      stroke: { width: 1, colors: ["var(--surface-raised)"] },
      plotOptions: { pie: { donut: { size: "68%" } } }
    });

export const uarHourChartSeries: ChartSeries = [{ name: "Logins", data: [40, 28, 22, 60, 142, 168, 190, 210, 184, 96, 58, 34] }];

export const uarHourChartOptions = (c: ChartPalette): ApexOptions => ({
      chart: { type: "bar", height: 200, toolbar: { show: false }, fontFamily: "inherit" },
  xaxis: { categories: ["6a", "7a", "8a", "9a", "10a", "11a", "12p", "1p", "2p", "3p", "4p", "5p"], labels: { style: { fontSize: "10px" } }, axisBorder: { show: false }, axisTicks: { show: false } },
      yaxis: { labels: { style: { fontSize: "11px" } } },
      colors: [c.info],
      plotOptions: { bar: { borderRadius: 4, columnWidth: "55%" } },
      dataLabels: { enabled: false },
      grid: { borderColor: "var(--border-subtle)", strokeDashArray: 3 }
    });
