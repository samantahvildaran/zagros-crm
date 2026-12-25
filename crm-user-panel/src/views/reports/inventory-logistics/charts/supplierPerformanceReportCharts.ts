import type { ApexOptions } from "apexcharts";
import type { ChartPalette } from "../../../../utils/chartPalette";

type ChartSeries = NonNullable<ApexOptions["series"]>;

export const supplierScoreChartSeries: ChartSeries = [{ name: "Score", data: [96, 92, 81, 74, 58] }];

export const supplierScoreChartOptions = (c: ChartPalette): ApexOptions => ({
      chart: { type: "bar", height: 260, toolbar: { show: false }, fontFamily: "inherit" },
  xaxis: { categories: ["Nova Components", "Brightpack", "Skyline Textiles", "Everline", "Harbor Freight"], labels: { style: { fontSize: "10px" } }, axisBorder: { show: false }, axisTicks: { show: false } },
      yaxis: { max: 100, labels: { style: { fontSize: "11px" } } },
      colors: [c.primary],
      plotOptions: { bar: { borderRadius: 5, columnWidth: "48%",
        colors: { ranges: [{ from: 0, to: 65, color: c.danger }, { from: 66, to: 85, color: c.warning }, { from: 86, to: 100, color: c.success }] }
      } },
      dataLabels: { enabled: false },
      grid: { borderColor: "var(--border-subtle)", strokeDashArray: 3 }
    });

export const supplierRadarChartSeries: ChartSeries = [{ name: "Nova Components", data: [97, 96, 92] }];

export const supplierRadarChartOptions = (c: ChartPalette): ApexOptions => ({
      chart: { type: "radar", height: 240, toolbar: { show: false }, fontFamily: "inherit" },
  xaxis: { categories: ["On-Time", "Quality", "Speed"], labels: { style: { fontSize: "11px" } } },
      colors: [c.primary],
      markers: { size: 3 },
      fill: { opacity: 0.25 }
    });
