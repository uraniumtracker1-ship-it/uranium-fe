import React from "react";
import Chart from "react-apexcharts";

const Data2NuclearReactor = ({ data }) => {
  // Prepare the data for the chart
  const regions = Object.keys(data.regional_breakdown);
  const operationalData = regions.map(
    (region) => data.regional_breakdown[region].operational
  );
  const underConstructionData = regions.map(
    (region) => data.regional_breakdown[region].under_construction
  );
  const plannedData = regions.map(
    (region) => data.regional_breakdown[region].planned
  );

  // Chart data structure
  const chartData = {
    labels: regions,
    series: [
      {
        name: "Operational Reactors",
        data: operationalData,
      },
      {
        name: "Under Construction",
        data: underConstructionData,
      },
      {
        name: "Planned Reactors",
        data: plannedData,
      },
    ],
  };

  // Chart options
  const chartOptions = {
    chart: {
      type: "line",
      height: "100%",
      toolbar: {
        show: false,
      },
      zoom: {
        enabled: false,
      },
    },
    grid: {
      borderColor: "#2727274b", // Optional: set grid color
    },
    title: {
      // text: "Nuclear Reactors by Region",
      align: "left",
      style: {
        color: "#9ca3afa2", // Chart title color
      },
    },
    stroke: {
      curve: "straight", // Smooth lines
      width: 3,
    },
    xaxis: {
      categories: regions,
      labels: {
        style: {
          colors: "#9ca3afa2", // X-axis labels color
        },
      },
    },
    yaxis: {
      title: {
        text: undefined,
      },
      labels: {
        style: {
          colors: "#9ca3afa2", // Y-axis labels color
        },
      },
      min: 0, // Ensure the y-axis starts from 0
    },
    legend: {
      show: false,
    },
    tooltip: {
      enabled: true, // Ensure tooltips are enabled
      theme: "dark", // Tooltip theme
      style: {
        fontSize: "12px", // Tooltip font size
        color: "#9ca3afa2", // Tooltip text color
      },
      marker: {
        show: true, // Show marker on tooltip
      },

      x: {
        show: true, // Show x value
      },
      y: {
        formatter: (value) => `${value}`, // Custom format for y-axis values
      },
    },
    colors: [
      "#1DBF8D", // Operational Reactors color
      "#087d5a", // Under Construction color
      "#A6F1E2", // Planned Reactors color
    ],
  };

  return (
    <div className="bg-zinc-800/4 borde border-[#373535] rounded-lg shadow-md">
      <div className="-ml-[16px] pr-2">
        {/* ApexCharts Line Chart */}
        <Chart
          options={chartOptions}
          series={chartData.series}
          type="line"
          height={350}
        />
      </div>
      <h1 className="font-medium text-white text-lg lg:text-xl mt-2">
        Nuclear Reactor
      </h1>
      <p className="text-white/70 text-[15px] mt-2 font-light">
        {data.title}. <br /> The Nuclear Reactors by Region chart displays the
        number of operational, under-construction, and planned reactors across
        regions, using teal, orange, and purple colors for easy comparison.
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
  );
};

export default Data2NuclearReactor;
