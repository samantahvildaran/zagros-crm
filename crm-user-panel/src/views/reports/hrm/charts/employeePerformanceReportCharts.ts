import type { ApexOptions } from "apexcharts";
import type { ChartPalette } from "../../../../utils/chartPalette";

type ChartSeries = NonNullable<ApexOptions["series"]>;

export const empRadarChartSeries: ChartSeries = [
        { name: "Priya Sharma", data: [94, 92, 96, 90] },
        { name: "Team Average", data: [77, 74, 80, 76] }
      ];

export const empRadarChartOptions = (c: ChartPalette): ApexOptions => ({
      chart: { type: "radar", height: 260, toolbar: { show: false }, fontFamily: "inherit" },
  xaxis: { categories: ["Goals Met", "Quality", "Collaboration", "Initiative"], labels: { style: { fontSize: "11px" } } },
      colors: [c.success, c.neutral],
      markers: { size: 3 },
      fill: { opacity: [0.3, 0.1] },
      legend: { position: "bottom", fontSize: "11px" }
    });
