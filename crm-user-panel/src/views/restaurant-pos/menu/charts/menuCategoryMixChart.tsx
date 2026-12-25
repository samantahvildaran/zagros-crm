import React from "react";
import Chart from "react-apexcharts";
import type { ApexOptions } from "apexcharts";

const MenuCategoryMixChart: React.FC = () => {
  const series = [8, 14, 7, 9, 10];
const accent = "#7F24E3";
const primary = "#24997C";
const warning = "#E8A33D";
const danger = "#E41F07";
const info = "#3E7CE0";
  const options: ApexOptions = {
    chart: {
      type: "donut",
      height: 220,
    },

    labels: [
      "Starters",
      "Mains",
      "Sides",
      "Desserts",
      "Beverages",
    ],

    colors: [
      accent,
      primary,
      warning,
      danger,
      info,
    ],

    legend: {
      position: "bottom",
      fontSize: "11px",

      markers: {
        size: 6,
      },
    },

    dataLabels: {
      enabled: false,
    },

    stroke: {
      width: 1,
      colors: ["var(--surface-raised)"],
    },

    plotOptions: {
      pie: {
        donut: {
          size: "68%",

          labels: {
            show: true,

            total: {
              show: true,
              label: "Items",
              fontSize: "11px",
              formatter: () => "48",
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

export default MenuCategoryMixChart;