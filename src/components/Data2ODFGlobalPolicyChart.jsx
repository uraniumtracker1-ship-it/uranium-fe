import React from "react";
import Chart from "react-apexcharts";

const Data2ODFGlobalPolicyChart = ({ data }) => {
  // Prepare data for the wave chart
  const labels = data.numericalDetails.flatMap((region) =>
    region.initiatives.map((initiative) => initiative.initiative)
  );

  const numericalValues = data.numericalDetails.flatMap((region) =>
    region.initiatives.map((initiative) => {
      // Parse numerical details for the initiatives
      const value = parseFloat(
        initiative.numericalDetail
          .replace(/[$€B]/g, "")
          .replace(/B/, "e9")
          .replace(/M/, "e6")
      );
      return value || 0; // Handle cases with "No specific numbers given"
    })
  );

  const chartData = {
    series: [
      {
        name: "Funding Amount",
        data: numericalValues,
      },
    ],
    options: {
      chart: {
        type: "area",
        background: "#", // Dark theme background
        toolbar: {
          show: false, // Hide chart toolbar
        },
        zoom: {
          enabled: false,
        },
      },
      colors: ["#1DBF8D"], // Line color
      stroke: {
        curve: "smooth", // Smooth line
        width: 2,
      },
      dataLabels: {
        enabled: false, // Disable data labels
      },
      xaxis: {
        categories: labels,
        title: {
          text: "Initiatives",
          style: {
            color: "#9ca3afa2",
            fontSize: 12,
            // fontWeight: 200,
          },
        },
        labels: {
          style: {
            colors: "#9ca3afac",
            fontSize: 6, // White labels for dark theme
          },
        },
      },
      yaxis: {
        title: {
          text: "Funding Amount ($)",
          style: {
            color: "#9ca3afa2", // White text for dark theme
            fontSize: 12,
            fontWeight: 200,
          },
        },
        labels: {
          style: {
            colors: "#9ca3afa2", // White labels for dark theme
          },
        },
        min: 0, // Start y-axis at 0
      },
      tooltip: {
        theme: "dark",
        y: {
          formatter: (value) => {
            return `$${value.toLocaleString()}`;
          },
        },
      },
      grid: {
        borderColor: "#2727274b", // Grid line color for dark theme
      },
    },
  };

  return (
    <div className="bg-transparent -mt-6 px-6 rounded-md w-full">
      <p className="text-white/30 text-base mt-">
        {/* Global policy initiatives supporting nuclear energy funding. */}
      </p>
      <div className="py- w-full">
        <Chart
          options={chartData.options}
          series={chartData.series}
          type="area"
          height={370} // Adjust height as needed
        />
      </div>
    </div>
  );
};

export default Data2ODFGlobalPolicyChart;
