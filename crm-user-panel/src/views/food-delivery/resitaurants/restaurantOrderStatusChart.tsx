import React from "react";
import Chart from "react-apexcharts";
import type { ApexOptions } from "apexcharts";
import { useChartPalette } from "../../../hooks/useChartPalette";

const RestaurantOrderStatusChart: React.FC = () => {
  const c = useChartPalette();
  const series = [72, 11, 3];

  const options: ApexOptions = {
    chart: {
      type: "donut",
      height: 130,
      width: 130,
    },

    labels: ["Delivered", "Preparing", "Cancelled"],

    colors: [
      c.success,
      c.warning,
      c.danger, // --color-danger-500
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
              label: "Total",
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

export default RestaurantOrderStatusChart;