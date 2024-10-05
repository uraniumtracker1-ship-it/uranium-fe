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
      borderColor: "#ffffff14", // Optional: set grid color
    },
    title: {
      // text: "Nuclear Reactors by Region",
      align: "left",
      style: {
        color: "#ffffff7e", // Chart title color
      },
    },
    stroke: {
      curve: "smooth", // Smooth lines
      width: 3,
    },
    xaxis: {
      categories: regions,
      labels: {
        style: {
          colors: "white", // X-axis labels color
        },
      },
    },
    yaxis: {
      title: {
        text: undefined,
      },
      labels: {
        style: {
          colors: "white", // Y-axis labels color
        },
      },
      min: 0, // Ensure the y-axis starts from 0
    },
    legend: {
      position: "top",
      horizontalAlign: "center",
      labels: {
        colors: "white", // Legend text color
      },
    },
    tooltip: {
      enabled: true, // Ensure tooltips are enabled
      theme: "dark", // Tooltip theme
      style: {
        fontSize: "12px", // Tooltip font size
        color: "white", // Tooltip text color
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
      "rgba(75, 192, 192, 1)", // Operational Reactors color
      "rgba(255, 159, 64, 1)", // Under Construction color
      "rgba(153, 102, 255, 1)", // Planned Reactors color
    ],
  };

  return (
    <div className="border border-[#373535] rounded-lg shadow-md p-5 px-7">
      <div className="py-1 h-auto sm:h-[400px] w-full">
        {/* ApexCharts Line Chart */}
        <Chart
          options={chartOptions}
          series={chartData.series}
          type="line"
          height="100%"
        />
      </div>
      <h1 className="font-bold mt-6 text-white text-xl">Nuclear Reactor</h1>
      <p className="text-white/40 text-[15px] mt-2 font-light">
        {data.title}. <br /> The Nuclear Reactors by Region chart displays the number
        of operational, under-construction, and planned reactors across regions,
        using teal, orange, and purple colors for easy comparison.
      </p>
    </div>
  );
};

export default Data2NuclearReactor;
