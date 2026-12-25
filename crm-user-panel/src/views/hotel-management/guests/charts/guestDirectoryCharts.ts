import type { ApexOptions } from "apexcharts";
import type { ChartPalette } from "../../../../utils/chartPalette";

type ChartSeries = NonNullable<ApexOptions["series"]>;

const foreColor = (c: ChartPalette) => (c.mode === "dark" ? c.text : "#373d3f");

// Guests by loyalty tier.
export const guestTierSeries: ChartSeries = [412, 1186, 1544, 1678];

export const guestTierOptions = (c: ChartPalette): ApexOptions => ({
  chart: { type: "donut", height: 220, foreColor: foreColor(c) },
  labels: ["Platinum", "Gold", "Silver", "Standard"],
  colors: [c.primary, c.warning, c.info, c.neutral],
  legend: { position: "bottom", fontSize: "11px", markers: { size: 6 } },
  dataLabels: { enabled: false },
  stroke: { width: 1, colors: [c.surface] },
  plotOptions: {
    pie: {
      donut: {
        size: "68%",
        labels: {
          show: true,
          total: {
            show: true,
            label: "Total",
            fontSize: "11px",
            formatter: () => "4,820",
          },
        },
      },
    },
  },
});
