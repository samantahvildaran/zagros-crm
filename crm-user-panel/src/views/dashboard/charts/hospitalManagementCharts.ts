import type { ApexOptions } from "apexcharts";

// Charts for the Hospital Management dashboard.

type ChartSeries = NonNullable<ApexOptions["series"]>;

// Blood bank stock level by blood type (%); types under 30% are flagged red.
const bloodStock = [82, 24, 58, 41, 67, 15, 90, 33];

export const bloodBankSeries: ChartSeries = [{ name: "Stock level", data: bloodStock }];

export const bloodBankOptions: ApexOptions = {
  chart: { type: "bar", toolbar: { show: false } },
  xaxis: {
    categories: ["O+", "O-", "A+", "A-", "B+", "B-", "AB+", "AB-"],
    labels: { style: { colors: "#98A29B", fontSize: "10px" } },
    axisBorder: { show: false },
    axisTicks: { show: false },
  },
  yaxis: { show: false, max: 100 },
  grid: { show: false, padding: { left: 0, right: 0, top: -10, bottom: 0 } },
  plotOptions: { bar: { columnWidth: "55%", borderRadius: 3, distributed: true, dataLabels: { position: "top" } } },
  colors: bloodStock.map((level) => (level < 30 ? "#D0504C" : "#DC9A2C")),
  legend: { show: false },
  dataLabels: {
    enabled: true,
    offsetY: -18,
    style: { fontSize: "9.5px", colors: ["#5A625C"] },
    formatter: (value) => `${value}%`,
  },
  tooltip: { theme: "dark", y: { formatter: (value) => `${value}% in stock` } },
};
