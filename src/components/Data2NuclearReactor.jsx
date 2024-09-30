import React from "react";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

// Register the necessary components for chart.js
ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const Data2NuclearReactor = ({ data }) => {
  // Prepare the data for the chart
  const regions = Object.keys(data.regional_breakdown);
  const operationalData = regions.map(
    (region) => data.regional_breakdown[region].operational
  );
  const underConstructionData = regions.map(
    (region) => data.regional_breakdown[region].under_construction
  );
  const plannedData = regions.map(
    (region) => data.regional_breakdown[region].planned
  );

  // Chart data structure
  const chartData = {
    labels: regions,
    datasets: [
      {
        label: "Operational Reactors",
        data: operationalData,
        backgroundColor: "rgba(75, 192, 192, 0.6)",
      },
      {
        label: "Under Construction",
        data: underConstructionData,
        backgroundColor: "rgba(255, 159, 64, 0.6)",
      },
      {
        label: "Planned Reactors",
        data: plannedData,
        backgroundColor: "rgba(153, 102, 255, 0.6)",
      },
    ],
  };

  // Chart options
  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false, // Disable aspect ratio to allow dynamic resizing
    plugins: {
      legend: {
        position: "top",
        labels: {
          color: "white", // Make legend text white
        },
      },
      title: {
        display: true,
        text: "Nuclear Reactors by Region",
        color: "white", // Chart title color
      },
    },
    scales: {
      x: {
        ticks: {
          color: "white", // X-axis labels color
        },
      },
      y: {
        ticks: {
          color: "white", // Y-axis labels color
        },
        beginAtZero: true,
      },
    },
  };

  return (
    <div className="bg-black1 p-4 sm:p-6 sm:px-8 rounded-sm w-full">
      <h1 className="font-bold text-white frank">Nuclear Reactor</h1>
      <p className="text-white/30 text-[14px] mt-2">{data.title}</p>
      <div className="py-3 mt-5 h-auto sm:h-[400px] md:h-[500px] lg:h-[600px] w-full">
        {/* Bar Chart */}
        <Bar data={chartData} options={chartOptions} />
      </div>
    </div>
  );
};

export default Data2NuclearReactor;
