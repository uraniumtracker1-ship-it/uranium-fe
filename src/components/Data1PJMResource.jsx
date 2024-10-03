import React from "react";
import Chart from "react-apexcharts";

const Data1PJMResource = ({ data }) => {
  // Chart options with a focus on clarity
  const chartOptions = {
    chart: {
      type: "line", // Set default to line chart for clarity
      height: 350,
      toolbar: { show: false },
      background: "#", // Dark background
      zoom: {
        enabled: false, // Disable zooming when scrolling
      },
    },
    title: {
      // text: data.graphTitle,
      align: "center",
      style: {
        fontSize: "24px",
        color: "#ffffff",
      },
    },
    xaxis: {
      categories: data.metrics[0].data.map((item) => item.year),
      labels: {
        style: {
          colors: "#ffffff", // X-axis labels color
          fontSize: "9px",
        },
      },
    },
    yaxis: [
      {
        title: {
          // text: data.metrics[0].unit,
          style: {
            color: "#4bc0c0",
          },
        },
        labels: {
          style: {
            colors: "#4bc0c0", // Y-axis labels color
          },
        },
      },
      {
        opposite: true,
        title: {
          // text: data.metrics[1].unit,
          style: {
            color: "#ff6384",
          },
        },
        labels: {
          style: {
            colors: "#ff6384", // Y-axis labels color
          },
        },
      },
    ],
    plotOptions: {
      bar: {
        horizontal: false,
        columnWidth: "60%", // Width of bars
        endingShape: "rounded", // Rounded ends on bars
      },
    },
    colors: ["#4bc0c0", "#ff6384"], // Clean colors for the datasets
    tooltip: {
      shared: true,
      intersect: false,
      theme: "dark", // Tooltip theme
    },
    grid: {
      borderColor: "#", // Darker grid lines
      xaxis: {
        lines: {
          show: true,
        },
      },
    },
    legend: {
      position: "top",
      labels: {
        colors: "#ffffff", // Legend labels color
      },
    },
  };

  // Chart series data
  const series = [
    {
      name: data.metrics[0].name,
      type: "column", // Use column for the first dataset
      data: data.metrics[0].data.map((item) => item.value),
    },
    {
      name: data.metrics[1].name,
      type: "line", // Line for the second dataset
      data: data.metrics[1].data.map((item) => item.value),
    },
  ];

  return (
    <div className="bg-zinc-800/4 border border-[#373535] rounded-lg shadow-md p-5 px-5">
      <Chart options={chartOptions} series={series} type="line" height={350} />

      <h1 className="font-bold text-white  text-lg lg:text-xl mt-4">
        {data.graphTitle}
      </h1>
      {/* <p className="font-medium text-white/70 mt-2 text-center text-[14px]">
        {data.dataSource}
      </p> */}
      {/* Optional additional note */}
      {/* <p className="font-light text-white/35 mt-2 text-[12px]">{data.note}</p> */}
    </div>
  );
};

export default Data1PJMResource;
