import React from "react";
import Chart from "react-apexcharts";

const Data1SWUOver = () => {
  const years = [
    "1994",
    "1995",
    "1996",
    "1997",
    "1998",
    "1999",
    "2000",
    "2001",
    "2002",
    "2003",
    "2004",
    "2005",
    "2006",
    "2007",
    "2008",
    "2009",
    "2010",
    "2011",
    "2012",
    "2013",
    "2014",
    "2015",
    "2016",
    "2017",
    "2018",
    "2019",
    "2020",
    "2021",
    "2022",
    "2023",
  ];

  const u3o8Prices = [
    10, 11, 12, 11, 10, 11, 12, 13, 14, 19.5, 25, 30, 35, 82.5, 130, 105, 80,
    65, 50, 55, 60, 50, 40, 35, 30, 27.5, 25, 32.5, 40, 35, 30, 40, 50, 57.5,
    65,
  ];

  const swuRatios = [
    10, 12.5, 15, 13.5, 12, 14.5, 18, 20, 22, 24.5, 28, 29, 30, 65, 100, 80, 60,
    51, 42, 43.5, 45, 43, 38, 36.5, 35, 28.5, 22, 28.5, 35, 31.5, 28, 36.5, 45,
    52.5, 60,
  ];

  // Chart options
  const chartOptions = {
    chart: {
      height: 350,
      type: "line",
      toolbar: { show: false },
      zoom: {
        enabled: false,
      },
    },
    colors: ["#087d5a", "#5ad8b3"],
    legend: {
      show: false,
    },
    stroke: {
      curve: "smooth",
      width: 3,
    },
    xaxis: {
      categories: years,
      labels: {
        style: {
          colors: "#9ca3afa2",
          fontSize: "1px",
        },
      },
      axisBorder: {
        show: true,
        color: "#9ca3afa2",
      },
      axisTicks: {
        show: true,
        color: "#9ca3afa2",
      },
    },
    grid: {
      borderColor: "#2727274b",
    },
    yaxis: [
      {
        labels: {
          style: {
            colors: "#9ca3afa2",
          },
        },
      },
      {
        opposite: true,
        labels: {
          style: {
            colors: "#9ca3afa2",
          },
        },
      },
    ],
    tooltip: { theme: "dark", shared: true, intersect: false },
  };

  // Chart series data
  const series = [
    {
      name: "U3O8 Spot Price ($/lb)",
      data: u3o8Prices,
    },
    {
      name: "U3O8/SWU Ratio (%)",
      data: swuRatios,
    },
  ];

  return (
    <div className="bg-zinc-800/4 borde border-[#373535] rounded-lg shadow-md p- px- overflow-x-hidden">
      <div className="-ml-[16px] pr-2">
        <Chart
          options={chartOptions}
          series={series}
          type="line"
          height={240}
        />
      </div>

      <h1 className="font-medium text-white text-lg lg:text-xl mt-2">
        Uranium Price and Ratio Over Time
      </h1>
    </div>
  );
};

export default Data1SWUOver;
