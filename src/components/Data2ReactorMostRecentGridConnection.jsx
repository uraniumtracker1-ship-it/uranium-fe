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

// Register necessary components for Chart.js
ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const Data2ReactorMostRecentGridConnection = ({ data }) => {
  // Prepare chart data
  const chartData = {
    labels: data.Most_Recent_Grid_Connections.map(
      (connection) => connection.Reactor_Name
    ), // Reactor names
    datasets: [
      {
        label: "Net Capacity (MWe)",
        data: data.Most_Recent_Grid_Connections.map((connection) =>
          parseInt(connection.Net_Capacity_MWe)
        ), // Net Capacity
        backgroundColor: "rgba(75, 192, 192, 0.6)",
        borderColor: "rgba(75, 192, 192, 1)",
        borderWidth: 1,
      },
    ],
  };

  // Chart options
  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false, // Allow chart to resize dynamically
    plugins: {
      legend: {
        display: true,
        position: "top",
      },
      title: {
        display: true,
        text: "Net Capacity of Most Recent Reactor Grid Connections",
      },
    },
  };

  return (
    <div className="bg-zinc-800/20 p-4 sm:p-6 w-full">
      <h1 className="font-bold text-white frank">{data.First_Text_Content}</h1>
      <div className="py-3 mt-10 h-auto sm:h-[400px]  w-full">
        {/* Bar Chart */}
        <Bar data={chartData} options={chartOptions} />
      </div>
    </div>
  );
};

export default Data2ReactorMostRecentGridConnection;
