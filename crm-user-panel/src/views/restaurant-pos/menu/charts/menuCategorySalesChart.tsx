import React from "react";
import Chart from "react-apexcharts";
import type { ApexOptions } from "apexcharts";
import { useChartPalette } from "../../../../hooks/useChartPalette";

const MenuCategorySalesChart: React.FC = () => {
  const c = useChartPalette();
  const series = [
    {
      name: "Items Sold",
      data: [352, 588, 276, 352, 470],
    },
  ];

  const options: ApexOptions = {
    chart: {
      type: "bar",
      height: 240,
      toolbar: {
        show: false,
      },
    },

    xaxis: {
      categories: [
        "Starters",
        "Mains",
        "Sides",
        "Desserts",
        "Beverages",
      ],

      labels: {
        style: {
          fontSize: "11px",
        },
      },

      axisBorder: {
        show: false,
      },

      axisTicks: {
        show: false,
      },
    },

    yaxis: {
      labels: {
        style: {
          fontSize: "11px",
        },
      },
    },

    colors: [c.primary],

    plotOptions: {
      bar: {
        borderRadius: 5,
        columnWidth: "45%",
      },
    },

    dataLabels: {
      enabled: false,
    },

    grid: {
      borderColor: "var(--border-subtle)",
      strokeDashArray: 3,
    },
  };

  return (
    <Chart
      options={options}
      series={series}
      type="bar"
      height={240}
    />
  );
};

export default MenuCategorySalesChart;