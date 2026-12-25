import type { ApexOptions } from "apexcharts";
import type { ChartPalette } from "../../../utils/chartPalette";

// Not part of ChartPalette; read the same way the template does.
export const surfaceCardColor = () =>
  getComputedStyle(document.documentElement).getPropertyValue("--surface-card").trim() || "#fff";

export interface PortfolioPeriod {
  categories: string[];
  data: number[];
  total: string;
  delta: string;
}

export const PORTFOLIO_PERIODS: Record<string, PortfolioPeriod> = {
  "1D": {
    categories: ["9AM", "11AM", "1PM", "3PM", "5PM", "7PM", "9PM"],
    data: [262580, 264200, 261900, 268400, 271200, 279800, 284620],
    total: "$284,620.40",
    delta: "+8.4% ($22,040.10)",
  },
  "1W": {
    categories: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    data: [248900, 252300, 246800, 259400, 268200, 276500, 284620],
    total: "$284,620.40",
    delta: "+14.4% ($35,720.00)",
  },
  "1M": {
    categories: ["W1", "W2", "W3", "W4"],
    data: [231400, 244800, 262100, 284620],
    total: "$284,620.40",
    delta: "+23.0% ($53,220.00)",
  },
  "1Y": {
    categories: ["Aug", "Oct", "Dec", "Feb", "Apr", "Jun", "Jul"],
    data: [142000, 168400, 195200, 176800, 224600, 258900, 284620],
    total: "$284,620.40",
    delta: "+100.4% ($142,620.40)",
  },
  ALL: {
    categories: ["2023", "2024", "2025", "2026"],
    data: [48200, 96400, 178200, 284620],
    total: "$284,620.40",
    delta: "+490.5% ($236,420.40)",
  },
};

export const portfolioPerfOptions = (period: PortfolioPeriod): ApexOptions => ({
  chart: { type: "area", height: 140, toolbar: { show: false }, fontFamily: "Inter, sans-serif" },
  xaxis: {
    categories: period.categories,
    labels: { show: false },
    axisBorder: { show: false },
    axisTicks: { show: false },
  },
  yaxis: { labels: { show: false } },
  grid: { show: false, padding: { left: 0, right: 0, top: 0, bottom: 0 } },
  stroke: { curve: "smooth", width: 2.5 },
  fill: { type: "gradient", gradient: { shadeIntensity: 1, opacityFrom: 0.35, opacityTo: 0, stops: [0, 95, 100] } },
  colors: ["#4ade80"],
  markers: { size: 0 },
  dataLabels: { enabled: false },
  legend: { show: false },
  tooltip: { theme: "dark", y: { formatter: (value) => "$" + value.toLocaleString() } },
});

export const portfolioAllocationSeries = [57, 30, 13];

export const portfolioAllocationOptions = (palette: ChartPalette): ApexOptions => ({
  chart: { type: "donut", height: 112, width: 112 },
  series: portfolioAllocationSeries,
  labels: ["Bitcoin", "Ethereum", "Others"],
  colors: [palette.warning, palette.info, palette.primary500],
  stroke: { width: 2, colors: [surfaceCardColor()] },
  legend: { show: false },
  plotOptions: {
    pie: {
      donut: {
        size: "68%",
        labels: {
          show: true,
          name: { show: false },
          value: { show: true, fontSize: "13px", fontWeight: 700, offsetY: 5 },
          total: {
            show: true,
            showAlways: true,
            label: "8 assets",
            fontSize: "9px",
            fontWeight: 600,
            color: palette.subtleText,
            formatter: () => "",
          },
        },
      },
    },
  },
  dataLabels: { enabled: false },
  tooltip: { theme: "dark", y: { formatter: (value) => value + "%" } },
});

export const portfolioRiskGaugeSeries = [62];

export const portfolioRiskGaugeOptions = (palette: ChartPalette): ApexOptions => ({
  chart: { type: "radialBar", height: 130, offsetY: 10 },
  series: portfolioRiskGaugeSeries,
  colors: [palette.warning],
  plotOptions: {
    radialBar: {
      startAngle: -90,
      endAngle: 90,
      hollow: { size: "58%" },
      track: { background: "var(--surface-sunken)", strokeWidth: "100%" },
      dataLabels: {
        name: { show: false },
        value: { show: true, fontSize: "20px", fontWeight: 700, offsetY: -4, formatter: (value) => `${value}` },
      },
    },
  },
  stroke: { lineCap: "round" },
  labels: ["Risk Score"],
  tooltip: { enabled: false },
});
