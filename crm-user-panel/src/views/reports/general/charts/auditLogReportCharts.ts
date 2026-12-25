import type { ApexOptions } from "apexcharts";
import type { ChartPalette } from "../../../../utils/chartPalette";

type ChartSeries = NonNullable<ApexOptions["series"]>;

export const auditTrendChartSeries: ChartSeries = [
              { name: "Create", data: [120, 140, 110, 160, 132, 90, 150] },
              { name: "Update", data: [80, 96, 74, 102, 88, 60, 98] },
              { name: "Login", data: [50, 62, 48, 70, 58, 40, 64] },
              { name: "Delete", data: [30, 38, 28, 44, 34, 20, 40] }
            ];

export const auditTrendChartOptions = (c: ChartPalette): ApexOptions => ({
            chart: { type: "bar", height: 260, toolbar: { show: false }, stacked: true, fontFamily: "inherit" },
  xaxis: { categories: ["Jul 16", "Jul 17", "Jul 18", "Jul 19", "Jul 20", "Jul 21", "Jul 22"], labels: { style: { fontSize: "11px" } }, axisBorder: { show: false }, axisTicks: { show: false } },
            yaxis: { labels: { style: { fontSize: "11px" } } },
            colors: [c.primary500, c.info400, c.warning400, c.danger400],
            plotOptions: { bar: { borderRadius: 4, columnWidth: "55%" } },
            dataLabels: { enabled: false },
            legend: { position: "bottom", fontSize: "11px" },
            grid: { borderColor: "var(--border-subtle)", strokeDashArray: 3 }
          });

export const auditActionChartSeries: ChartSeries = [40, 28, 18, 14];

export const auditActionChartOptions = (c: ChartPalette): ApexOptions => ({
            chart: { type: "donut", height: 110, width: 110, fontFamily: "inherit" },
  labels: ["Create", "Update", "Login", "Delete"],
            colors: [c.primary500, c.info400, c.warning400, c.danger400],
            legend: { show: false },
            dataLabels: { enabled: false },
            stroke: { width: 1, colors: ["var(--surface-raised)"] },
            plotOptions: { pie: { donut: { size: "68%" } } }
          });
