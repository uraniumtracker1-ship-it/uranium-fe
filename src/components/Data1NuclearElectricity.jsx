import React, { useRef } from "react";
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

const Data1NuclearElectricity = ({ data }) => {
  const chartRef = useRef(null);

  // Prepare chart data for Bar chart
  const chartData = {
    labels: data.data.map((item) => item.year), // X-axis: Years
    datasets: data.reactorAges.map((reactor) => {
      return {
        label: `Age: ${reactor.age}`,
        data: data.data.map((item) => {
          const breakdown = item.breakdown.find(
            (ageGroup) => ageGroup.age === reactor.age
          );
          return breakdown ? breakdown.value : 0;
        }),
        backgroundColor: reactor.color, // Bar color based on the reactor
        borderColor: reactor.color,
        borderWidth: 1, // Border width for each bar
      };
    }),
  };

  // Chart options
  const options = {
    plugins: {
      title: {
        display: true,
        text: data.title,
        font: {
          size: 12,
          weight: "normal",
        },
        color: "#ffffff77",
        padding: { top: 10, bottom: 20 },
      },
      legend: {
        display: true,
        position: "bottom",
        labels: {
          color: "white",
        },
      },
      tooltip: {
        backgroundColor: "#000000",
        titleColor: "#ffffff",
        bodyColor: "#ffffff",
      },
    },
    scales: {
      x: {
        title: {
          display: true,
          text: data.xAxis.label,
          color: "#ffffff",
          font: {
            size: 10,
          },
        },
        ticks: {
          color: "rgba(255,255,255,0.7)",
        },
        grid: {
          color: "rgba(255, 255, 255, 0.1)",
        },
      },
      y: {
        title: {
          display: true,
          text: `${data.yAxis.label} (${data.yAxis.unit})`,
          color: "#ffffff",
          font: {
            size: 10,
          },
        },
        ticks: {
          color: "rgba(255,255,255,0.7)",
        },
        min: data.yAxis.range[0],
        max: data.yAxis.range[1],
        grid: {
          color: "rgba(255, 255, 255, 0.1)",
        },
      },
    },
    responsive: true,
    maintainAspectRatio: false,
  };

  return (
    <div className="bg-black1 rounded-sm">
      <div className="py-3 mt-3" style={{ width: "100%", height: "100%" }}>
        <div style={{ position: "relative", width: "100%", height: "300px" }}>
          <Bar ref={chartRef} data={chartData} options={options} />
        </div>
        <h1 className="font-bold mt-3 text-white text-xl">{data.title}</h1>
      </div>
    </div>
  );
};

export default Data1NuclearElectricity;
