import React from "react";
import Chart from "react-apexcharts";

const Data2ReactorTopGeneration = ({ data }) => {
  // Prepare the generation data
  const generationData = data.Top_Generation_2023.map((reactor) =>
    parseFloat(reactor.Total_Generation_TWh)
  );

  // Prepare chart data
  const chartData = {
    labels: data.Top_Generation_2023.map((reactor) => reactor.Reactor_Name), // Reactor names
    series: [
      {
        name: "Total Generation (TWh)",
        data: generationData, // Total generation in TWh
      },
    ],
  };

  // Chart options
  const chartOptions = {
    chart: {
      type: "bar", // Set chart type to bar
      height: "100%",
      toolbar: {
        show: false,
      },
      zoom: {
        enabled: false,
      },
    },
    grid: {
      borderColor: "#2727274b", // Grid line color
    },
    title: {
      // text: "Top Generation Reactors 2023", // Chart title
      align: "left",
      style: {
        color: "#9ca3afa2", // Title color
      },
    },
    plotOptions: {
      bar: {
        horizontal: false,
        borderRadius: 2,
        dataLabels: {
          enabled: false, // Disable data labels
          position:'top',
        },
      },
    },
    xaxis: {
      categories: chartData.labels,
      labels: {
        style: {
          colors: "#9ca3afa2", // X-axis label color
          fontSize: "10px",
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
    yaxis: {
      title: {
        // text: "Generation (TWh)", // Y-axis title
        style: {
          color: "#9ca3afa2", // Y-axis title color
        },
      },
      labels: {
        style: {
          colors: "#9ca3afa2", // Y-axis label color
        },
      },
      min: 0, // Y-axis minimum value
    },
    legend: {
      position: "top",
      horizontalAlign: "center",
      labels: {
        colors: "#9ca3afa2", // Legend text color
      },
    },
    tooltip: {
      enabled: true, // Enable tooltips
      theme: "dark", // Tooltip theme
      style: {
        fontSize: "12px", // Tooltip font size
        color: "#9ca3afa2", // Tooltip text color
      },
      x: {
        show: true, // Show x value
      },
      y: {
        formatter: (value) => `${value}`, // Format y-axis values
      },
    },
    colors: ["#1DBF8D"], // Bar color
  };

  return (
    <div className="bg-zinc-800/4 borde border-[#373535] rounded-lg shadow-md p- px-">
      <div className="-ml-[16px] pr-2">
        {/* ApexCharts Bar Chart */}
        <Chart
          options={chartOptions}
          series={chartData.series}
          type="bar"
          height={260}
        />
      </div>

      <h1 className="font-medium text-white/60 text-start text-[14px] lg:text-[16px] mt-2">
        Top Generation 2023
      </h1>
      <p className="mt-1 font-light text-white/70 text-sm">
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

export default Data2ReactorTopGeneration;
