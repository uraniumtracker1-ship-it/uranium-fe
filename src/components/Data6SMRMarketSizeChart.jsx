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
      borderColor: "#6d6a6a3c",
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
          colors: "#494949a1",
          fontSize: "11.5px",
        },
      },
      axisBorder: {
        show: true,
        color: "#494949a1",
      },
      axisTicks: {
        show: true,
        color: "#494949a1",
      },
    },
    yaxis: {
      min: 0,
      max: 9,
      tickAmount: 9,
      labels: {
        style: {
          colors: "#494949a1",
        },
        formatter: (value) => `${value.toFixed(1)}`,
      },
    },
    theme: {
      mode: "light",
    },
    tooltip: {
      theme: "light",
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
    <div className="w-full mx-auto p-1 py-6 md:p-4 bg- border border-date/20 rounded-md">
      <div className="h-[340px]">
        <ReactApexChart
          options={options}
          series={series}
          type="bar"
          height="100%"
        />
      </div>
      <div className="mt-4">
        <h1 className="font-medium text-black1/90 text-lg lg:text-xl px-4">
          SMR Market Size
        </h1>
        <p className="mt-2 font-normal text-date text-sm px-4">
          Source:{" "}
          <a
            target="_blank"
            className="text-date hover:text-green transition-all duration-200"
            href={`https://${source}`}
          >
            {source}
          </a>
          <p className="mt-1.5 text-black1/70 text-sm">
            Small Modular Reactors (SMRs) represent a transformative innovation
            in nuclear energy, designed to address the growing global demand for
            clean, reliable, and efficient power. Unlike traditional large-scale
            nuclear reactors, SMRs are compact and scalable, offering the
            flexibility to power small communities, industrial facilities, or
            large-scale grids by combining multiple units. Their modular nature
            allows for streamlined manufacturing processes and on-site assembly,
            significantly reducing construction times and costs...
          </p>
        </p>
      </div>
    </div>
  );
};

export default Data6SMRMarketSizeChart;
