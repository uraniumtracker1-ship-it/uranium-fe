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

const Data2ODFGlobalPolicy = ({ data }) => {
  // Prepare the data for the chart
  const years = Object.keys(data.chart_data).filter((year) => year !== "2022");
  const demandValues = years.map((year) => data.chart_data[year]);

  // Handle the "Slightly higher than 2021" for 2022
  demandValues.splice(1, 0, data.chart_data["2021"] + 500); // Example value, adjust as necessary

  const chartData = {
    labels: [...years.slice(0, 1), "2022", ...years.slice(1)],
    datasets: [
      {
        label: "World Electricity Demand (TWh)",
        data: demandValues,
        backgroundColor: "rgba(34, 193, 195, 0.6)",
        borderColor: "rgba(34, 193, 195, 1)",
        borderWidth: 1,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: "top",
      },
      title: {
        display: true,
        text: data.title,
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        title: {
          display: true,
          text: "Electricity Demand (TWh)",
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
        <Bar data={chartData} options={options} />
      </div>

      {/* Factors driving increase */}
      <div className="mt-6 text-white">
        <h2 className="font-bold">Factors Driving Increase:</h2>
        <ul className="list-disc list-inside">
          {data.factors_driving_increase.map((factor, index) => (
            <li key={index}>{factor}</li>
          ))}
        </ul>
      </div>

      {/* Source */}
      <p className="text-white/35 text-[12px] mt-4">{`Source: ${data.source}`}</p>
    </div>
  );
};

export default Data2ODFGlobalPolicy;
