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

const Data2NuclearElectricity = () => {
  const data = {
    labels: [
      "1970",
      "1972",
      "1974",
      "1976",
      "1978",
      "1980",
      "1982",
      "1984",
      "1986",
      "1988",
      "1990",
      "1992",
      "1994",
      "1996",
      "1998",
      "2000",
      "2002",
      "2004",
      "2006",
      "2008",
      "2010",
      "2012",
      "2014",
      "2016",
      "2018",
      "2020",
      "2022",
    ],
    datasets: [
      {
        label: "West & Central Europe",
        data: [
          0, 10, 30, 50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 1000,
          1100, 1200, 1300, 1400, 1500, 1600, 1700, 1800, 1900, 2000, 2100,
          2200, 2300,
        ],
        backgroundColor: "#1f77b4", // Color similar to the chart
        stack: "Stack 0",
      },
      {
        label: "North America",
        data: [
          0, 50, 100, 200, 300, 500, 600, 700, 900, 1100, 1300, 1500, 1600,
          1700, 1800, 1900, 2000, 2100, 2200, 2300, 2400, 2500, 2600, 2700,
          2800, 2900, 3000,
        ],
        backgroundColor: "#ff7f0e",
        stack: "Stack 0",
      },
      {
        label: "East Europe & Russia",
        data: [
          0, 0, 10, 20, 40, 60, 80, 100, 120, 150, 180, 210, 240, 270, 300, 330,
          360, 390, 420, 450, 480, 510, 540, 570, 600, 630, 660,
        ],
        backgroundColor: "#2ca02c",
        stack: "Stack 0",
      },
      {
        label: "Asia",
        data: [
          0, 0, 0, 10, 20, 40, 60, 100, 150, 200, 250, 300, 350, 400, 450, 500,
          550, 600, 650, 700, 750, 800, 850, 900, 950, 1000, 1100,
        ],
        backgroundColor: "#d62728",
        stack: "Stack 0",
      },
      {
        label: "Africa",
        data: [
          0, 0, 0, 0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100, 110, 120, 130,
          140, 150, 160, 170, 180, 190, 200, 210, 220, 230,
        ],
        backgroundColor: "#9467bd",
        stack: "Stack 0",
      },
      {
        label: "South America",
        data: [
          0, 0, 0, 0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100, 110, 120, 130,
          140, 150, 160, 170, 180, 190, 200, 210, 220, 230,
        ],
        backgroundColor: "#8c564b",
        stack: "Stack 0",
      },
    ],
  };

  const options = {
    plugins: {
      title: {
        display: true,
        text: "Global Nuclear Electricity Production",
        color: "#ffffff",
        font: {
          size: 16,
        },
      },
      legend: {
        labels: {
          color: "white",
        },
      },
    },
    responsive: true,
    maintainAspectRatio: false, // Allows the chart to stretch in height
    scales: {
      x: {
        stacked: true,
        ticks: {
          color: "white",
        },
      },
      y: {
        stacked: true,
        ticks: {
          color: "white",
        },
      },
    },
  };

  return (
    <div className="bg-black1 p-6 px-8 rounded-sm w-full">
      {" "}
      {/* Make div full width */}
      <h1 className="font-bold text-white frank">Nuclear Electricity</h1>
      <p className="text-white/30 text-[14px] mt-2">
        Nuclear reactors generated a total of 2602 TWh of electricity in 2023,
        up 58 TWh from 2544 TWh in 2022, but still down 51 TWh on the 2653 TWh
        generated in 2021. A key contributor to the recovery in 2023 was the 42
        TWh increase in generation in France, recovering around half of the
        reduction in output that was caused by extended outages the previous
        year.
      </p>
      <div className="py-3 mt-5" style={{ height: "500px", width: "100%" }}>
        {" "}
        {/* Control height and full width */}
        <Bar data={data} options={options} />
      </div>
    </div>
  );
};

export default Data2NuclearElectricity;
