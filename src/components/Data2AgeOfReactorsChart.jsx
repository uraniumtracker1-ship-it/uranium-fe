import React from "react";
import Chart from "react-apexcharts";

const Data2AgeOfReactorsChart = () => {
  // Data and options for the chart
  const data = {
    labels: Array.from({ length: 53 }, (_, i) => i + 1), // Age of reactors (1 to 53 years)
    series: [
      {
        name: "Capacity Factor (%)",
        data: [
          80, 82, 84, 83, 85, 86, 88, 87, 89, 90, 87, 85, 83, 82, 80, 82, 81,
          78, 79, 76, 75, 73, 74, 77, 78, 81, 82, 84, 85, 87, 88, 89, 90, 91,
          92, 93, 94, 95, 96, 97, 98, 96, 94, 93, 92, 90, 91, 92, 93, 94, 95,
          96, 94,
        ], // Sample data (capacity factor)
      },
    ],
  };

  const options = {
    chart: {
      type: "line", // Specify the chart type
      background: "#", // Dark background
      toolbar: {
        show: false, // Hide toolbar
      },
      zoom: {
        enabled: false, // Disable zooming
      },
    },
    stroke: {
      curve: "straight", // Smooth curve for wave effect
      width: 2, // Line width
    },
    colors: ["#1DBF8D"], // Line color
    title: {
      text: "Mean Capacity Factor 2019-2023 by Age of Reactor",
      align: "center", // Align the title to center
      margin: 10, // Margin between chart and title
      style: {
        color: "#9ca3afa2", // Title color
        fontSize: "13px", // Title font size
        fontWeight: 300,
      },
    },
    xaxis: {
      categories: data.labels,
      title: {
        text: "Age of Reactor (years)",
        style: {
          color: "#9ca3afa2", // X-axis title color
          fontSize: 12,
          fontWeight: 200,
        },
      },
      axisBorder: {
        show: true,
        color: "#9ca3afa2", // Change this to the desired color for the X-axis line
      },
      axisTicks: {
        show: true,
        color: "#9ca3afa2", // Change this to the desired color for the tick marks
      },
      labels: {
        style: {
          colors: "#9ca3afa2", // X-axis labels color
        },
      },
      grid: {
        color: "#2727274b", // Gridline color
      },
    },
    yaxis: {
      title: {
        text: "Capacity Factor (%)",
        style: {
          color: "#9ca3afa2", // Y-axis title color
          fontSize: 12,
          fontWeight: 200,
        },
      },
      labels: {
        style: {
          colors: "#9ca3afa2", // Y-axis labels color
        },
      },
      grid: {
        color: "rgba(255, 255, 255, 0.1)", // Gridline color
      },
      min: 0, // Start y-axis at 0
      max: 100, // Set max y-axis value
    },
    tooltip: {
      theme: "dark", // Tooltip theme
      y: {
        formatter: (value) => `${value}%`, // Tooltip format
      },
    },
    grid: {
      borderColor: "#2727274b", // Grid line color
    },
  };
  return (
    <div>
      <div
        className="border border-[#373535] rounded-lg shadow-md p-7 px-7 mt-8"
        style={{ height: "400px" }}
      >
        <Chart
          options={options}
          series={data.series}
          type="line"
          height="100%" // Full height
        />
      </div>
    </div>
  );
};

export default Data2AgeOfReactorsChart;
