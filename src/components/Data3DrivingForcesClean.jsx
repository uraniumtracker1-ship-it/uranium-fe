import React from "react";
import Chart from "react-apexcharts";

const Data3DrivingForcesClean = () => {
  const chartOptions = {
    chart: {
      type: "bar",
      background: "#", // Dark background
      toolbar: { show: false },
    },
    plotOptions: {
      bar: {
        horizontal: true,
        barHeight: "70%",
      },
    },
    title: {
      // text: 'CO2 Emissions by Energy Source',
      style: {
        color: "white",
        fontSize: "13px",
      },
    },
    xaxis: {
      categories: [
        "Nuclear",
        "Wind",
        "Solar",
        "Hydro",
        "Biomass",
        "Natural Gas",
        "Oil",
        "Coal",
      ],
      labels: {
        style: {
          colors: "white",
        },
      },
    },
    yaxis: {
      labels: {
        style: {
          colors: "white",
        },
      },
    },
    grid: {
      borderColor: "#3735352c",
    },
    tooltip: {
      theme: "dark",
    },
    fill: {
      colors: [
        "rgba(75, 192, 192, 0.6)",
        "rgba(54, 162, 235, 0.6)",
        "rgba(255, 206, 86, 0.6)",
        "rgba(153, 102, 255, 0.6)",
        "rgba(255, 159, 64, 0.6)",
        "rgba(255, 99, 132, 0.6)",
        "rgba(201, 203, 207, 0.6)",
        "rgba(231, 76, 60, 0.6)",
      ],
    },
    dataLabels: {
      enabled: false,
    },
    legend: {
      labels: {
        colors: "white",
      },
    },
  };

  const chartSeries = [
    {
      name: "CO2 Emissions (gCO2/kWh)",
      data: [0, 4, 5, 34, 154, 490, 720, 820],
    },
  ];

  return (
    <div className="bg-zinc-800/2 borde border-[#373535] rounded-lg shadow-md p- mt-5">
      <h1 className="font-bold text-white  text-lg lg:text-xl mt-4">1. Clean</h1>
      <p className="text-white/35 text-[14px] mt-1">
        Nuclear energy produces the least CO2 equivalent emissions versus other
        energy forms, helping solidify its place in global decarbonization
        goals.
      </p>
      {/* Horizontal Bar Chart */}
      <div className="py-1 w-full min-h-[300px]">
        <Chart
          options={chartOptions}
          series={chartSeries}
          type="bar"
          height="360"
        />
      </div>
    </div>
  );
};

export default Data3DrivingForcesClean;
