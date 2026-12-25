import type { ApexOptions } from "apexcharts";
import { baseGrid, type ChartPalette } from "../../../../utils/chartPalette";

type ChartSeries = NonNullable<ApexOptions["series"]>;

// Product performance matrix: units sold, each bar coloured by margin.
const MATRIX_PRODUCTS = [
  { name: "Smart Watch Ultra", volume: 3420, margin: 38, revenue: 187 },
  { name: "Drift Wireless Charger", volume: 3100, margin: 27, revenue: 119 },
  { name: "Aurora Headset", volume: 2910, margin: 34, revenue: 143 },
  { name: "Pulse Fitness Band", volume: 2680, margin: 31, revenue: 104 },
  { name: "Nimbus Backpack", volume: 2210, margin: 29, revenue: 88 },
  { name: "Cascade Jacket", volume: 1860, margin: 22, revenue: 97 },
  { name: "Velora Sunglasses", volume: 1650, margin: 46, revenue: 61 },
  { name: "Halo Smart Lamp", volume: 1504, margin: 41, revenue: 72 },
  { name: "Flex Resistance Set", volume: 1120, margin: 18, revenue: 45 },
  { name: "Skyline Desk Lamp", volume: 890, margin: 12, revenue: 27 },
  { name: "Terra Hiking Boots", volume: 980, margin: 15, revenue: 39 },
  { name: "Origin Ceramic Mug Set", volume: 740, margin: 52, revenue: 21 },
];

const marginColor = (c: ChartPalette, margin: number) =>
  margin >= 35 ? c.success : margin >= 22 ? c.warning : c.danger;

export const productMatrixSeries = (c: ChartPalette): ChartSeries => [
  {
    name: "Units Sold",
    data: MATRIX_PRODUCTS.map((p) => ({
      x: p.name,
      y: p.volume,
      fillColor: marginColor(c, p.margin),
    })),
  },
];

export const productMatrixOptions = (c: ChartPalette): ApexOptions => ({
  chart: {
    type: "bar",
    height: 400,
    toolbar: { show: false },
    fontFamily: "Inter, sans-serif",
    foreColor: c.subtleText,
  },
  plotOptions: { bar: { horizontal: true, borderRadius: 4, distributed: true, barHeight: "62%" } },
  dataLabels: { enabled: false },
  legend: { show: false },
  xaxis: {
    title: { text: "Sales Volume (units)", style: { fontSize: "11px", color: c.subtleText } },
    labels: { style: { fontSize: "10.5px" } },
  },
  yaxis: { labels: { style: { fontSize: "10.5px" } } },
  grid: baseGrid(c),
  tooltip: {
    custom: ({ dataPointIndex }: { dataPointIndex: number }) => {
      const p = MATRIX_PRODUCTS[dataPointIndex];
      return `<div style="padding:8px 10px;font-size:11.5px;">
          <div style="font-weight:700;margin-bottom:2px;">${p.name}</div>
          <div>Volume: ${p.volume.toLocaleString()} units</div>
          <div>Margin: ${p.margin}%</div>
          <div>Revenue: $${p.revenue}K</div>
        </div>`;
    },
  },
});

// Category comparison radar.
export const categoryRadarSeries: ChartSeries = [
  { name: "Electronics", data: [92, 78, 24, 88] },
  { name: "Fashion", data: [68, 54, 42, 74] },
  { name: "Home & Living", data: [58, 61, 30, 82] },
  { name: "Sports", data: [44, 47, 22, 79] },
  { name: "Beauty", data: [37, 66, 18, 85] },
];

export const categoryRadarOptions = (c: ChartPalette): ApexOptions => ({
  chart: {
    type: "radar",
    height: 320,
    toolbar: { show: false },
    fontFamily: "Inter, sans-serif",
    foreColor: c.subtleText,
  },
  labels: ["Revenue", "Growth", "Returns", "Rating"],
  colors: [c.primary, c.accent, c.info, c.success, c.warning],
  stroke: { width: 2 },
  fill: { opacity: 0.08 },
  markers: { size: 3 },
  legend: { position: "bottom", fontSize: "11px", labels: { colors: c.subtleText } },
  yaxis: { show: false },
  plotOptions: { radar: { polygons: { strokeColors: c.border, connectorColors: c.border } } },
});

// SKU trend sparklines, one per table row (skuSpark1…skuSpark10).
type SparkTone = "success" | "danger" | "neutral" | "warning";

export const SKU_SPARKS: { data: number[]; tone: SparkTone }[] = [
  { data: [12, 14, 13, 16, 18, 17, 20], tone: "success" },
  { data: [22, 20, 23, 21, 19, 18, 16], tone: "danger" },
  { data: [8, 9, 11, 10, 13, 15, 17], tone: "success" },
  { data: [30, 29, 31, 28, 32, 33, 35], tone: "success" },
  { data: [18, 17, 15, 16, 14, 13, 12], tone: "danger" },
  { data: [9, 10, 9, 11, 12, 14, 15], tone: "success" },
  { data: [10, 12, 11, 13, 15, 14, 16], tone: "success" },
  { data: [12, 11, 13, 12, 11, 12, 11], tone: "neutral" },
  { data: [14, 13, 12, 11, 9, 8, 7], tone: "warning" },
  { data: [11, 10, 8, 7, 6, 5, 4], tone: "warning" },
];

export const skuSparkOptions = (c: ChartPalette, tone: SparkTone): ApexOptions => ({
  chart: { type: "area", height: 36, sparkline: { enabled: true } },
  stroke: { curve: "smooth", width: 2 },
  colors: [c[tone]],
  tooltip: { enabled: false },
  fill: { type: "gradient", gradient: { opacityFrom: 0.3, opacityTo: 0 } },
});

// Inventory health gauges (invGauge1…invGauge4).
type GaugeTone = "success" | "warning" | "danger";

export const INVENTORY_GAUGES: { value: number; tone: GaugeTone }[] = [
  { value: 82, tone: "success" },
  { value: 64, tone: "warning" },
  { value: 91, tone: "success" },
  { value: 38, tone: "danger" },
];

export const inventoryGaugeOptions = (c: ChartPalette, tone: GaugeTone): ApexOptions => ({
  chart: { type: "radialBar", height: 120 },
  colors: [c[tone]],
  plotOptions: {
    radialBar: {
      hollow: { size: "58%" },
      track: { background: c.border },
      dataLabels: {
        name: { show: false },
        value: {
          show: true,
          fontSize: "13px",
          fontWeight: 700,
          offsetY: 5,
          color: c.text,
          formatter: (v) => v + "%",
        },
      },
    },
  },
  stroke: { lineCap: "round" },
});
