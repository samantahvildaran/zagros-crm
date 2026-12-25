import React from "react";
import Chart from "react-apexcharts";
import type { ApexOptions } from "apexcharts";
const primary = "#24997C";
const RestaurantRevenueChart: React.FC = () => {
  const series = [
    {
      name: "Revenue",
      data: [4820, 5140, 4960, 5480, 6120, 6740, 4980],
    },
  ];

  const options: ApexOptions = {
    chart: {
      type: "bar",
      height: 220,
      toolbar: {
        show: false,
      },
      fontFamily: "inherit",
    },

    xaxis: {
      categories: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    },

    plotOptions: {
      bar: {
        borderRadius: 4,
        columnWidth: "48%",
      },
    },

    colors: [primary],

    dataLabels: {
      enabled: false,
    },

    grid: {
      borderColor: "#E8E9EC",
    },

    tooltip: {
      y: {
        formatter: (value) => `$${value.toLocaleString()}`,
      },
    },
  };

  return (
    <Chart
      options={options}
      series={series}
      type="bar"
      height={220}
    />
  );
};

export default RestaurantRevenueChart;