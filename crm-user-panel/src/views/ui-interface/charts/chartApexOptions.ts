import type { ApexOptions } from "apexcharts";

// The Chart Apex page's charts (#s-line … #radial-chart). Colours stay CSS variables: ApexCharts writes them
// into the SVG, so they follow the light/dark theme.

type ApexChartType = "line" | "area" | "bar" | "donut" | "radialBar";

export type ApexShowcaseChart = {
  id: string;
  type: ApexChartType;
  height: number;
  options: ApexOptions;
  series: ApexOptions["series"];
};

const TEXT = "var(--color-default)";
const BORDER = "var(--color-border-color)";

const xaxisBase = { labels: { style: { colors: TEXT } }, axisBorder: { color: BORDER }, axisTicks: { color: BORDER } };
const yaxisLabels = (offsetX = -15) => ({ labels: { offsetX, style: { colors: TEXT } } });
const legend = { labels: { colors: TEXT } };

export const APEX_CHARTS: ApexShowcaseChart[] = [
  {
    id: "s-line",
    type: "line",
    height: 350,
    options: {
      chart: { zoom: { enabled: false }, toolbar: { show: false } },
      colors: ["var(--color-primary)"],
      dataLabels: { enabled: false },
      stroke: { curve: "straight", width: 2 },
      title: { text: "Product Trends by Month", align: "left", style: { color: TEXT } },
      grid: { borderColor: BORDER, row: { opacity: 0.5 }, padding: { left: -5, right: 0 } },
      xaxis: { ...xaxisBase, categories: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep"] },
      yaxis: yaxisLabels(),
    },
    series: [{ name: "Desktops", data: [10, 41, 35, 51, 49, 62, 69, 91, 148] }],
  },
  {
    id: "s-line-area",
    type: "area",
    height: 350,
    options: {
      chart: { toolbar: { show: false } },
      colors: ["var(--color-primary)", "var(--color-warning)"],
      dataLabels: { enabled: false },
      stroke: { curve: "straight", width: 1 },
      grid: { borderColor: BORDER, padding: { left: -5, right: -15 } },
      xaxis: {
        ...xaxisBase,
        type: "datetime",
        categories: [
          "2018-09-19T00:00:00",
          "2018-09-19T01:30:00",
          "2018-09-19T02:30:00",
          "2018-09-19T03:30:00",
          "2018-09-19T04:30:00",
          "2018-09-19T05:30:00",
          "2018-09-19T05:35:00",
        ],
      },
      tooltip: { x: { format: "dd/MM/yy HH:mm" } },
      yaxis: { min: 0, max: 60, ...yaxisLabels() },
      legend,
    },
    series: [
      { name: "Income", data: [40, 56, 28, 50, 42, 50, 60] },
      { name: "Expense", data: [20, 36, 20, 40, 25, 40, 30] },
    ],
  },
  {
    id: "s-col",
    type: "bar",
    height: 290,
    options: {
      chart: { toolbar: { show: false } },
      plotOptions: { bar: { horizontal: false, columnWidth: "50%", borderRadius: 5 } },
      colors: ["var(--color-primary-500)", "var(--color-success-500)", "var(--color-warning-500)"],
      dataLabels: { enabled: false },
      stroke: { show: true, width: 2, colors: ["transparent"] },
      xaxis: {
        ...xaxisBase,
        categories: ["15 Jan", "16 Jan", "17 Jan", "18 Jan", "19 Jan", "20 Jan", "21 Jan"],
        labels: { style: { colors: TEXT, fontSize: "12px" } },
      },
      yaxis: { labels: { offsetX: -15, style: { colors: TEXT, fontSize: "14px" } } },
      grid: { borderColor: BORDER, strokeDashArray: 5, padding: { left: -8, right: -15 } },
      fill: { opacity: 1 },
      tooltip: { y: { formatter: (value) => `${value}%` } },
      legend,
    },
    series: [
      { name: "Inprogress", data: [19, 65, 19, 19, 19, 19, 19] },
      { name: "Active", data: [89, 45, 89, 46, 61, 25, 79] },
      { name: "Completed", data: [39, 39, 39, 80, 48, 48, 48] },
    ],
  },
  {
    id: "s-col-stacked",
    type: "bar",
    height: 290,
    options: {
      chart: { stacked: true, toolbar: { show: false } },
      responsive: [{ breakpoint: 480, options: { legend: { position: "bottom", offsetX: -10, offsetY: 0 } } }],
      plotOptions: { bar: { horizontal: false } },
      grid: { borderColor: BORDER, padding: { left: -5, right: -15 } },
      colors: [
        "var(--color-primary-500)",
        "var(--color-success-500)",
        "var(--color-warning-500)",
        "var(--color-pink-500)",
      ],
      yaxis: yaxisLabels(),
      xaxis: {
        ...xaxisBase,
        type: "datetime",
        categories: [
          "01/01/2011 GMT",
          "01/02/2011 GMT",
          "01/03/2011 GMT",
          "01/04/2011 GMT",
          "01/05/2011 GMT",
          "01/06/2011 GMT",
        ],
      },
      legend,
      fill: { opacity: 1 },
    },
    series: [
      { name: "Laptops", data: [44, 55, 41, 67, 22, 43] },
      { name: "Cosmetics", data: [13, 23, 20, 8, 13, 27] },
      { name: "Medical Devices", data: [11, 17, 15, 15, 21, 14] },
      { name: "Software", data: [21, 7, 25, 13, 22, 8] },
    ],
  },
  {
    id: "s-bar",
    type: "bar",
    height: 350,
    options: {
      chart: { toolbar: { show: false } },
      colors: ["var(--color-primary-600)"],
      grid: { borderColor: BORDER, padding: { left: 0, right: -15 } },
      plotOptions: { bar: { horizontal: true } },
      dataLabels: { enabled: false },
      xaxis: {
        ...xaxisBase,
        categories: [
          "South Korea",
          "Canada",
          "United Kingdom",
          "Netherlands",
          "Italy",
          "France",
          "Japan",
          "United States",
          "China",
          "Germany",
        ],
      },
      yaxis: yaxisLabels(-10),
    },
    series: [{ data: [400, 430, 448, 470, 540, 580, 690, 1100, 1200, 1380] }],
  },
  {
    id: "mixed-chart",
    type: "line",
    height: 350,
    options: {
      chart: { toolbar: { show: false } },
      colors: ["var(--color-primary-600)", "var(--color-success-600)"],
      stroke: { width: [0, 4] },
      grid: { borderColor: BORDER, padding: { left: -5, right: -15 } },
      title: { text: "Traffic Sources", style: { color: TEXT } },
      legend,
      labels: [
        "01 Jan 2001",
        "02 Jan 2001",
        "03 Jan 2001",
        "04 Jan 2001",
        "05 Jan 2001",
        "06 Jan 2001",
        "07 Jan 2001",
        "08 Jan 2001",
        "09 Jan 2001",
        "10 Jan 2001",
        "11 Jan 2001",
        "12 Jan 2001",
      ],
      xaxis: { ...xaxisBase, type: "datetime" },
      yaxis: [
        { title: { text: "Website Blog" }, ...yaxisLabels() },
        { opposite: true, title: { text: "Social Media" }, ...yaxisLabels() },
      ],
    },
    series: [
      { name: "Website Blog", type: "column", data: [440, 505, 414, 671, 227, 413, 201, 352, 752, 320, 257, 160] },
      { name: "Social Media", type: "line", data: [23, 42, 35, 27, 43, 22, 17, 31, 22, 22, 12, 16] },
    ],
  },
  {
    id: "donut-chart",
    type: "donut",
    height: 330,
    options: {
      chart: { toolbar: { show: false } },
      legend: { position: "bottom", ...legend },
      colors: [
        "var(--color-primary-600)",
        "var(--color-success-600)",
        "var(--color-warning-600)",
        "var(--color-pink-600)",
      ],
      labels: ["Laptops", "Cosmetics", "Medical Devices", "Software"],
      responsive: [{ breakpoint: 480, options: { chart: { width: 200 }, legend: { position: "bottom" } } }],
    },
    series: [44, 55, 41, 17],
  },
  {
    id: "radial-chart",
    type: "radialBar",
    height: 350,
    options: {
      chart: { toolbar: { show: false } },
      colors: [
        "var(--color-primary-600)",
        "var(--color-success-600)",
        "var(--color-warning-600)",
        "var(--color-pink-600)",
      ],
      plotOptions: {
        radialBar: {
          dataLabels: {
            name: { fontSize: "22px", color: "var(--color-title)" },
            value: { fontSize: "16px", color: TEXT },
            total: { show: true, label: "Total", color: TEXT, formatter: () => "249" },
          },
        },
      },
      labels: ["Apples", "Oranges", "Bananas", "Berries"],
    },
    series: [44, 55, 67, 83],
  },
];
