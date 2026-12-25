import type { ChartConfiguration } from "chart.js";
import type { ChartJsColors, ChartJsConfigBuilder } from "../../../hooks/useChartJs";

// The Chart JS page's charts keyed by canvas id. Options Chart.js v4 ignores there (v2-style
// `options.legend`, `ticks.max`/`beginAtZero`, scale `barPercentage`, bar `fill`) are left out; those charts
// keep Chart.js' default legend.

const MONTHS_6 = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"];
const SALES = [14, 12, 34, 25, 24, 20];

const scale = (colors: ChartJsColors, { tickSize, borderWidth }: { tickSize?: number; borderWidth?: number } = {}) => ({
  grid: { color: colors.border },
  border: borderWidth === undefined ? { color: colors.border } : { color: colors.border, width: borderWidth },
  ticks: tickSize === undefined ? { color: colors.label } : { color: colors.label, font: { size: tickSize } },
});

const chartBar1 = (colors: ChartJsColors): ChartConfiguration<"bar"> => ({
  type: "bar",
  data: {
    labels: MONTHS_6,
    datasets: [{ label: "Sales", data: [40, 50, 70, 50, 40, 60], backgroundColor: "#8723FF", borderRadius: 10 }],
  },
  options: {
    maintainAspectRatio: false,
    responsive: true,
    plugins: { legend: { display: false } },
    scales: {
      x: scale(colors, { tickSize: 11 }),
      y: {
        grid: { color: colors.border },
        beginAtZero: true,
        max: 80,
        ticks: { color: colors.label, font: { size: 10 } },
      },
    },
  },
});

const chartBar2 = (colors: ChartJsColors): ChartConfiguration<"bar"> => ({
  type: "bar",
  data: { labels: MONTHS_6, datasets: [{ label: "Sales", data: SALES, backgroundColor: "#DED1FF", borderRadius: 10 }] },
  options: {
    maintainAspectRatio: false,
    responsive: true,
    scales: {
      x: scale(colors, { tickSize: 11 }),
      y: { grid: { color: colors.border }, ticks: { color: colors.label, font: { size: 10 } } },
    },
  },
});

const chartBar3 = (colors: ChartJsColors, context: CanvasRenderingContext2D): ChartConfiguration<"bar"> => {
  const gradient = context.createLinearGradient(0, 0, 0, 250);
  gradient.addColorStop(0, "#7A13F0");
  gradient.addColorStop(1, "#DED1FF");
  return {
    type: "bar",
    data: { labels: MONTHS_6, datasets: [{ label: "Sales", data: SALES, backgroundColor: gradient }] },
    options: {
      maintainAspectRatio: false,
      responsive: true,
      plugins: { legend: { display: false } },
      scales: {
        x: { grid: { display: false }, border: { display: false }, ticks: { color: colors.label, font: { size: 11 } } },
        y: { ...scale(colors, { tickSize: 10 }), beginAtZero: true, max: 80 },
      },
    },
  };
};

const chartBar4 = (colors: ChartJsColors): ChartConfiguration<"bar"> => ({
  type: "bar",
  data: {
    labels: MONTHS_6,
    datasets: [{ label: "Sales", data: SALES, borderColor: "#AA7DFF", borderWidth: 2, backgroundColor: ["#EDE6FF"] }],
  },
  options: {
    indexAxis: "y",
    maintainAspectRatio: false,
    scales: {
      x: scale(colors, { tickSize: 11, borderWidth: 1 }),
      y: { grid: { color: colors.border }, ticks: { color: colors.label, font: { size: 10 } } },
    },
  },
});

const chartBar5 = (colors: ChartJsColors): ChartConfiguration<"bar"> => ({
  type: "bar",
  data: {
    labels: ["Jan", "Feb", "Mar", "Apr", "May"],
    datasets: [
      { label: "Income", data: SALES, backgroundColor: ["#99A1AF"] },
      { label: "Expense", data: [22, 30, 25, 30, 20, 40], backgroundColor: "#8723FF" },
    ],
  },
  options: {
    indexAxis: "y",
    maintainAspectRatio: false,
    scales: {
      y: scale(colors, { tickSize: 11, borderWidth: 1 }),
      x: scale(colors, { tickSize: 11, borderWidth: 1 }),
    },
  },
});

const chartStacked1 = (colors: ChartJsColors): ChartConfiguration<"bar"> => ({
  type: "bar",
  data: {
    labels: MONTHS_6,
    datasets: [
      { label: "Income", data: SALES, backgroundColor: "#8723FF", borderWidth: 1 },
      { label: "Expense", data: SALES, backgroundColor: "#D97F06", borderWidth: 1 },
    ],
  },
  options: {
    maintainAspectRatio: false,
    scales: {
      y: { ...scale(colors, { tickSize: 11, borderWidth: 1 }), stacked: true, beginAtZero: true },
      x: { ...scale(colors, { tickSize: 11, borderWidth: 1 }), stacked: true },
    },
  },
});

const chartStacked2 = (colors: ChartJsColors): ChartConfiguration<"bar"> => ({
  type: "bar",
  data: {
    labels: MONTHS_6,
    datasets: [
      { label: "Sales", data: SALES, backgroundColor: "#2FD896", borderWidth: 1 },
      { label: "Revenue", data: SALES, backgroundColor: "#51A2FF", borderWidth: 1 },
    ],
  },
  options: {
    indexAxis: "y",
    maintainAspectRatio: false,
    scales: {
      y: { ...scale(colors, { tickSize: 10, borderWidth: 1 }), stacked: true },
      x: { ...scale(colors, { tickSize: 11, borderWidth: 1 }), stacked: true },
    },
  },
});

const chartLine1 = (colors: ChartJsColors): ChartConfiguration<"line"> => ({
  type: "line",
  data: {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "July", "Aug", "Sep", "Oct", "Nov", "Dec"],
    datasets: [
      {
        label: "Sales",
        data: [14, 12, 34, 25, 44, 36, 35, 25, 30, 32, 20, 25],
        borderColor: "#7008E7",
        borderWidth: 1,
        fill: false,
      },
      {
        label: "Revenue",
        data: [35, 30, 45, 35, 55, 40, 10, 20, 25, 55, 50, 45],
        borderColor: "#D97F06",
        borderWidth: 1,
        fill: false,
      },
    ],
  },
  options: {
    maintainAspectRatio: false,
    scales: { x: scale(colors, { borderWidth: 1 }), y: scale(colors, { tickSize: 12, borderWidth: 1 }) },
  },
});

const MONTH_SHARE = {
  labels: ["Jan", "Feb", "Mar", "Apr", "May"],
  datasets: [
    {
      data: [35, 20, 8, 15, 24],
      backgroundColor: ["#9148FF", "#0ABF7F", "#F5A70D", "#F6339A", "#00BBA7"],
      borderWidth: 2,
    },
  ],
};

const chartPie = (): ChartConfiguration<"doughnut"> => ({
  type: "doughnut",
  data: MONTH_SHARE,
  options: {
    responsive: true,
    maintainAspectRatio: false,
    cutout: "60%",
    plugins: { legend: { display: true, position: "top", labels: { boxWidth: 30, padding: 15 } } },
    animation: { animateScale: true, animateRotate: true },
  },
});

const chartDonut = (): ChartConfiguration<"pie"> => ({
  type: "pie",
  data: MONTH_SHARE,
  options: {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: true, position: "bottom" } },
    animation: { animateScale: true, animateRotate: true },
  },
});

const chartRadar = (colors: ChartJsColors): ChartConfiguration<"scatter"> => ({
  type: "scatter",
  data: {
    datasets: [
      {
        label: "Appointment",
        data: [
          { x: 10, y: 0 },
          { x: 0, y: 5 },
          { x: 15, y: 10 },
          { x: 4, y: 5 },
        ],
        backgroundColor: "#7A13F0",
      },
      {
        label: "Completed",
        data: [
          { x: 10, y: 10 },
          { x: 0, y: 10 },
          { x: 15, y: 15 },
          { x: 4, y: 10 },
        ],
        backgroundColor: "#009966",
      },
    ],
  },
  options: {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: true } },
    scales: {
      x: { ...scale(colors, { borderWidth: 1 }), type: "linear", position: "bottom" },
      y: scale(colors, { borderWidth: 1 }),
    },
  },
});

// "Area Line Chart".
const chartLine = (colors: ChartJsColors): ChartConfiguration<"line"> => ({
  type: "line",
  data: {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
    datasets: [
      {
        label: "Income",
        data: [14, 12, 34, 25, 44, 36, 35, 25, 30, 32, 20, 25],
        borderColor: "#8723FF",
        backgroundColor: "rgba(135, 35, 255, 0.3)",
        tension: 0.4,
        fill: true,
      },
      {
        label: "Expense",
        data: [35, 30, 45, 35, 55, 40, 10, 20, 25, 65, 50, 45],
        borderColor: "#D97F06",
        backgroundColor: "rgba(217, 127, 6, 0.3)",
        tension: 0.4,
        fill: true,
      },
    ],
  },
  options: {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: true, position: "top" } },
    scales: { x: scale(colors, { borderWidth: 1 }), y: { ...scale(colors, { borderWidth: 1 }), beginAtZero: true } },
  },
});

export const CHART_JS_CONFIGS: Record<string, ChartJsConfigBuilder> = {
  chartBar1,
  chartBar2,
  chartBar3,
  chartBar4,
  chartBar5,
  chartStacked1,
  chartStacked2,
  chartLine1,
  chartPie,
  chartDonut,
  chartRadar,
  chartLine,
};
