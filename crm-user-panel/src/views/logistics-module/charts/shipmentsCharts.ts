import type { ApexOptions } from "apexcharts";
import type { ChartPalette } from "../../../utils/chartPalette";

// Charts for Shipments.

type ChartSeries = NonNullable<ApexOptions["series"]>;

// Carrier on-time gauges (FedEx, DHL, UPS).
export const carrierGauges = (palette: ChartPalette) => [
  { id: "fedex", value: 96, color: palette.primary },
  { id: "dhl", value: 91, color: palette.info },
  { id: "ups", value: 84, color: palette.warning },
];

// The value label uses the theme text colour (ApexCharts' default grey was hard to read in dark mode).
export const gaugeOptions = (value: number, color: string, textColor: string): ApexOptions => ({
  chart: { type: "radialBar", sparkline: { enabled: true } },
  colors: [color],
  plotOptions: {
    radialBar: {
      hollow: { size: "55%" },
      track: { background: "var(--surface-sunken)" },
      dataLabels: {
        name: { show: false },
        value: { offsetY: 5, fontSize: "13px", fontWeight: 700, color: textColor, formatter: () => `${value}%` },
      },
    },
  },
  stroke: { lineCap: "round" },
});

export const shippingCostsSeries: ChartSeries = [
  { name: "Shipping costs", data: [8300, 11400, 9900, 14300, 16700, 18420] },
];

export const shippingCostsOptions = (palette: ChartPalette): ApexOptions => ({
  chart: { type: "bar", sparkline: { enabled: true } },
  colors: [palette.primary],
  plotOptions: { bar: { borderRadius: 3, columnWidth: "55%" } },
  dataLabels: { enabled: false },
  tooltip: { enabled: false },
});

export const carrierCostSeries: ChartSeries = [8120, 6450, 3850];

export const carrierCostOptions = (palette: ChartPalette): ApexOptions => ({
  chart: { type: "donut", sparkline: { enabled: true } },
  labels: ["FedEx", "DHL", "UPS"],
  colors: [palette.primary, palette.info, palette.warning],
  stroke: { width: 1, colors: [palette.surface] },
});
