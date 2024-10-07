import React from "react";
import Chart from "react-apexcharts";

const Data1SWUOver = ({ data }) => {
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
    20, 20, 20, 20, 20, 20, 20, 20, 20, 20, 40, 60, 80, 140, 80, 60, 60, 50, 40,
    30, 30, 20, 25, 30, 35, 40, 45, 50, 85, 100,
  ];

  const swuRatios = [
    40, 42, 43, 45, 48, 50, 55, 60, 65, 70, 75, 80, 90, 100, 80, 60, 55, 50, 45,
    40, 35, 30, 40, 50, 60, 65, 70, 75, 80, 85,
  ];

  // Chart options
  const chartOptions = {
    chart: {
      height: 350,
      type: "line", // Change to 'bar' for a bar graph
      toolbar: { show: false },
      zoom: {
        enabled: false, // Disable zooming when scrolling
      },
    },
    colors: ["#13b6bf", "#c99a00"],
    legend: {
      show: false,
    },
    stroke: {
      curve: "smooth", // Smooth curve for the line
      width: 3,
    },
    title: {
      // text: data.graphTitle,
      align: "left",
      style: {
        fontSize: "20px",
        color: "#9ca3af4a",
      },
    },
    xaxis: {
      categories: years,
      labels: {
        style: {
          colors: "#9ca3af4a",
          fontSize: "1px",
        },
      },
      axisBorder: {
        show: true,
        color: "#9ca3af4a", // Change this to the desired color for the X-axis line
      },
      axisTicks: {
        show: true,
        color: "#9ca3af4a", // Change this to the desired color for the tick marks
      },
    },
    grid: {
      borderColor: "#2727274b", // Subtle grid lines
    },
    yaxis: [
      {
        title: {
          // text: "U3O8 Spot Price ($/lb)",
          style: {
            color: "#9ca3af4a",
          },
        },
        labels: {
          style: {
            colors: "#9ca3af4a",
          },
        },
      },
      {
        opposite: true,
        title: {
          // text: "U3O8/SWU Ratio (%)",
          style: {
            color: "#9ca3af4a",
          },
        },
        labels: {
          style: {
            colors: "#9ca3af4a",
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
        {data.graphTitle}
      </h1>
      {/* <p className="font-medium text-gray-300 mt-2 text-[14px]">
        {data.dataSource}
      </p> */}
    </div>
  );
};

export default Data1SWUOver;
