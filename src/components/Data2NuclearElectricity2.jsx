import Chart from "react-apexcharts";
import { useState } from "react";

const Data2NuclearElectricity2 = () => {
  // Data points based on the chart provided in the image
  const series = [
    {
      //   name: "Total Electricity Supplied",
      data: [
        10, 14, 25, 50, 90, 130, 180, 230, 280, 350, 400, 470, 500, 530, 580,
        630, 670, 700, 750, 800, 830, 860, 890, 910, 930, 960, 980, 1000, 1010,
        1030, 1050, 1070, 1090, 1100, 1120, 1140, 1150, 1160, 1150, 1130, 1100,
        1080, 1060, 1030, 1010, 1020, 1040, 1080,
      ], // These data points match the bars in the chart
    },
  ];

  const options = {
    chart: {
      type: "bar",
      height: 350,
      toolbar: {
        show: false,
      },
      background: "#", // Dark background color
    },
    plotOptions: {
      bar: {
        horizontal: false,
        columnWidth: "60%",
      },
    },
    dataLabels: {
      enabled: false,
    },
    xaxis: {
      categories: [
        1970, 1972, 1974, 1976, 1978, 1980, 1982, 1984, 1986, 1988, 1990, 1992,
        1994, 1996, 1998, 2000, 2002, 2004, 2006, 2008, 2010, 2012, 2014, 2016,
        2018, 2020, 2022,
      ], // Corrected years based on the image you provided
      labels: {
        style: {
          colors: "#9ca3afa2", // White labels for dark theme
          fontSize: "9px",
        },
      },
      title: {
        // text: "Year",
        style: {
          color: "#9ca3afa2",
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
      labels: {
        style: {
          colors: "#9ca3afa2", // White labels for dark theme
        },
      },
      title: {
        // text: "Total Electricity Supplied",
        style: {
          color: "#9ca3afa2",
        },
      },
    },
    grid: {
      borderColor: "#2727274b", // Darker grid lines for dark theme
    },
    tooltip: {
      theme: "dark",
    },
    colors: ["#1DBF8D"],
  };

  return (
    <div className="bg-zinc-800/4 borde border-[#373535] rounded-lg shadow-md">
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
            className="text-white/50 hover:text-lime2 transition-all duration-200"
            href="https://world-nuclear.org/"
          >
            world-nuclear.org
          </a>
        </p>
      </div>
      <div className="-ml-[16px] pr-2">
        <Chart options={options} series={series} type="bar" height={350} />
      </div>
    </div>
  );
};

export default Data2NuclearElectricity2;
