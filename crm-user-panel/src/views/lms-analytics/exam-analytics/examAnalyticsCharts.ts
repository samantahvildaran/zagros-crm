import type { ApexOptions } from "apexcharts";

type ChartSeries = NonNullable<ApexOptions["series"]>;

// Score distribution for the exam analytics page (students per score band).
const scoreDistribution = [2, 5, 12, 15];

export const scoreDistributionSeries: ChartSeries = [{ name: "Students", data: scoreDistribution }];

export const scoreDistributionOptions: ApexOptions = {
  chart: { type: "bar", height: 240, toolbar: { show: false } },
  xaxis: { categories: ["0-59", "60-69", "70-84", "85-100"] },
  plotOptions: { bar: { borderRadius: 4, columnWidth: "45%", distributed: true } },
  colors: ["#D0504C", "#DC9A2C", "#24997C", "#16814D"],
  legend: { show: false },
  dataLabels: { enabled: false },
  grid: { borderColor: "#E8E9EC" },
};
