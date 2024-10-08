import React, { useState } from "react";
import Chart from "react-apexcharts";

const ETFCombineChart = ({ data }) => {
  if (
    !data ||
    !data[0] ||
    !data[0].three_year_returns ||
    !data[0].intraday_returns
  ) {
    // Display a message when data is missing or invalid
    return <div className="text-center text-gray-300">Data not available.</div>;
  }

  const [chartOptions, setChartOptions] = useState({
    chart: {
      type: "area",
      background: "#", // Dark background
      toolbar: {
        show: false,
        tools: {
          zoom: true,
          pan: true,
          reset: true,
        },
      },
      zoom: {
        enabled: false,
      },
    },
    colors: ["#00E396", "#0090FF", "#FEB019", "#FF4560"],
    theme: {
      mode: "dark",
    },
    stroke: {
      curve: "smooth",
      width: 2,
    },
    xaxis: {
      type: "datetime",
      labels: {
        style: {
          colors: "#9ca3af87",
        },
      },
      axisBorder: {
        show: true,
        color: "#9ca3af46", // Desired color for the X-axis line
      },
      axisTicks: {
        show: true,
        color: "#9ca3af46", // Desired color for the tick marks
      },
    },
    yaxis: {
      labels: {
        style: {
          colors: "#9ca3af87",
        },
        formatter: (value) => value.toFixed(2), // Format Y-axis labels to 2 decimal places
      },
    },
    grid: {
      borderColor: "#35353569", // Subtle dark grid lines
    },
    tooltip: {
      theme: "dark",
    },
    legend: {
      labels: {
        colors: "#9ca3af87",
      },
    },
    dataLabels: {
      enabled: false,
    },
  });

  const chartSeries = [
    {
      name: "URA - 3Y",
      data: data[0].three_year_returns.URA.map((item) => ({
        x: new Date(item.date).getTime(),
        y: item.return,
      })),
    },
    {
      name: "URNJ - 3Y",
      data: data[0].three_year_returns.URNJ.map((item) => ({
        x: new Date(item.date).getTime(),
        y: item.return,
      })),
    },
    {
      name: "URNM - 3Y",
      data: data[0].three_year_returns.URNM.map((item) => ({
        x: new Date(item.date).getTime(),
        y: item.return,
      })),
    },
    {
      name: "HURA.TO - 3Y",
      data: data[0].three_year_returns["HURA.TO"].map((item) => ({
        x: new Date(item.date).getTime(),
        y: item.return,
      })),
    },
    {
      name: "URA - Intraday",
      data: [
        {
          x: new Date(data[0].intraday_returns.URA.date).getTime(),
          y: data[0].intraday_returns.URA.return,
        },
      ],
    },
    {
      name: "URNJ - Intraday",
      data: [
        {
          x: new Date(data[0].intraday_returns.URNJ.date).getTime(),
          y: data[0].intraday_returns.URNJ.return,
        },
      ],
    },
    {
      name: "URNM - Intraday",
      data: [
        {
          x: new Date(data[0].intraday_returns.URNM.date).getTime(),
          y: data[0].intraday_returns.URNM.return,
        },
      ],
    },
    {
      name: "HURA.TO - Intraday",
      data: [
        {
          x: new Date(data[0].intraday_returns["HURA.TO"].date).getTime(),
          y: data[0].intraday_returns["HURA.TO"].return,
        },
      ],
    },
  ];

  return (
    <div className="borde border-[#373535] rounded-lg shadow-md p-">
      <Chart
        options={chartOptions}
        series={chartSeries}
        type="area"
        height={370}
      />
    </div>
  );
};

export default ETFCombineChart;
