import type { ApexOptions } from "apexcharts";
import type { ChartPalette } from "../../../../utils/chartPalette";

type ChartSeries = NonNullable<ApexOptions["series"]>;

export const attendanceDonutChartSeries: ChartSeries = [78, 10, 7, 5];

export const attendanceDonutChartOptions = (c: ChartPalette): ApexOptions => ({
      chart: { type: "donut", height: 130, width: 130, fontFamily: "inherit" },
  labels: ["Present", "Late", "Absent", "Leave"],
      colors: [c.primary500, c.warning400, c.danger400, c.info400],
      legend: { show: false },
      dataLabels: { enabled: false },
      stroke: { width: 1, colors: ["var(--surface-raised)"] },
      plotOptions: { pie: { donut: { size: "68%" } } }
    });

export const attendanceTrendChartSeries: ChartSeries = [
        { name: "Present", data: [212, 208, 216, 210, 214, 218, 220] },
        { name: "Late", data: [22, 26, 20, 24, 18, 20, 16] },
        { name: "Absent", data: [16, 14, 12, 18, 16, 10, 14] }
      ];

export const attendanceTrendChartOptions = (c: ChartPalette): ApexOptions => ({
      chart: { type: "bar", height: 200, toolbar: { show: false }, stacked: true, fontFamily: "inherit" },
  xaxis: { categories: ["Jul 15", "Jul 16", "Jul 17", "Jul 18", "Jul 19", "Jul 20", "Jul 21"], labels: { style: { fontSize: "11px" } }, axisBorder: { show: false }, axisTicks: { show: false } },
      yaxis: { labels: { style: { fontSize: "11px" } } },
      colors: [c.primary500, c.warning400, c.danger400],
      plotOptions: { bar: { borderRadius: 3, columnWidth: "55%" } },
      dataLabels: { enabled: false },
      legend: { show: false },
      grid: { borderColor: "var(--border-subtle)", strokeDashArray: 3 }
    });
