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
      borderColor: "#ffffff14", // Grid line color
    },
    stroke: {
      curve: "smooth", // Smooth curve for better visual flow
      width: 2, // Line width
    },
    xaxis: {
      categories: chartData.labels,
      labels: {
        style: {
          colors: "white", // X-axis label color
          fontSize: "10px", // Font size
        },
      },
    },
    yaxis: {
      labels: {
        style: {
          colors: "white", // Y-axis label color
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
        color: "white", // Tooltip text color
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
        color: "#333", // Dark background color for tooltip
      },
    },
    colors: ["#9966FF"], // Line color
    dataLabels: {
      enabled: false, // Disable data labels on the line
    },
    markers: {
      size: 0, // No markers on the line
    },
  };

  return (
    <div className="border border-[#373535] rounded-lg shadow-md p-5 px-7">
      {/* Responsive chart container */}
      <div className="py-1 w-full h-auto sm:h-[370px]">
        <Chart
          options={chartOptions}
          series={chartData.series}
          type="line"
          height="100%"
        />
      </div>

      <h1 className="font-medium text-white/60 text-center text-md py-1 mt-7">
        Total Operable Reactor Net Capacity (Top 10)
      </h1>
    </div>
  );
};

export default Data2ReactorCountryVoltageData;
