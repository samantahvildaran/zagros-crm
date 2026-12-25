import type { ApexOptions } from "apexcharts";
import type { ChartPalette } from "../../../../utils/chartPalette";

type ChartSeries = NonNullable<ApexOptions["series"]>;

export const trafficTrendChartSeries: ChartSeries = [
        { name: "Visits", data: [8200, 8900, 9400, 8700, 10100, 10800, 11260, 9940, 10820, 11480] },
        { name: "Unique Visitors", data: [5600, 6000, 6400, 5900, 6800, 7300, 7820, 6580, 7140, 7640] }
      ];

export const trafficTrendChartOptions = (c: ChartPalette): ApexOptions => ({
      chart: { type: "area", height: 260, toolbar: { show: false }, fontFamily: "inherit" },
  xaxis: { categories: ["Jul 11", "Jul 12", "Jul 13", "Jul 14", "Jul 15", "Jul 16", "Jul 17", "Jul 18", "Jul 19", "Jul 20"], labels: { style: { fontSize: "11px" } }, axisBorder: { show: false }, axisTicks: { show: false } },
      yaxis: { labels: { style: { fontSize: "11px" } } },
      colors: [c.primary, c.info],
      stroke: { curve: "smooth", width: 2.5 },
      fill: { type: "gradient", gradient: { shadeIntensity: 1, opacityFrom: 0.3, opacityTo: 0.02, stops: [0, 100] } },
      legend: { show: false },
      dataLabels: { enabled: false },
      grid: { borderColor: "var(--border-subtle)", strokeDashArray: 3 }
    });

export const trafficSourcesChartSeries: ChartSeries = [38, 24, 19, 12, 7];

export const trafficSourcesChartOptions = (c: ChartPalette): ApexOptions => ({
      chart: { type: "donut", height: 110, width: 110, fontFamily: "inherit" },
  labels: ["Organic Search", "Direct", "Social", "Referral", "Email"],
      colors: [c.primary, c.info, c.accent, c.success, c.neutral],
      legend: { show: false },
      dataLabels: { enabled: false },
      stroke: { width: 1, colors: ["var(--surface-raised)"] },
      plotOptions: { pie: { donut: { size: "68%" } } }
    });

export const trafficDeviceChartSeries: ChartSeries = [{ name: "Visits", data: [162400, 96200, 26000] }];

export const trafficDeviceChartOptions = (c: ChartPalette): ApexOptions => ({
      chart: { type: "bar", height: 200, toolbar: { show: false }, fontFamily: "inherit" },
  xaxis: { categories: ["Desktop", "Mobile", "Tablet"], labels: { style: { fontSize: "11px" } }, axisBorder: { show: false }, axisTicks: { show: false } },
      yaxis: { labels: { style: { fontSize: "11px" }, formatter: (v) => Math.round(v / 1000) + "K" } },
      colors: [c.primary],
      plotOptions: { bar: { borderRadius: 5, columnWidth: "45%" } },
      dataLabels: { enabled: false },
      grid: { borderColor: "var(--border-subtle)", strokeDashArray: 3 }
    });
