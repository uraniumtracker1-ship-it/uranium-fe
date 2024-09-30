import React, { useRef } from "react";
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
  Filler,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

const Data1NuclearElectricity = ({ data }) => {
  const chartRef = useRef(null);

  // Prepare chart data
  const chartData = {
    labels: data.data.map((item) => item.year), // X-axis: Years
    datasets: data.reactorAges.map((reactor, index) => {
      const colorGradient = chartRef.current
        ? chartRef.current.ctx.createLinearGradient(0, 0, 0, 400)
        : null;

      if (colorGradient) {
        colorGradient.addColorStop(0, reactor.color); // Top color
        colorGradient.addColorStop(1, "rgba(0,0,0,0)"); // Bottom color (transparent for fade effect)
      }

      return {
        label: `Age: ${reactor.age}`,
        data: data.data.map((item) => {
          const breakdown = item.breakdown.find(
            (ageGroup) => ageGroup.age === reactor.age
          );
          return breakdown ? breakdown.value : 0;
        }),
        borderColor: reactor.color,
        backgroundColor: colorGradient || reactor.color,
        fill: true, // Fill the area under the line
        tension: 0.4, // Smooth curves
        borderWidth: 2,
        pointRadius: 0, // No points for a cleaner look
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
          size: 20,
          weight: "bold",
        },
        color: "#ffffff",
        padding: { top: 10, bottom: 20 },
      },
      legend: {
        display: true,
        position: "bottom",
        labels: {
          color: "white",
          usePointStyle: true, // Use dots instead of line legend
        },
      },
      tooltip: {
        backgroundColor: "#000000",
        titleColor: "#ffffff",
        bodyColor: "#ffffff",
        mode: "index",
        intersect: false,
      },
    },
    scales: {
      x: {
        title: {
          display: true,
          text: data.xAxis.label,
          color: "#ffffff",
          font: {
            size: 14,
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
            size: 14,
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
    <div className="bg-black1 p-4 sm:p-6 sm:px-8 rounded-sm">
      <h1 className="font-bold text-white frank">{data.title}</h1>
      <div className="py-3 mt-4" style={{ width: "100%", height: "100%" }}>
        <div style={{ position: "relative", width: "100%", height: "400px" }}>
          <Line ref={chartRef} data={chartData} options={options} />
        </div>
      </div>
    </div>
  );
};

export default Data1NuclearElectricity;
