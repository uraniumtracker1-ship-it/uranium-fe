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

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const Data2ReactorCountryVoltageData = ({ data }) => {
  // Prepare the voltage data by stripping non-numeric characters and converting to integer
  const voltageData = data.Country_Voltage_Data.map((country) =>
    parseInt(country.Voltage.replace(/[^\d]/g, ""))
  );

  // Prepare chart data
  const chartData = {
    labels: data.Country_Voltage_Data.map((country) => country.Country), // Country names
    datasets: [
      {
        label: "Net Capacity (MWe)",
        data: voltageData, // Voltage (Net Capacity)
        backgroundColor: "rgba(153, 102, 255, 0.6)",
        borderColor: "rgba(153, 102, 255, 1)",
        borderWidth: 1,
      },
    ],
  };

  // Chart options
  const chartOptions = {
    indexAxis: "y", // This makes it a horizontal bar chart
    responsive: true,
    maintainAspectRatio: false, // Ensures chart will resize dynamically
    plugins: {
      legend: {
        display: true,
        position: "top",
      },
      title: {
        display: true,
        text: data.Second_Text_Content,
      },
    },
    scales: {
      x: {
        beginAtZero: true,
      },
    },
  };

  return (
    <div className="bg-zinc-800/20 p-4 sm:p-6 w-full">
      <h1 className="font-bold text-white frank">{data.Second_Text_Content}</h1>
      {/* Flexible chart container for responsiveness */}
      <div className="py-3 mt-10 w-full h-auto sm:h-[400px]">
        <Bar data={chartData} options={chartOptions} />
      </div>
    </div>
  );
};

export default Data2ReactorCountryVoltageData;
