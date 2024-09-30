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

// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const data = {
  labels: [
    "Nuclear",
    "Wind",
    "Solar",
    "Hydro",
    "Biomass",
    "Natural Gas",
    "Oil",
    "Coal",
  ],
  datasets: [
    {
      label: "CO2 Emissions (gCO2/kWh)",
      data: [0, 4, 5, 34, 154, 490, 720, 820],
      backgroundColor: [
        "rgba(75, 192, 192, 0.6)",
        "rgba(54, 162, 235, 0.6)",
        "rgba(255, 206, 86, 0.6)",
        "rgba(153, 102, 255, 0.6)",
        "rgba(255, 159, 64, 0.6)",
        "rgba(255, 99, 132, 0.6)",
        "rgba(201, 203, 207, 0.6)",
        "rgba(231, 76, 60, 0.6)",
      ],
      borderColor: [
        "rgba(75, 192, 192, 1)",
        "rgba(54, 162, 235, 1)",
        "rgba(255, 206, 86, 1)",
        "rgba(153, 102, 255, 1)",
        "rgba(255, 159, 64, 1)",
        "rgba(255, 99, 132, 1)",
        "rgba(201, 203, 207, 1)",
        "rgba(231, 76, 60, 1)",
      ],
      borderWidth: 1,
    },
  ],
};

const options = {
  indexAxis: "y", // This changes the chart to horizontal
  responsive: true,
  plugins: {
    legend: {
      position: "top",
    },
    title: {
      display: true,
      text: "CO2 Emissions by Energy Source",
    },
  },
  scales: {
    x: {
      beginAtZero: true,
    },
  },
};

const Data3DrivingForcesClean = () => {
  return (
    <div className="bg-zinc-800/20 p-6 w-full mt-5">
      <h1 className="font-bold text-white frank">Clean</h1>
      <p className="text-white/35 text-[14px] mt-1">
        Nuclear energy produces the least CO2 equivalent emissions versus other
        energy forms, helping solidify its place in global decarbonization
        goals.
      </p>

      {/* Horizontal Bar Chart */}
      <div className="py-3 mt-10 w-full min-h-[350px]">
        <Bar data={data} options={options} style={{height:"350px"}}/>
      </div>
    </div>
  );
};

export default Data3DrivingForcesClean;
