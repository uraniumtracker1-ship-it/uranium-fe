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

// Register the required components for Chart.js
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

const mortalityData = [
  { source: "Solar", rate: 0.02 },
  { source: "Nuclear", rate: 0.03 },
  { source: "Wind", rate: 0.04 },
  { source: "Hydro", rate: 1.3 },
  { source: "Natural Gas", rate: 2.8 },
  { source: "Biomass", rate: 4.6 },
  { source: "Oil", rate: 18.4 },
  { source: "Coal", rate: 24.6 },
];

const radiationData = {
  labels: [0, 5, 10, 15, 20, 25, 30, 40], // Corresponding to "years"
  datasets: [
    {
      label: "Activity",
      data: [125, 50, 25, 12, 8, 6, 5, 4], // Corresponding to "activity"
      fill: false,
      borderColor: "#8884d8",
      backgroundColor: "#8884d8",
      tension: 0.1, // Smooth curve
    },
  ],
};

const options = {
  responsive: true,
  plugins: {
    legend: {
      position: "top",
      labels: {
        color: "#ffffff",
      },
    },
    title: {
      display: true,
      text: "Post Reactor Radiation Levels (years)",
      color: "#ffffff",
    },
  },
  scales: {
    x: {
      title: {
        display: true,
        text: "Years Ex-Reactor",
        color: "#ffffff",
      },
      ticks: {
        color: "#ffffff",
      },
    },
    y: {
      title: {
        display: true,
        text: "Activity",
        color: "#ffffff",
      },
      ticks: {
        color: "#ffffff",
      },
    },
  },
};

const Data3DrivingForcesSafe = () => {
  return (
    <div className="bg-zinc-800/20 p-6 w-full mt-5">
      <h1 className="font-bold text-white">Safe</h1>
      <ul className="text-white/35 text-[14px] mt-1 list-disc pl-4">
        <li>
          Uranium is responsible for the lowest mortality rate per terawatt hour
          (TWh) of energy produced
        </li>
        <li>
          Post-reactor radioactivity shows significant reductions after just 10
          years
        </li>
      </ul>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-7">
        {/* Mortality Rate Table */}
        <div className="bg-black1 p-6 mt-10 w-full">
          <h2 className="font-bold text-white text-md mb-4">
            Mortality Rate per TWh of Energy Produced
          </h2>
          <table className="min-w-full table-auto">
            <thead>
              <tr>
                <th className="px-4 py-2 text-white/90 text-[13px] border-b border-white/5 text-left">
                  Energy Source
                </th>
                <th className="px-4 py-2 text-white/90 text-[13px] border-b border-white/5 text-left">
                  Mortality Rate (per TWh)
                </th>
              </tr>
            </thead>
            <tbody>
              {mortalityData.map((item, index) => (
                <tr key={index}>
                  <td className="border-b border-white/5 font-normal text-[13px] px-4 py-[6px] text-white/40">
                    {item.source}
                  </td>
                  <td className="border-b border-white/5 font-normal text-[13px] px-4 py-[6px] text-white/40">
                    {item.rate}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Post Reactor Radiation Levels Chart */}
        <div className="bg-black1 p-6 mt-10 w-full">
          <h2 className="font-bold text-white text-md mb-4">
            Post Reactor Radiation Levels (years)
          </h2>
          <div className="py-3 px-5 mt-10 w-full mx-auto">
            <Line data={radiationData} options={options} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Data3DrivingForcesSafe;
