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

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const Data2ODFElectricityDemand = ({ data }) => {
  // Prepare chart data
  const chartData = {
    labels: Object.keys(data.chart_data), // Years as labels
    datasets: [
      {
        label: "World Electricity Demand (TWh)",
        data: Object.values(data.chart_data).map((value) => {
          // Convert "Slightly higher than 2021" to a number for 2022
          if (
            typeof value === "string" &&
            value.toLowerCase().includes("higher than 2021")
          ) {
            return data.chart_data["2021"] * 1.02; // Assuming 2% higher than 2021
          }
          return parseFloat(value);
        }),
        backgroundColor: "rgba(54, 162, 235, 0.6)", // Bar color
        borderColor: "rgba(54, 162, 235, 1)",
        borderWidth: 1,
      },
    ],
  };

  // Chart options
  const chartOptions = {
    responsive: true,
    plugins: {
      legend: {
        display: true,
        position: "top",
      },
      title: {
        display: true,
        text: data.title, // Dynamic title from data
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        title: {
          display: true,
          text: "TWh (Terawatt-hour)", // Y-axis label
        },
      },
      x: {
        title: {
          display: true,
          text: "Year", // X-axis label
        },
      },
    },
  };

  return (
    <div className="bg-zinc-800/20 p-6 w-full mt-10">
      <h1 className="font-bold text-white frank">{data.title}</h1>
      <p className="text-white/35 text-[14px] mt-2">{data.headline}</p>

      {/* chart  */}
      <div className="py-3 mt-10 w-full" style={{ width: "100%" }}>
        <Bar data={chartData} options={chartOptions} />
      </div>

      <p className="text-white/50 text-[12px] mt-4">Source: {data.source}</p>
    </div>
  );
};

export default Data2ODFElectricityDemand;
