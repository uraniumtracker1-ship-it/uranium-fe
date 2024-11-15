
import React from "react";
import { data } from "../nuclear_power_generation"; // Assuming this file exports your data
import Chart from "react-apexcharts";

const Data2NuclearElectricity = () => {
  const categories = data.data.map((item) => item.year);
  const series = data.regions
    .map((region) => ({
      name: region,
      data: data.data.map((item) => item[region]), // Get the data for each region for each year
    }))
    .reverse();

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
      categories: categories,
      labels: {
        style: {
          colors: "#9ca3afa2",
          fontSize: "10px",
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
      labels: {
        style: {
          colors: "#9ca3afa2",
        },
      },
      min: 0,
      // max: 3000,
    },
    legend: {
      show: false,
    },
    tooltip: {
      theme: "dark",
      shared: true,
      intersect: false,
      formatter: function (val, { series, seriesIndex, dataPointIndex }) {
        const year = categories[dataPointIndex];

        // Reverse the series array to display the regions in reverse order
        const reversedValues = series
          .reverse() // Reverse the series array
          .map((serie) => (
            <div key={serie.name}>
              <strong>{serie.name}:</strong> {serie.data[dataPointIndex]}
            </div>
          ))
          .join("");

        return (
          <div>
            <strong>Year: {year}</strong>
            {reversedValues}
          </div>
        );
      },
    },
    grid: {
      borderColor: "#2727274b",
    },
    colors: [
      "#087d5a", // color for region 1
      "#4DEBC0", // color for region 2
      "#A6F1E2", // color for region 3
      "#1d9579", // color for region 4
      "#1DBF8D", // color for region 5
      "#027752", // color for region 6
    ],
  };

  return (
    <div className="bg-zinc-800/4 p-4 px-7 border border-[#373535] rounded-lg shadow-md">
      <div>
        <h1 className="font-medium text-white text-lg lg:text-xl mt-2">
          Nuclear Electricity
        </h1>
        <p className="text-white/70 text-[15px] mt-2 font-light">
          Nuclear reactors generated a total of 2602 TWh of electricity in 2023,
          up 58 TWh from 2544 TWh in 2022, but still down 51 TWh on the 2653 TWh
          generated in 2021. A key contributor to the recovery in 2023 was the
          42 TWh increase in generation in France.
        </p>
        <p className="mt-2 font-light text-white/70 text-sm">
          source:{" "}
          <a
            target="_blank"
            rel="noopener noreferrer"
            className="text-white/50 hover:text-lime2 transition-all duration-200"
            href="https://world-nuclear.org/"
          >
            world-nuclear.org
          </a>
        </p>
      </div>
      <div className="-ml-[16px] pr-2 mt-7">
        <Chart options={chartOptions} series={series} type="bar" height={420} />
      </div>
    </div>
  );
};

export default Data2NuclearElectricity;
