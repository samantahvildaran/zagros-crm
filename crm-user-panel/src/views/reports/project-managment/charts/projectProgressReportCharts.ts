import type { ApexOptions } from "apexcharts";
import type { ChartPalette } from "../../../../utils/chartPalette";

type ChartSeries = NonNullable<ApexOptions["series"]>;

export const projectProgressChartSeries: ChartSeries = [{ name: "Progress", data: [82, 54, 29, 97, 68] }];

export const projectProgressChartOptions = (c: ChartPalette): ApexOptions => ({
      chart: { type: "bar", height: 260, toolbar: { show: false }, fontFamily: "inherit" },
  xaxis: { categories: ["Atlas CRM", "Nimbus Mobile", "Helios Migration", "Orion Billing", "Vertex Design"], labels: { style: { fontSize: "11px" } }, max: 100, axisBorder: { show: false }, axisTicks: { show: false } },
      yaxis: { max: 100, labels: { style: { fontSize: "11px" }, formatter: (v) => v + "%" } },
      colors: [c.primary500],
      plotOptions: { bar: { borderRadius: 5, columnWidth: "48%",
        colors: { ranges: [{ from: 0, to: 40, color: c.danger }, { from: 41, to: 70, color: c.warning }, { from: 71, to: 100, color: c.success }] }
      } },
      dataLabels: { enabled: false },
      grid: { borderColor: "var(--border-subtle)", strokeDashArray: 3 }
    });

export const projectStatusChartSeries: ChartSeries = [2, 1, 1, 1];

export const projectStatusChartOptions = (c: ChartPalette): ApexOptions => ({
      chart: { type: "donut", height: 220, fontFamily: "inherit" },
  labels: ["On Track", "At Risk", "Delayed", "In Progress"],
      colors: [c.success, c.warning, c.danger, c.info],
      legend: { position: "bottom", fontSize: "11px" },
      dataLabels: { enabled: false },
      stroke: { width: 1, colors: ["var(--surface-raised)"] }
    });
