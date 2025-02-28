import React from "react";
import Chart from "react-apexcharts";
import { data } from "../nuclear"; // Adjust this path as necessary
import SEO from "./SEO";

const Data2ReactorCountryVoltageData = ({
  desc,
  fontSize,
  legend = false,
  height = 350,
}) => {
  // Prepare the capacity data by stripping non-numeric characters and converting to integers
  const capacityData = data.total_operable_reactor_net_capacity_top_10.map(
    (country) => parseInt(country.capacity.replace(/[^\d]/g, ""))
  );

  // Prepare chart data
  const chartData = {
    labels: data.total_operable_reactor_net_capacity_top_10.map(
      (country) => country.country
    ),
    series: [
      {
        name: "Net Capacity (MWe)",
        data: capacityData, // Capacity data
      },
    ],
  };

  // Chart options for horizontal bar chart
  const chartOptions = {
    chart: {
      type: "bar", // Set chart type to horizontal bar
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
        horizontal: true, // Display bars horizontally
        barHeight: "80%", // Adjust bar height if needed
      },
    },
    xaxis: {
      categories: chartData.labels,
      labels: {
        style: {
          colors: "#494949a1", // X-axis label color
          fontSize: fontSize, // Dynamic font size for labels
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
        formatter: (value) => `${value} MWe`, // Custom y-axis formatting
      },
    },
    colors: ["#1DBF8D"], // Bar color
    dataLabels: {
      enabled: false, // Disable data labels on bars
    },
  };

  return (
    <div className="p- bg-green/0 border-date/20 rounded-md">
      <SEO
        title="Reactor Net Capacity | Global Nuclear Power Output & Trends"
        description="Explore global reactor net capacity data, detailing nuclear power output and its role in energy markets. Analyze capacity trends and their impact on uranium demand."
        keywords="Reactor net capacity, Nuclear power output, Global energy capacity, Uranium demand, Nuclear energy trends, Reactor performance data, Power generation insights"
        path="/reactor-country-voltage"
      />

      {/* Responsive chart container */}
      <div className="-ml-8 mr-6 border-[#373535] rounded-md mt-">
        <Chart
          options={chartOptions}
          series={chartData.series}
          type="bar"
          height={height} // Adjust height as necessary
        />
      </div>
      <div>
        <h1 className="font-medium text-black1/90 text-start text-[15px] md:text-[20px] mt-4">
          ⁠Reactor Net Capacity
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
        <p className="mt-1.5 text-black1/70 text-sm">{desc}</p>
      </div>
    </div>
  );
};

export default Data2ReactorCountryVoltageData;
