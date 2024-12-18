// import Chart from "react-apexcharts";

// const Data2AgeOfReactorsChart = () => {
//   // Extracting the given data for capacity factor and reactor age
//   const reactorData = [
//     { age_of_reactor_years: 1, capacity_factor_percent: 78 },
//     { age_of_reactor_years: 2, capacity_factor_percent: 79 },
//     { age_of_reactor_years: 3, capacity_factor_percent: 80 },
//     { age_of_reactor_years: 4, capacity_factor_percent: 86 },
//     { age_of_reactor_years: 5, capacity_factor_percent: 82 },
//     { age_of_reactor_years: 6, capacity_factor_percent: 83 },
//     { age_of_reactor_years: 7, capacity_factor_percent: 84 },
//     { age_of_reactor_years: 8, capacity_factor_percent: 85 },
//     { age_of_reactor_years: 9, capacity_factor_percent: 88 },
//     { age_of_reactor_years: 10, capacity_factor_percent: 86 },
//     { age_of_reactor_years: 11, capacity_factor_percent: 89 },
//     { age_of_reactor_years: 12, capacity_factor_percent: 89 },
//     { age_of_reactor_years: 13, capacity_factor_percent: 87 },
//     { age_of_reactor_years: 14, capacity_factor_percent: 95 },
//     { age_of_reactor_years: 15, capacity_factor_percent: 87 },
//     { age_of_reactor_years: 16, capacity_factor_percent: 86 },
//     { age_of_reactor_years: 17, capacity_factor_percent: 85 },
//     { age_of_reactor_years: 18, capacity_factor_percent: 92 },
//     { age_of_reactor_years: 19, capacity_factor_percent: 79 },
//     { age_of_reactor_years: 20, capacity_factor_percent: 79 },
//     { age_of_reactor_years: 21, capacity_factor_percent: 86 },
//     { age_of_reactor_years: 22, capacity_factor_percent: 78 },
//     { age_of_reactor_years: 23, capacity_factor_percent: 74 },
//     { age_of_reactor_years: 24, capacity_factor_percent: 79 },
//     { age_of_reactor_years: 25, capacity_factor_percent: 77 },
//     { age_of_reactor_years: 26, capacity_factor_percent: 80 },
//     { age_of_reactor_years: 27, capacity_factor_percent: 74 },
//     { age_of_reactor_years: 28, capacity_factor_percent: 72 },
//     { age_of_reactor_years: 29, capacity_factor_percent: 73 },
//     { age_of_reactor_years: 30, capacity_factor_percent: 82 },
//     { age_of_reactor_years: 31, capacity_factor_percent: 85 },
//     { age_of_reactor_years: 32, capacity_factor_percent: 78 },
//     { age_of_reactor_years: 33, capacity_factor_percent: 82 },
//     { age_of_reactor_years: 34, capacity_factor_percent: 79 },
//     { age_of_reactor_years: 35, capacity_factor_percent: 82 },
//     { age_of_reactor_years: 36, capacity_factor_percent: 79 },
//     { age_of_reactor_years: 37, capacity_factor_percent: 80 },
//     { age_of_reactor_years: 38, capacity_factor_percent: 82 },
//     { age_of_reactor_years: 39, capacity_factor_percent: 82 },
//     { age_of_reactor_years: 40, capacity_factor_percent: 83 },
//     { age_of_reactor_years: 41, capacity_factor_percent: 78 },
//     { age_of_reactor_years: 42, capacity_factor_percent: 76 },
//     { age_of_reactor_years: 43, capacity_factor_percent: 75 },
//     { age_of_reactor_years: 44, capacity_factor_percent: 80 },
//     { age_of_reactor_years: 45, capacity_factor_percent: 82 },
//     { age_of_reactor_years: 46, capacity_factor_percent: 82 },
//     { age_of_reactor_years: 47, capacity_factor_percent: 87 },
//     { age_of_reactor_years: 48, capacity_factor_percent: 87 },
//     { age_of_reactor_years: 49, capacity_factor_percent: 92 },
//     { age_of_reactor_years: 50, capacity_factor_percent: 90 },
//     { age_of_reactor_years: 51, capacity_factor_percent: 88 },
//     { age_of_reactor_years: 52, capacity_factor_percent: 93 },
//     { age_of_reactor_years: 53, capacity_factor_percent: 95 },
//     { age_of_reactor_years: 53, capacity_factor_percent: 89 },
//   ];

//   // Data and options for the chart
//   const data = {
//     labels: reactorData.map((item) => item.age_of_reactor_years),
//     series: [
//       {
//         name: "Capacity Factor (%)",
//         data: reactorData.map((item) => item.capacity_factor_percent),
//       },
//     ],
//   };

//   const options = {
//     chart: {
//       type: "line", // Specify the chart type
//       background: "#", // Dark background
//       toolbar: {
//         show: false, // Hide toolbar
//       },
//       zoom: {
//         enabled: false, // Disable zooming
//       },
//     },
//     stroke: {
//       curve: "straight", // Smooth curve for wave effect
//       width: 2, // Line width
//     },
//     colors: ["#1DBF8D"], // Line color
//     title: {
//       text: "Mean Capacity Factor 2019-2023 by Age of Reactor",
//       align: "center", // Align the title to center
//       margin: 10, // Margin between chart and title
//       style: {
//         color: "#494949a1", // Title color
//         fontSize: 1, // Title font size
//         fontWeight: 300,
//       },
//     },
//     xaxis: {
//       categories: data.labels,
//       title: {
//         // text: "Age of Reactor (years)",
//       },
//       axisBorder: {
//         show: false,
//         color: "#494949a1", // Change this to the desired color for the X-axis line
//       },
//       axisTicks: {
//         show: false,
//         color: "#494949a1", // Change this to the desired color for the tick marks
//       },
//       labels: {
//         style: {
//           color: "#494949a1", // X-axis title color
//           fontSize: 1,
//           // fontWeight: 200,
//         },
//       },
//       grid: {
//         color: "#3333333e", // Gridline color
//       },
//     },
//     yaxis: {
//       title: {
//         // text: "Capacity Factor (%)",
//       },
//       labels: {
//         style: {
//           color: "#494949a1", // X-axis title color
//           fontSize: 1,
//           // fontWeight: 200,
//         },
//       },
//       grid: {
//         color: "rgba(255, 255, 255, 0.1)", // Gridline color
//       },
//       min: 0, // Start y-axis at 0
//       max: 100, // Set max y-axis value
//     },
//     tooltip: {
//       theme: "light", // Tooltip theme
//       y: {
//         formatter: (value) => `${value}%`, // Tooltip format
//       },
//     },
//     grid: {
//       borderColor: "#2727274b", // Grid line color
//     },
//   };

//   return (
//     <div>
//       <div
//         className=" border-date/20 rounded-lg  mt-3 -ml-[30px] pr-2"
//         // style={{ height: "400px" }}
//       >
//         <Chart
//           options={options}
//           series={data.series}
//           type="line"
//           height={260} // Full height
//         />
//       </div>
//     </div>
//   );
// };

// export default Data2AgeOfReactorsChart;

import React from "react";
import Chart from "react-apexcharts";

const Data2AgeOfReactorsChart = ({ fontSize, legend = false,
  height = 260,   }) => {
  // Extracting the given data for capacity factor and reactor age
  const reactorData = [
    { age_of_reactor_years: 1, capacity_factor_percent: 78 },
    { age_of_reactor_years: 2, capacity_factor_percent: 79 },
    { age_of_reactor_years: 3, capacity_factor_percent: 80 },
    { age_of_reactor_years: 4, capacity_factor_percent: 86 },
    { age_of_reactor_years: 5, capacity_factor_percent: 82 },
    { age_of_reactor_years: 6, capacity_factor_percent: 83 },
    { age_of_reactor_years: 7, capacity_factor_percent: 84 },
    { age_of_reactor_years: 8, capacity_factor_percent: 85 },
    { age_of_reactor_years: 9, capacity_factor_percent: 88 },
    { age_of_reactor_years: 10, capacity_factor_percent: 86 },
    { age_of_reactor_years: 11, capacity_factor_percent: 89 },
    { age_of_reactor_years: 12, capacity_factor_percent: 89 },
    { age_of_reactor_years: 13, capacity_factor_percent: 87 },
    { age_of_reactor_years: 14, capacity_factor_percent: 95 },
    { age_of_reactor_years: 15, capacity_factor_percent: 87 },
    { age_of_reactor_years: 16, capacity_factor_percent: 86 },
    { age_of_reactor_years: 17, capacity_factor_percent: 85 },
    { age_of_reactor_years: 18, capacity_factor_percent: 92 },
    { age_of_reactor_years: 19, capacity_factor_percent: 79 },
    { age_of_reactor_years: 20, capacity_factor_percent: 79 },
    { age_of_reactor_years: 21, capacity_factor_percent: 86 },
    { age_of_reactor_years: 22, capacity_factor_percent: 78 },
    { age_of_reactor_years: 23, capacity_factor_percent: 74 },
    { age_of_reactor_years: 24, capacity_factor_percent: 79 },
    { age_of_reactor_years: 25, capacity_factor_percent: 77 },
    { age_of_reactor_years: 26, capacity_factor_percent: 80 },
    { age_of_reactor_years: 27, capacity_factor_percent: 74 },
    { age_of_reactor_years: 28, capacity_factor_percent: 72 },
    { age_of_reactor_years: 29, capacity_factor_percent: 73 },
    { age_of_reactor_years: 30, capacity_factor_percent: 82 },
    { age_of_reactor_years: 31, capacity_factor_percent: 85 },
    { age_of_reactor_years: 32, capacity_factor_percent: 78 },
    { age_of_reactor_years: 33, capacity_factor_percent: 82 },
    { age_of_reactor_years: 34, capacity_factor_percent: 79 },
    { age_of_reactor_years: 35, capacity_factor_percent: 82 },
    { age_of_reactor_years: 36, capacity_factor_percent: 79 },
    { age_of_reactor_years: 37, capacity_factor_percent: 80 },
    { age_of_reactor_years: 38, capacity_factor_percent: 82 },
    { age_of_reactor_years: 39, capacity_factor_percent: 82 },
    { age_of_reactor_years: 40, capacity_factor_percent: 83 },
    { age_of_reactor_years: 41, capacity_factor_percent: 78 },
    { age_of_reactor_years: 42, capacity_factor_percent: 76 },
    { age_of_reactor_years: 43, capacity_factor_percent: 75 },
    { age_of_reactor_years: 44, capacity_factor_percent: 80 },
    { age_of_reactor_years: 45, capacity_factor_percent: 82 },
    { age_of_reactor_years: 46, capacity_factor_percent: 82 },
    { age_of_reactor_years: 47, capacity_factor_percent: 87 },
    { age_of_reactor_years: 48, capacity_factor_percent: 87 },
    { age_of_reactor_years: 49, capacity_factor_percent: 92 },
    { age_of_reactor_years: 50, capacity_factor_percent: 90 },
    { age_of_reactor_years: 51, capacity_factor_percent: 88 },
    { age_of_reactor_years: 52, capacity_factor_percent: 93 },
    { age_of_reactor_years: 53, capacity_factor_percent: 95 },
    { age_of_reactor_years: 53, capacity_factor_percent: 89 },
  ];

  // Data and options for the chart
  const data = {
    labels: reactorData.map((item) => item.age_of_reactor_years),
    series: [
      {
        name: "Capacity Factor (%)",
        data: reactorData.map((item) => item.capacity_factor_percent),
      },
    ],
  };

  const options = {
    chart: {
      type: "line",
      background: "#",
      toolbar: { show: false },
      zoom: { enabled: false },
    },
    legend: {
      show: legend,
    },
    stroke: {
      curve: "straight",
      width: 2,
    },
    colors: ["#1DBF8D"],
    title: {
      text: "Mean Capacity Factor 2019-2023 by Age of Reactor",
      align: "center",
      margin: 10,
      style: {
        color: "#494949a1",
        fontSize: `${fontSize}px`, // Dynamic font size
        fontWeight: 300,
      },
    },
    xaxis: {
      categories: data.labels,
      axisBorder: { show: false, color: "#494949a1" },
      axisTicks: { show: false, color: "#494949a1" },
      labels: {
        style: {
          color: "#494949a1",
          fontSize: `${fontSize}px`, // Dynamic font size
        },
      },
    },
    yaxis: {
      labels: {
        style: {
          color: "#494949a1",
          fontSize: `${fontSize}px`, // Dynamic font size
        },
      },
      min: 0,
      max: 100,
    },
    tooltip: {
      theme: "light",
      y: {
        formatter: (value) => `${value}%`,
      },
    },
    grid: {
      borderColor: "#2727274b",
    },
  };

  return (
    <div>
      <div className="border-date/20 rounded-lg mt-3 -ml-[30px] pr-2">
        <Chart
          options={options}
          series={data.series}
          type="line"
          height={height}
        />
      </div>
    </div>
  );
};

export default Data2AgeOfReactorsChart;
