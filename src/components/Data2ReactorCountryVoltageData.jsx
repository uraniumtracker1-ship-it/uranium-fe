import React from "react";
import Chart from "react-apexcharts";

const Data2ReactorCountryVoltageData = ({ data }) => {
  // Prepare the voltage data by stripping non-numeric characters and converting to integers
  const voltageData = data.Country_Voltage_Data.map((country) =>
    parseInt(country.Voltage.replace(/[^\d]/g, ""))
  );

  // Prepare chart data
  const chartData = {
    labels: data.Country_Voltage_Data.map((country) => country.Country), // Country names
    series: [
      {
        // name: "Net Capacity (MWe)",
        data: voltageData, // Voltage (Net Capacity)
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
    plotOptions: {
      bar: {
        horizontal: true, // Display bars horizontally
        barHeight: "80%", // Adjust bar height if needed
        // borderRadius: 2,
        // columnWidth: "76%",
      },
    },
   
    xaxis: {
      categories: chartData.labels,
      labels: {
        style: {
          colors: "#9ca3afa2", // X-axis label color
          fontSize: "2px", // Font size
        },
      },
      axisBorder: {
        show: true,
        color: "#9ca3af2e", // Change this to the desired color for the X-axis line
      },
      axisTicks: {
        show: true,
        color: "#9ca3af2e", // Change this to the desired color for the tick marks
      },
    },
    yaxis: {
      labels: {
        style: {
          colors: "#9ca3afa2", // Y-axis label color
          fontSize: "10px", // Font size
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
        formatter: (value) => `${value} MWe`, // Custom y-axis formatting
      },
    },
    colors: ["#1DBF8D"], // Bar color
    dataLabels: {
      enabled: false, // Disable data labels on bars
    },
  };

  return (
    <div className="bg-zinc-800/4 borde border-[#373535] rounded-lg shadow-md p- px-">
      {/* Responsive chart container */}
      <div className="-ml-[16px] pr-2">
        <Chart
          options={chartOptions}
          series={chartData.series}
          type="bar"
          height={257} // Adjust height as necessary
        />
      </div>

      <h1 className="font-medium text-white/60 text-start text-[14px] lg:text-[16px] mt-2">
        Total Operable Reactor Net Capacity (Top 10)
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

export default Data2ReactorCountryVoltageData;
