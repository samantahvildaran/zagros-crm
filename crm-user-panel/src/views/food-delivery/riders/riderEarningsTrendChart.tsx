import React from "react";
import Chart from "react-apexcharts";
import type { ApexOptions } from "apexcharts";
import { useChartPalette } from "../../../hooks/useChartPalette";

const RiderEarningsTrendChartModal: React.FC = () => {
  const c = useChartPalette();
  const series = [
    {
      name: "Earnings",
      data: [98, 82, 88, 118, 108, 132, 116.6],
    },
  ];

  const options: ApexOptions = {
    chart: {
      type: "area",
      height: 140,
      toolbar: {
        show: false,
      },
      fontFamily: "inherit",
    },

    xaxis: {
      categories: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
      labels: {
        style: {
          colors: c.subtleText,
          fontSize: "10px",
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
      show: false,
    },

    grid: {
      show: false,
      padding: {
        left: 10,
        right: 10,
        top: -10,
        bottom: 0,
      },
    },

    stroke: {
      curve: "smooth",
      width: 2.5,
    },

    colors: [c.primary500], // success

    fill: {
      type: "gradient",
      gradient: {
        shadeIntensity: 1,
        opacityFrom: 0.3,
        opacityTo: 0,
        stops: [0, 100],
      },
    },

    dataLabels: {
      enabled: false,
    },

    tooltip: {
      theme: "dark",
      y: {
        formatter: (value) => `$${value.toFixed(2)}`,
      },
    },

    markers: {
      size: 0,
    },
  };

  return (
    <Chart
      options={options}
      series={series}
      type="area"
      height={140}
    />
  );
};

export default RiderEarningsTrendChartModal;