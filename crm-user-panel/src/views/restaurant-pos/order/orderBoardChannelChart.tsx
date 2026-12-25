import React from "react";
import Chart from "react-apexcharts";
import type { ApexOptions } from "apexcharts";

const OrderBoardChannelChart: React.FC = () => {
  const series = [14, 6, 4];

  const options: ApexOptions = {
    chart: {
      type: "donut",
      height: 220,
    },

    labels: ["Dine-in", "Takeaway", "Online"],

    colors: ["#24997C", "#E8A33D", "#3E7CE0"],

    legend: {
      position: "bottom",
      fontSize: "11.5px",
    },

    dataLabels: {
      enabled: false,
    },

    plotOptions: {
      pie: {
        donut: {
          size: "68%",
          labels: {
            show: true,

            total: {
              show: true,
              label: "Active",
              fontSize: "11px",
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
      height={220}
    />
  );
};

export default OrderBoardChannelChart;