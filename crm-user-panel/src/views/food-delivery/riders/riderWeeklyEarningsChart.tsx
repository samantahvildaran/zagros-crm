import React from "react";
import Chart from "react-apexcharts";
import type { ApexOptions } from "apexcharts";
import { useChartPalette } from "../../../hooks/useChartPalette";

const RiderWeeklyEarningsChart: React.FC = () => {
  const c = useChartPalette();
  const series = [
    {
      name: "Earnings",
      data: [54.2, 68.9, 40.1, 75.4, 60.0, 82.3, 94.3],
    },
  ];

  const options: ApexOptions = {
    chart: {
      type: "bar",
      height: 130,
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
        left: 0,
        right: 0,
        top: -10,
        bottom: 0,
      },
    },

    plotOptions: {
      bar: {
        columnWidth: "45%",
        borderRadius: 3,
        distributed: true,
      },
    },

    colors: [
      c.neutral300,
      c.neutral300,
      c.neutral300,
      c.neutral300,
      c.neutral300,
      c.neutral300,
      c.primary500, // primary2
    ],

    legend: {
      show: false,
    },

    dataLabels: {
      enabled: false,
    },

    tooltip: {
      y: {
        formatter: (value) => `$${value.toFixed(2)}`,
      },
    },
  };

  return (
    <Chart
      options={options}
      series={series}
      type="bar"
      height={130}
    />
  );
};

export default RiderWeeklyEarningsChart;