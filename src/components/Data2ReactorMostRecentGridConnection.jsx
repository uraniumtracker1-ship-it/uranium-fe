import React from "react";
import Chart from "react-apexcharts";

const Data2ReactorMostRecentGridConnection = ({ data }) => {
  // Prepare chart data
  const chartData = {
    labels: data.Most_Recent_Grid_Connections.map(
      (connection) => connection.Reactor_Name
    ), // Reactor names
    series: [
      {
        name: "Net Capacity (MWe)",
        data: data.Most_Recent_Grid_Connections.map((connection) =>
          parseInt(connection.Net_Capacity_MWe)
        ), // Net Capacity
      },
    ],
  };

  // Chart options
  const chartOptions = {
    chart: {
      type: "bar",
      height: "100%",
      toolbar: {
        show: false,
      },
      zoom: {
        enabled: false,
      },
    },
    grid: {
      borderColor: "#ffffff14",
    },
    title: {
      align: "left",
      style: {
        color: "#ffffff7e", // Title color
      },
    },
    plotOptions: {
      bar: {
        horizontal: false,
        borderRadius: 4,
        dataLabels: {
          enabled: false, // Ensure data labels are disabled
        },
      },
    },
    xaxis: {
      categories: chartData.labels,
      labels: {
        style: {
          colors: "white", // X-axis labels color
          fontSize: 10,
        },
      },
    },
    yaxis: {
      title: {
        text: undefined,
      },
      labels: {
        style: {
          colors: "white", // Y-axis labels color
        },
      },
      min: 0, // Ensure the y-axis starts from 0
    },
    legend: {
      position: "top",
      horizontalAlign: "center",
      labels: {
        colors: "white", // Legend text color
      },
    },
    tooltip: {
      enabled: true, // Enable tooltips
      theme: "dark", // Tooltip theme
      style: {
        fontSize: "12px", // Tooltip font size
        color: "white", // Tooltip text color
      },
      x: {
        show: true, // Show x value
      },
      y: {
        formatter: (value) => `${value}`, // Custom format for y-axis values
      },
    },
    colors: ["#9966FF"], // Bar color
  };

  return (
    <div className="border border-[#373535] rounded-lg shadow-md p-5 px-7">
      <div className="py-1 h-auto sm:h-[400px] w-full">
        {/* ApexCharts Bar Chart */}
        <Chart
          options={chartOptions}
          series={chartData.series}
          type="bar"
          height="100%"
        />
      </div>

      <h1 className="font-medium text-white/60 text-center text-md py-1">
        Most Recent Grid Connections
      </h1>
    </div>
  );
};

export default Data2ReactorMostRecentGridConnection;
