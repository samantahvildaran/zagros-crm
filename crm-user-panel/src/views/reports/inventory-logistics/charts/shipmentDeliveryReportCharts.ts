import type { ApexOptions } from "apexcharts";
import type { ChartPalette } from "../../../../utils/chartPalette";

type ChartSeries = NonNullable<ApexOptions["series"]>;

export const shipmentStatusChartSeries: ChartSeries = [78, 15, 7];

export const shipmentStatusChartOptions = (c: ChartPalette): ApexOptions => ({
      chart: { type: "donut", height: 130, width: 130, fontFamily: "inherit" },
  labels: ["On-Time", "Delayed", "Failed"],
      colors: [c.success, c.warning400, c.danger400],
      legend: { show: false },
      dataLabels: { enabled: false },
      stroke: { width: 1, colors: ["var(--surface-raised)"] },
      plotOptions: { pie: { donut: { size: "68%" } } }
    });

export const shipmentCarrierChartSeries: ChartSeries = [{ name: "Shipments", data: [612, 486, 398, 346] }];

export const shipmentCarrierChartOptions = (c: ChartPalette): ApexOptions => ({
      chart: { type: "bar", height: 200, toolbar: { show: false }, fontFamily: "inherit" },
  xaxis: { categories: ["FedEx", "UPS", "DHL", "USPS"], labels: { style: { fontSize: "11px" } }, axisBorder: { show: false }, axisTicks: { show: false } },
      yaxis: { labels: { style: { fontSize: "11px" } } },
      colors: [c.primary],
      plotOptions: { bar: { borderRadius: 5, columnWidth: "45%" } },
      dataLabels: { enabled: false },
      grid: { borderColor: "var(--border-subtle)", strokeDashArray: 3 }
    });
