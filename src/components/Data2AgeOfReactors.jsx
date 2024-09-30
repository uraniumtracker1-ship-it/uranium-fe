import React from "react";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

const Data2AgeOfReactors = () => {
  // Data and options for the chart
  const data = {
    labels: Array.from({ length: 53 }, (_, i) => i + 1), // Age of reactors (1 to 53 years)
    datasets: [
      {
        label: "Capacity Factor (%)",
        data: [
          80, 82, 84, 83, 85, 86, 88, 87, 89, 90, 87, 85, 83, 82, 80, 82, 81,
          78, 79, 76, 75, 73, 74, 77, 78, 81, 82, 84, 85, 87, 88, 89, 90, 91,
          92, 93, 94, 95, 96, 97, 98, 96, 94, 93, 92, 90, 91, 92, 93, 94, 95,
          96, 94,
        ], // Sample data (capacity factor)
        borderColor: "rgba(75, 192, 192, 1)",
        backgroundColor: "rgba(75, 192, 192, 0.2)",
        fill: true,
        tension: 0.4, // Smooth line
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false, // Allows the chart to adjust its height
    plugins: {
      legend: {
        display: false, // Hide legend
      },
      title: {
        display: true,
        text: "Mean Capacity Factor 2019-2023 by Age of Reactor",
        color: "white",
        font: {
          size: 13,
        },
      },
    },
    scales: {
      x: {
        title: {
          display: true,
          text: "Age of Reactor (years)",
          color: "white",
        },
        ticks: {
          color: "white",
        },
        grid: {
          color: "rgba(255, 255, 255, 0.1)", // Gridline color
        },
      },
      y: {
        title: {
          display: true,
          text: "Capacity Factor (%)",
          color: "white",
        },
        ticks: {
          color: "white",
        },
        grid: {
          color: "rgba(255, 255, 255, 0.1)", // Gridline color
        },
      },
    },
  };

  return (
    <div className="bg-black1 p-6 px-8 rounded-sm w-full">
      <h1 className="font-bold text-white frank">Age Of Reactors</h1>
      <p className="text-white/35 text-[14px] mt-2">
        There is no overall age-related decline in nuclear reactor performance,
        although there is some variation, with lower average capacity factors
        for those reactors between 25 and 35 years of operation and higher than
        average capacity factors for those reactors exceeding 45 years of
        operation.
      </p>

      <div
        className="bg-zinc-800/20 p-6 mt-8 w-full"
        style={{ height: "400px" }}
      >
        <Line data={data} options={options} />
      </div>
    </div>
  );
};

export default Data2AgeOfReactors;
