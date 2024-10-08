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
        name: "Net Capacity (MWe)",
        data: voltageData, // Voltage (Net Capacity)
      },
    ],
  };

  // Chart options
  const chartOptions = {
    chart: {
      type: "line", // Set chart type to line
      height: "100%",
      toolbar: {
        show: false,
      },
      zoom: {
        enabled: false,
      },
    },
    grid: {
      borderColor: "#2727274b", // Grid line color
    },
    stroke: {
      curve: "smooth", // Smooth curve for better visual flow
      width: 2, // Line width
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
        show: true,
        color: "#9ca3af4a", // Change this to the desired color for the X-axis line
      },
      axisTicks: {
        show: true,
        color: "#9ca3af4a", // Change this to the desired color for the tick marks
      },
    },
    yaxis: {
      labels: {
        style: {
          colors: "#9ca3afa2", // Y-axis label color
          fontSize: "10px", // Font size
        },
      },
      min: 0, // Y-axis minimum value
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
        formatter: (value) => `${value}`, // Custom y-axis formatting
      },
      marker: {
        show: false, // No marker on tooltip
      },
      // Custom tooltip background
      background: {
        color: "#", // Dark background color for tooltip
      },
    },
    colors: ["#1DBF8D"], // Line color
    dataLabels: {
      enabled: false, // Disable data labels on the line
    },
    markers: {
      size: 0, // No markers on the line
    },
  };

  return (
    <div className="bg-zinc-800/4 borde border-[#373535] rounded-lg shadow-md p- px-">
      {/* Responsive chart container */}
      <div className="-ml-[16px] pr-2">
        <Chart
          options={chartOptions}
          series={chartData.series}
          type="line"
          height={260}
        />
      </div>

      <h1 className="font-medium text-white/60 text-center text-[14px] lg:text-[16px] mt-2">
        Total Operable Reactor Net Capacity (Top 10)
      </h1>
    </div>
  );
};

export default Data2ReactorCountryVoltageData;
