import React from "react";
import { data } from "../Second-quarter";
import Chart from "react-apexcharts";

const Data5SupplySecondQuarter = () => {
  // Prepare the data for the chart
  const years = data.data.map((item) => item.year);
  const firstQuarterProduction = data.data.map(
    (item) => item.first_quarter || 0
  );
  const secondQuarterProduction = data.data.map(
    (item) => item.second_quarter || 0
  );
  const thirdQuarterProduction = data.data.map(
    (item) => item.third_quarter || 0
  );
  const fourthQuarterProduction = data.data.map(
    (item) => item.fourth_quarter || 0
  );

  const series = [
    { name: "Q1 Production", data: firstQuarterProduction },
    { name: "Q2 Production", data: secondQuarterProduction },
    { name: "Q3 Production", data: thirdQuarterProduction },
    { name: "Q4 Production", data: fourthQuarterProduction },
  ];

  const chartOptions = {
    chart: {
      type: "bar",
      height: 400,

      stacked: true, // Set to true for stacked bar graph
      toolbar: {
        show: false,
      },
      zoom: {
        enabled: false,
      },
    },
    plotOptions: {
      bar: {
        horizontal: false,
        borderRadius: 2,
        dataLabels: {
          position: "top",
          enabled: false, // Disable data labels
        },
      },
    },
    dataLabels: {
      enabled: false, // Disable data labels for the entire chart
    },
    xaxis: {
      categories: years,
      labels: {
        style: {
          colors: "#9ca3afa2",
          fontSize: "11px",
        },
        rotateAlways: true,
        rotate: -45,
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
      title: {
        // text: data.unit, // Assuming your data has a unit field
        style: {
          color: "#9ca3afa2",
          fontSize: "11px",
        },
      },
      labels: {
        style: {
          colors: "#9ca3afa2",
        },
      },
      min: 0,
    },
    legend: {
      show: false,
    },
    tooltip: {
      theme: "dark",
      shared: true, // Enable shared tooltip
      intersect: false, // Disable intersection for better visibility
      formatter: function (val, { series, seriesIndex, dataPointIndex }) {
        const year = years[dataPointIndex];
        const q1 = series[0][dataPointIndex];
        const q2 = series[1][dataPointIndex];
        const q3 = series[2][dataPointIndex];
        const q4 = series[3][dataPointIndex];
        return `
          <strong>${year}</strong><br>
          Q1: ${q1}<br>
          Q2: ${q2}<br>
          Q3: ${q3}<br>
          Q4: ${q4}
        `;
      },
    },
    grid: {
      borderColor: "#2727274b",
    },
    colors: [
      "#087d5a", // color for Q1
      "#4DEBC0", // color for Q2
      "#A6F1E2", // color for Q3
      "#1d9579", // color for Q4
    ],
  };

  return (
    <div className="px-6 md:px-20 mb-24">
      <div className="bg-zinc-800/4 p-4 px-7 border border-[#373535] rounded-lg shadow-md">
        <div>
          <h1 className="font-medium text-white text-lg lg:text-xl mt-2">
            {data.title} {/* Display the chart title */}
          </h1>
          <p className="text-white/70 text-[15px] mt-2 font-light">
            This chart illustrates the production in each quarter.
          </p>
          <p className="mt-2 font-light text-white/70 text-sm">
            source:{" "}
            <a
              target="_blank"
              className="text-white/50 hover:text-lime2 transition-all duration-200"
              href="https://www.eia.gov/uranium/production/quarterly/" // Assuming your data has a source field
            >
              eia.gov
            </a>
          </p>
        </div>
        <div className="mt-7">
          <Chart
            options={chartOptions}
            series={series}
            type="bar"
            height={350}
          />
        </div>
      </div>
    </div>
  );
};

export default Data5SupplySecondQuarter;
