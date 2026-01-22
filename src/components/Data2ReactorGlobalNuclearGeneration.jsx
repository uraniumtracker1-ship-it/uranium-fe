import React from "react";
import Chart from "react-apexcharts";
import { data } from "../nuclear";
import SEO from "./SEO";

const Data2ReactorGlobalNuclearGeneration = ({
  desc,
  fontSize,
  legend = false,
  height = 370,
}) => {
  // Prepare the generation data
  const generationData = data.global_nuclear_generation_by_year.map(
    (entry) => entry.generation
  );

  // Prepare the years for x-axis
  const years = data.global_nuclear_generation_by_year.map((entry) => entry.year);

  // Simple test data to verify chart is working
  const testData = [56.04, 98.77, 141.07, 172.54, 238.18];
  const testYears = [1970, 1971, 1972, 1973, 1974];

  // Use test data first, then switch to real data
  const useTestData = false;
  
  const finalData = useTestData ? testData : generationData;
  const finalYears = useTestData ? testYears : years;

  // Chart series data - ApexCharts expects this format
  const series = [
    {
      name: "Global Nuclear Generation (TWh)",
      data: finalData,
    },
  ];

  // Chart options for vertical bar chart
  const options = {
    chart: {
      type: "bar",
      height: "100%",
      toolbar: {
        show: false,
      },
    },
    legend: {
      show: legend,
    },
    plotOptions: {
      bar: {
        horizontal: false,
        columnWidth: "70%",
      },
    },
    xaxis: {
      categories: finalYears,
      labels: {
        style: {
          colors: "#494949a1",
          fontSize: fontSize,
        },
        rotateAlways: true,
        rotate: -90,
      },
      axisBorder: {
        show: false,
        color: "#494949a1",
      },
      axisTicks: {
        show: true,
        color: "#f0eded9f",
      },
    },
    yaxis: {
      labels: {
        style: {
          colors: "#494949a1",
          fontSize: fontSize,
        },
      },
    },
    grid: {
      borderColor: "#3333333e",
    },
    tooltip: {
      enabled: true,
      theme: "light",
      style: {
        fontSize: "12px",
        color: "#494949a1",
      },
      x: {
        show: true,
      },
      y: {
        formatter: (value) => `${value} TWh`,
      },
    },
    colors: ["#1DBF8D"],
    dataLabels: {
      enabled: false,
    },
  };

  return (
    <div className="p- bg-green/0 border-date/20 rounded-md">
      <h1 className="font-medium text-black1/90 text-start text-[15px] md:text-[20px] mb-2">
        Global Nuclear Generation
      </h1>
      <p className="mt-1 font-medium text-date text-sm">
        Source:{" "}
        <a
          target="_blank"
          className="text-date hover:text-green2 transition-all duration-200"
          href="https://world-nuclear.org/"
          rel="noreferrer"
        >
          world-nuclear.org
        </a>
      </p>
      <p className="mt-1.5 mb-4 text-black1/70 text-sm">{desc}</p>
      {/* Responsive chart container */}
      <div className="-ml-7 mr-2 rounded-md mt-">
        <Chart
          options={options}
          series={series}
          type="bar"
          height={height}
        />
      </div>
    </div>
  );
};

export default Data2ReactorGlobalNuclearGeneration;
