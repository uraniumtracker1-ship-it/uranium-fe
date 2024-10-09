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
      borderColor: "#2727274b",
    },
    title: {
      align: "left",
      style: {
        color: "#9ca3afa2", // Title color
      },
    },
    plotOptions: {
      bar: {
        horizontal: false,
        borderRadius: 2,
        dataLabels: {
          position:'top',
          enabled: false, // Ensure data labels are disabled
          
        },
      },
    },
    xaxis: {
      categories: chartData.labels,
      labels: {
        style: {
          colors: "#9ca3afa2", // X-axis labels color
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
          colors: "#9ca3afa2", // Y-axis labels color
        },
      },
      min: 0, // Ensure the y-axis starts from 0
    },
    legend: {
      show:false,
    },
    tooltip: {
      enabled: true, // Enable tooltips
      theme: "dark", // Tooltip theme
      style: {
        fontSize: "12px", // Tooltip font size
        color: "#9ca3afa2", // Tooltip text color
      },
      x: {
        show: true, // Show x value
      },
      y: {
        formatter: (value) => `${value}`, // Custom format for y-axis values
      },
    },
    colors: ["#1DBF8D"], // Bar color
  };

  return (
    <div className="bg-zinc-800/4 borde border-[#373535] rounded-lg shadow-md p- px-">
      <div className="-ml-[16px] pr-2">
        {/* ApexCharts Bar Chart */}
        <Chart
          options={chartOptions}
          series={chartData.series}
          type="bar"
          height={260}
        />
      </div>

      <h1 className="font-medium text-white/60 text-start text-[14px] lg:text-[16px] mt-2">
        Most Recent Grid Connections
      </h1>
      <p className="mt-1 font-light text-white/70 text-sm">
        source:{" "}
        <a
          target="_blank"
          className="text-white/50 hover:text-lime2 transition-all duration-200"
          href="https://world-nuclear.org/"
        >
          world-nuclear.org
        </a>
      </p>
    </div>
  );
};

export default Data2ReactorMostRecentGridConnection;
