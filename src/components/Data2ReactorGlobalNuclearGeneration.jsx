import React from "react";
import Chart from "react-apexcharts";
import { data } from "../nuclear";
import SEO from "./SEO";

const Data2ReactorGlobalNuclearGeneration = ({
  desc,
  fontSize,
  legend = false,
  height = 370,
}) => {
  // Debug: Check if data is available
  console.log("Nuclear data:", data);
  console.log("Global nuclear generation data:", data.global_nuclear_generation_by_year);

  // Check if data exists
  if (!data || !data.global_nuclear_generation_by_year || data.global_nuclear_generation_by_year.length === 0) {
    return (
      <div className="p- bg-green/0 border-date/20 rounded-md">
        <h1 className="font-medium text-black1/90 text-start text-[15px] md:text-[20px] mb-2">
          Global Nuclear Generation
        </h1>
        <p className="mt-1 font-medium text-date text-sm">
          Source:{" "}
          <a
            target="_blank"
            className="text-date hover:text-green2 transition-all duration-200"
            href="https://world-nuclear.org/"
            rel="noreferrer"
          >
            world-nuclear.org
          </a>
        </p>
        <p className="mt-1.5 mb-4 text-black1/70 text-sm">{desc}</p>
        <div className="p-4 text-center text-gray-500">
          Data not available - Check console for debugging info
        </div>
      </div>
    );
  }

  // Prepare the generation data
  const generationData = data.global_nuclear_generation_by_year.map(
    (entry) => entry.generation
  );

  // Prepare the years for x-axis
  const years = data.global_nuclear_generation_by_year.map((entry) => entry.year);

  console.log("Generation data:", generationData);
  console.log("Years:", years);

  // Chart options for vertical bar chart
  const chartOptions = {
    chart: {
      type: "bar", // Set chart type to vertical bar
      height: "100%",
      toolbar: {
        show: false,
      },
    },
    legend: {
      show: legend,
    },
    plotOptions: {
      bar: {
        horizontal: false, // Display bars vertically
        columnWidth: "70%", // Adjust column width if needed
      },
    },
    xaxis: {
      categories: years, // Use the years array directly
      labels: {
        style: {
          colors: "#494949a1", // X-axis label color
          fontSize: fontSize, // Dynamic font size for labels
        },
        rotateAlways: true,
        rotate: -90,
      },
      axisBorder: {
        show: false,
        color: "#494949a1", // Change this to the desired color for the X-axis line
      },
      axisTicks: {
        show: true,
        color: "#f0eded9f", // Change this to the desired color for the tick marks
      },
    },
    yaxis: {
      labels: {
        style: {
          colors: "#494949a1", // Y-axis label color
          fontSize: fontSize, // Dynamic font size for labels
        },
      },
    },
    grid: {
      borderColor: "#3333333e", // Grid line color
    },
    tooltip: {
      enabled: true, // Enable tooltips
      theme: "light", // Tooltip theme
      style: {
        fontSize: "12px", // Tooltip font size
        color: "#494949a1", // Tooltip text color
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

  // Chart series data
  const chartSeries = [
    {
      name: "Global Nuclear Generation (TWh)",
      data: generationData,
    },
  ];

  console.log("Chart options:", chartOptions);
  console.log("Chart series:", chartSeries);

  return (
    <div className="p- bg-green/0 border-date/20 rounded-md">
      <h1 className="font-medium text-black1/90 text-start text-[15px] md:text-[20px] mb-2">
        Global Nuclear Generation
      </h1>
      <p className="mt-1 font-medium text-date text-sm">
        Source:{" "}
        <a
          target="_blank"
          className="text-date hover:text-green2 transition-all duration-200"
          href="https://world-nuclear.org/"
          rel="noreferrer"
        >
          world-nuclear.org
        </a>
      </p>
      <p className="mt-1.5 mb-4 text-black1/70 text-sm">{desc}</p>
      {/* Responsive chart container */}
      <div className="-ml-7 mr-2 rounded-md mt-">
        <Chart
          options={chartOptions}
          series={chartSeries}
          type="bar"
          height={height} // Adjust height as necessary
        />
      </div>
    </div>
  );
};

export default Data2ReactorGlobalNuclearGeneration;
