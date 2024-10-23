import React from "react";
import Chart from "react-apexcharts";
import { data } from "../nuclear";

const Data2ReactorGlobalNuclearGeneration = () => {
  // Prepare the generation data
  const generationData = data.global_nuclear_generation_by_year.map(
    (entry) => entry.generation
  );

  // Prepare chart data
  const chartData = {
    labels: data.global_nuclear_generation_by_year.map((entry) => entry.year),
    series: [
      {
        name: "Global Nuclear Generation (TWh)",
        data: generationData,
      },
    ],
  };

  // Chart options for vertical bar chart
  const chartOptions = {
    chart: {
      type: "bar", // Set chart type to vertical bar
      height: "100%",
      toolbar: {
        show: false,
      },
    },
    plotOptions: {
      bar: {
        horizontal: false, // Display bars vertically
        columnWidth: "70%", // Adjust column width if needed
      },
    },
    xaxis: {
      categories: chartData.labels,
      labels: {
        style: {
          colors: "#9ca3afa2", // X-axis label color
          fontSize: "12px", // Font size
        },
      },
      axisBorder: {
        show: false,
        color: "#9ca3af18", // Change this to the desired color for the X-axis line
      },
      axisTicks: {
        show: true,
        color: "#9ca3af18", // Change this to the desired color for the tick marks
      },
    },
    yaxis: {
      labels: {
        style: {
          colors: "#9ca3afa2", // Y-axis label color
          fontSize: "12px", // Font size
        },
      },
    },
    grid: {
      borderColor: "#2727274b", // Grid line color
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
        formatter: (value) => `${value} TWh`, // Custom y-axis formatting
      },
    },
    colors: ["#1DBF8D"], // Bar color
    dataLabels: {
      enabled: false, // Disable data labels on bars
    },
  };

  return (
    <div className="bg-zinc-800/4">
      <h1 className="font-medium text-white/80 text-start text-[15px] md:text-[20px] mt-2">
        Global Nuclear Generation by Year
      </h1>
      <p className="mt-1 font-light text-white/70 text-sm">
        source:{" "}
        <a
          target="_blank"
          className="text-white/50 hover:text-lime2 transition-all duration-200"
          href="https://world-nuclear.org/"
          rel="noreferrer"
        >
          world-nuclear.org
        </a>
      </p>
      {/* Responsive chart container */}
      <div className="p- bg- borde border-[#373535] rounded-md mt-2">
        <Chart
          options={chartOptions}
          series={chartData.series}
          type="bar"
          height={380} // Adjust height as necessary
        />
      </div>
    </div>
  );
};

export default Data2ReactorGlobalNuclearGeneration;
