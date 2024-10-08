import React from "react";
import { enrichment_Conversion } from "../enrichment_conversion";
import Chart from "react-apexcharts";

const Data1EnrichmentConversion = () => {
  // Prepare data for the chart
  const swuData = {};
  const rhsData = {};
  const u308Data = {};

  // Aggregate data for SWU, RHS, and U308
  for (const key in enrichment_Conversion) {
    enrichment_Conversion[key].forEach((entry) => {
      const { Date, Value } = entry;

      // Initialize objects for each date if they don't exist
      if (!swuData[Date]) swuData[Date] = [];
      if (!rhsData[Date]) rhsData[Date] = [];
      if (!u308Data[Date]) u308Data[Date] = [];

      // Push the values into the corresponding arrays
      if (key === "SWU") swuData[Date].push(Value);
      else if (key === "RHS") rhsData[Date].push(Value);
      else if (key === "U308") u308Data[Date].push(Value);
    });
  }

  // Calculate averages for each date
  const prepareSeries = (data) => {
    return Object.keys(data).map((date) => {
      const average =
        data[date].reduce((acc, val) => acc + val, 0) / data[date].length;
      return { x: date, y: average };
    });
  };

  const series = [
    {
      name: "SWU",
      data: prepareSeries(swuData),
    },
    {
      name: "RHS",
      data: prepareSeries(rhsData),
    },
    {
      name: "U308",
      data: prepareSeries(u308Data),
    },
  ];

  // Chart options
  const options = {
    chart: {
      type: "line",
      height: 350,
      background: "#", // Dark background (tailwind black-900)
      toolbar: {
        show: false, // Remove hamburger menu
      },
      zoom: {
        enabled: false, // Disable zooming when scrolling
      },
    },
    tooltip: {
      theme: "dark", // Dark-themed tooltips
    },
    xaxis: {
      type: "category",
      title: {
        // text: "Date",
        style: {
          color: "#9ca3afa2",
        },
      },
      labels: {
        style: {
          colors: "#9ca3afa2", // Light labels for X-axis
          fontSize: 2,
        },
      },
      axisBorder: {
        show: true,
        color: "#9ca3afa2", // Change this to the desired color for the X-axis line
      },
      axisTicks: {
        show: true,
        color: "#9ca3afa2", // Change this to the desired color for the tick marks
      },
    },
    grid: {
      borderColor: "#2727274b",
    },
    legend: {
      show: false,
    },
    yaxis: {
      title: {
        // text: "Value",
        style: {
          color: "#9ca3afa2",
        },
      },
      labels: {
        style: {
          colors: "#9ca3afa2", // Light labels for X-axis
        //   fontSize: 2,
        },
      },
    },
    colors: ["#087d5a", "#08c089", "#5ad8b3"],
    dataLabels: {
      enabled: false,
    },
    stroke: {
      curve: "smooth",
      width: 3, // Set the desired line width here
    },
    title: {
      //   text: "Enrichment and Conversion Prices",
      style: {
        color: "#9ca3afa2",
      },
    },
  };

  return (
    <div className="bg-zinc-800/4 borde border-[#373535] rounded-lg shadow-md p- px-">
      <div className="-ml-[16px] pr-2">
        <Chart options={options} series={series} type="line" height={240} />
      </div>
      <h1 className="font-medium w-[99%] text-white text-lg lg:text-xl mt-2">
        Enrichment And Conversion Prices Continue To Rise
      </h1>
    </div>
  );
};

export default Data1EnrichmentConversion;
