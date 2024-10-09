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
        "#1DA77C",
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
    <div className=" border border-[#373535] rounded-lg shadow-md p-5 mt-10">
      <h1 className="font-bold text-white  text-lg lg:text-xl mt-4">1. Clean</h1>
      <p className="text-white/35 text-[14px] mt-1">
        Nuclear energy produces the least CO2 equivalent emissions versus other
        energy forms, helping solidify its place in global decarbonization
        goals.
      </p>
      <p className="mt-1 font-light text-white/70 text-sm">
        source:{" "}
        <a
          target="_blank"
          className="text-white/50 hover:text-lime2 transition-all duration-200"
          href="https://ourworldindata.org/nuclear-energy"
        >
          ourworldindata.org/nuclear-energy
        </a>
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
