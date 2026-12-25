import React from "react";
import Chart from "react-apexcharts";
import type { ApexOptions } from "apexcharts";

const FloorOccupancyChart: React.FC = () => {
  const series = [9, 6, 3];

  const getCssVar = (name: string, fallback: string) => {
    if (typeof window === "undefined") {
      return fallback;
    }

    return (
      getComputedStyle(document.documentElement)
        .getPropertyValue(name)
        .trim() || fallback
    );
  };

  const options: ApexOptions = {
    chart: {
      type: "donut",
      height: 130,
      width: 130,
    },

    labels: ["Occupied", "Free", "Reserved"],

    colors: [
      getCssVar("--color-danger-500", "#EF4444"),
      getCssVar("--color-success-500", "#22C55E"),
      getCssVar("--color-warning-500", "#F59E0B"),
    ],

    dataLabels: {
      enabled: false,
    },

    legend: {
      show: false,
    },

    stroke: {
      width: 2,
    },

    plotOptions: {
      pie: {
        donut: {
          size: "68%",

          labels: {
            show: true,

            total: {
              show: true,
              label: "Tables",
              fontSize: "10.5px",
            },
          },
        },
      },
    },
  };

  return (
    <Chart
      options={options}
      series={series}
      type="donut"
      height={130}
      width={130}
    />
  );
};

export default FloorOccupancyChart;