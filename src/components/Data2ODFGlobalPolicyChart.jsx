import React from "react";
import { Bar } from "react-chartjs-2";
import { Chart, registerables } from "chart.js";

// Register Chart.js components
Chart.register(...registerables);

const Data2ODFGlobalPolicyChart = ({ data }) => {
  // Prepare data for the horizontal bar chart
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
    labels: labels,
    datasets: [
      {
        label: "Funding Amount",
        data: numericalValues,
        backgroundColor: "rgba(54, 162, 235, 0.6)",
        borderColor: "rgba(54, 162, 235, 1)",
        borderWidth: 1,
      },
    ],
  };

  const options = {
    responsive: true,
    indexAxis: "y", // Change to horizontal
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        callbacks: {
          label: (tooltipItem) => {
            const label = tooltipItem.label || "";
            const value = tooltipItem.raw;
            return `${label}: $${value.toLocaleString()}`;
          },
        },
      },
    },
    scales: {
      x: {
        beginAtZero: true,
        title: {
          display: true,
          text: "Funding Amount ($)",
        },
      },
      y: {
        title: {
          display: true,
          text: "Initiatives",
        },
      },
    },
  };

  return (
    <div className="bg-black1 p-6 rounded-md w-full">
      {/* <h1 className="font-bold text-white text-xl">Nuclear Policy Initiatives</h1> */}
      <p className="text-white/30 text-base mt-2">
        {/* Global policy initiatives supporting nuclear energy funding. */}
      </p>
      <div className="py-3 w-full" style={{}}>
        <Bar data={chartData} options={options} />
      </div>
    </div>
  );
};

export default Data2ODFGlobalPolicyChart;
