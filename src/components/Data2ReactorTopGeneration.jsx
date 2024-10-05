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
      borderColor: "#ffffff14", // Grid line color
    },
    title: {
      // text: "Top Generation Reactors 2023", // Chart title
      align: "left",
      style: {
        color: "#ffffff7e", // Title color
      },
    },
    plotOptions: {
      bar: {
        horizontal: false,
        borderRadius: 4,
        dataLabels: {
          enabled: false, // Disable data labels
        },
      },
    },
    xaxis: {
      categories: chartData.labels,
      labels: {
        style: {
          colors: "white", // X-axis label color
          fontSize: "10px",
        },
      },
    },
    yaxis: {
      title: {
        text: "Generation (TWh)", // Y-axis title
        style: {
          color: "white", // Y-axis title color
        },
      },
      labels: {
        style: {
          colors: "white", // Y-axis label color
        },
      },
      min: 0, // Y-axis minimum value
    },
    legend: {
      position: "top",
      horizontalAlign: "center",
      labels: {
        colors: "white", // Legend text color
      },
    },
    tooltip: {
      enabled: true, // Enable tooltips
      theme: "dark", // Tooltip theme
      style: {
        fontSize: "12px", // Tooltip font size
        color: "white", // Tooltip text color
      },
      x: {
        show: true, // Show x value
      },
      y: {
        formatter: (value) => `${value}`, // Format y-axis values
      },
    },
    colors: ["#9966FF"], // Bar color
  };

  return (
    <div className="border border-[#373535] rounded-lg shadow-md p-5 px-7">
      <div className="py-1 h-auto sm:h-[400px] w-full">
        {/* ApexCharts Bar Chart */}
        <Chart
          options={chartOptions}
          series={chartData.series}
          type="bar"
          height="100%"
        />
      </div>

      <h1 className="font-medium text-white/60 text-center text-md py-1">
        Top Generation 2023
      </h1>
    </div>
  );
};

export default Data2ReactorTopGeneration;
