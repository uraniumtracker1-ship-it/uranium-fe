import React from "react";
import ReactApexChart from "react-apexcharts";

const UraniumZigzagChart = ({ data }) => {
  const years = Object.keys(data.data_points_summary);
  const startPrices = years.map(
    (year) => data.data_points_summary[year].start_price
  );

  const options = {
    chart: {
      type: "line",
      height: 350,
      background: "#", // Dark background
      toolbar: {
        show: false, // Disable the hamburger menu
      },
      zoom: {
        enabled: false, // Disable zooming when scrolling
      },
    },
    legend: {
      show: false, // Hide the legend for line chart
    },
    title: {
      align: "center",
      style: {
        fontSize: "12",
        fontWeight: "500",
        color: "#ffffff50", // White title for contrast
      },
    },
    xaxis: {
      categories: years,
      labels: {
        style: {
          colors: "#9ca3af4a", // Light gray for labels
        },
      },
      axisBorder: {
        show: true,
        color: "#9ca3af4a", // X-axis line color
      },
      axisTicks: {
        show: true,
        color: "#9ca3af4a", // Tick marks color
      },
    },
    yaxis: {
      title: {
        style: {
          color: "#9CA3AF",
        },
      },
      labels: {
        style: {
          colors: "#9ca3af4a",
        },
      },
    },
    grid: {
      borderColor: "#2727274b", // Subtle grid lines
    },
    tooltip: {
      theme: "dark", // Dark-themed tooltip
      style: {
        fontSize: "12px", // Font size for tooltip
      },
      fillSeriesColor: false, // Avoid default tooltip color
      onDatasetHover: {
        highlightDataSeries: false, // Disable highlight
      },
      marker: {
        show: true, // Show marker on hover
      },
      background: "#1c1b1b", // Custom tooltip background color
      borderColor: "#333333", // Custom border color to match background
      dropShadow: {
        enabled: false, // Remove shadow effect from the tooltip
      },
      x: {
        formatter: (value) => `Year: ${value}`, // Custom formatter for X value
      },
      y: {
        formatter: (value) => `Start Price: $${value}`, // Custom formatter for Y value
      },
    },
    stroke: {
      curve: "straight", // Smooth curve for line
      width: 2, // Line width
      colors: ["#13b6bf"], // Color for the line
    },
  };

  const series = [
    {
      name: "Start Price",
      data: startPrices,
    },
  ];

  return (
    <div className="bg-zinc-800/4 borde border-[#373535] rounded-lg shadow-md p- px-">
      <div className="rounded-md -ml-[16px] pr-2">
        <ReactApexChart
          options={options}
          series={series}
          type="line"
          height={240}
        />
      </div>
      <h1 className="font-medium text-white text-lg lg:text-xl mt-2">
        Uranium Spot Prices
      </h1>
      <p className="text-gray-400 text-sm mt-2">
        A long-term time series of the uranium price in various currencies.{" "}
        <br />
        <span className="text-[12px] text-white/50">
          {data.x_axis.date_range.start_date} -{" "}
          {data.x_axis.date_range.end_date}
        </span>
      </p>
    </div>
  );
};

export default UraniumZigzagChart;
