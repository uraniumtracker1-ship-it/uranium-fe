import React from "react";
import Chart from "react-apexcharts";

const Data2AgeOfReactors = () => {
  // Data and options for the chart
  const data = {
    labels: Array.from({ length: 53 }, (_, i) => i + 1), // Age of reactors (1 to 53 years)
    series: [
      {
        name: "Capacity Factor (%)",
        data: [
          80, 82, 84, 83, 85, 86, 88, 87, 89, 90, 87, 85, 83, 82, 80, 82, 81,
          78, 79, 76, 75, 73, 74, 77, 78, 81, 82, 84, 85, 87, 88, 89, 90, 91,
          92, 93, 94, 95, 96, 97, 98, 96, 94, 93, 92, 90, 91, 92, 93, 94, 95,
          96, 94,
        ], // Sample data (capacity factor)
      },
    ],
  };

  const options = {
    chart: {
      type: "line", // Specify the chart type
      background: "#", // Dark background
      toolbar: {
        show: false, // Hide toolbar
      },
      zoom: {
        enabled: false, // Disable zooming
      },
    },
    stroke: {
      curve: "smooth", // Smooth curve for wave effect
      width: 2, // Line width
    },
    colors: ["rgba(75, 192, 192, 1)"], // Line color
    title: {
      text: "Mean Capacity Factor 2019-2023 by Age of Reactor",
      align: "center", // Align the title to center
      margin: 10, // Margin between chart and title
      style: {
        color: "white", // Title color
        fontSize: "13px", // Title font size
        fontWeight: 300,
      },
    },
    xaxis: {
      categories: data.labels,
      title: {
        text: "Age of Reactor (years)",
        style: {
          color: "white", // X-axis title color
          fontSize: 12,
          fontWeight: 200,
        },
      },
      labels: {
        style: {
          colors: "white", // X-axis labels color
        },
      },
      grid: {
        color: "rgba(255, 255, 255, 0.1)", // Gridline color
      },
    },
    yaxis: {
      title: {
        text: "Capacity Factor (%)",
        style: {
          color: "white", // Y-axis title color
          fontSize: 12,
          fontWeight: 200,
        },
      },
      labels: {
        style: {
          colors: "white", // Y-axis labels color
        },
      },
      grid: {
        color: "rgba(255, 255, 255, 0.1)", // Gridline color
      },
      min: 0, // Start y-axis at 0
      max: 100, // Set max y-axis value
    },
    tooltip: {
      theme: "dark", // Tooltip theme
      y: {
        formatter: (value) => `${value}%`, // Tooltip format
      },
    },
    grid: {
      borderColor: "#444", // Grid line color
    },
  };

  return (
    <div className="bg-black1 rounded-sm w-full mt-20">
      <h1 className="font-bold text-black1 text-start text-xl mt-3 bg-gradient-to-r from-lime2 via-lime2/60 to-transparent py-1 pl-4 pr-14 w-fit">Age Of Reactors</h1>
      <p className="text-white/35 text-[14px] mt-2">
        There is no overall age-related decline in nuclear reactor performance,
        although there is some variation, with lower average capacity factors
        for those reactors between 25 and 35 years of operation and higher than
        average capacity factors for those reactors exceeding 45 years of
        operation.
      </p>

      <div
        className="border border-[#373535] rounded-lg shadow-md p-7 px-7 mt-8"
        style={{ height: "400px" }}
      >
        <Chart
          options={options}
          series={data.series}
          type="line"
          height="100%" // Full height
        />
      </div>
    </div>
  );
};

export default Data2AgeOfReactors;
