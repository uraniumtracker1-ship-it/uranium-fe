import React from "react";
import ReactApexChart from "react-apexcharts";
import { smrMarketData } from "../smr_chart";

const Data6SMRMarketSizeChart = () => {
  const { title, source, data } = smrMarketData;

  const options = {
    chart: {
      type: "bar",
      background: "transparent",
      toolbar: {
        show: false,
      },
      zoom: {
        enabled: false,
      },
    },
    plotOptions: {
      bar: {
        borderRadius: 0,
        horizontal: false,
        columnWidth: "50%",
      },
    },
    dataLabels: {
      enabled: false,
    },
    colors: ["#04a676"],
    legend: {
      show: false,
    },
    grid: {
      borderColor: "#33333361",
      yaxis: {
        lines: {
          show: true,
        },
      },
    },
    xaxis: {
      categories: data.map((item) => item.year),
      labels: {
        style: {
          colors: "#9ca3afa2",
          fontSize: "11.5px",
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
    yaxis: {
      min: 0,
      max: 9,
      tickAmount: 9,
      labels: {
        style: {
          colors: "#9ca3afa2",
        },
        formatter: (value) => `${value.toFixed(1)}`,
      },
    },
    theme: {
      mode: "dark",
    },
    tooltip: {
      theme: "dark",
      y: {
        formatter: (value) => `$${value} Billion`,
      },
    },
    markers: {
      size: 0,
    },
  };

  const series = [
    {
      name: "Market Size",
      data: data.map((item) => item.value),
    },
  ];

  return (
    <div className="w-full mx-auto p-1 py-3 md:p-4 bg-zinc-800/20 rounded-md">
      <h1 className="font-medium text-white text-lg lg:text-xl px-4">
        {title}
      </h1>
      <p className="mt-2 font-light text-white/70 text-sm px-4">
        source:{" "}
        <a
          target="_blank"
          className="text-white/50 hover:text-blue-400 transition-all duration-200"
          href={`https://${source}`}
        >
          {source}
        </a>
      </p>
      <div className="h-[340px] mt-4">
        <ReactApexChart
          options={options}
          series={series}
          type="bar"
          height="100%"
        />
      </div>
    </div>
  );
};

export default Data6SMRMarketSizeChart;
