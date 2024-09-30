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

// Register required Chart.js components
ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const Data2ReactorTopGeneration = ({ data }) => {
  // Prepare the generation data
  const generationData = data.Top_Generation_2023.map((reactor) =>
    parseFloat(reactor.Total_Generation_TWh)
  );

  // Prepare chart data
  const chartData = {
    labels: data.Top_Generation_2023.map((reactor) => reactor.Reactor_Name), // Reactor names
    datasets: [
      {
        label: "Total Generation (TWh)",
        data: generationData, // Total generation in TWh
        backgroundColor: "rgba(75, 192, 192, 0.6)",
        borderColor: "rgba(75, 192, 192, 1)",
        borderWidth: 1,
      },
    ],
  };

  // Chart options for responsiveness
  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false, // Allows chart to adjust dynamically
    plugins: {
      legend: {
        display: true,
        position: "top",
      },
      title: {
        display: true,
        text: "Top Generation Reactors 2023",
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        title: {
          display: true,
          text: "Generation (TWh)",
        },
      },
      x: {
        title: {
          display: true,
          text: "Reactor Names",
        },
      },
    },
  };

  return (
    <div className="bg-zinc-800/20 p-4 sm:p-6 w-full">
      <h1 className="font-bold text-white frank">Top Generation 2023</h1>
      {/* Responsive chart container */}
      <div className="py-3 mt-10 h-auto sm:h-[400px] w-full">
        <Bar data={chartData} options={chartOptions} />
      </div>
    </div>
  );
};

export default Data2ReactorTopGeneration;
