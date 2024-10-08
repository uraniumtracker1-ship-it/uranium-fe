// import React from "react";
// import Chart from "react-apexcharts";

// const Data2AgeOfReactorsChart = () => {
//   // Data and options for the chart
//   const data = {
//     labels: Array.from({ length: 53 }, (_, i) => i + 1), // Age of reactors (1 to 53 years)
//     series: [
//       {
//         name: "Capacity Factor (%)",
//         data: [
//           80, 82, 84, 83, 85, 86, 88, 87, 89, 90, 87, 85, 83, 82, 80, 82, 81,
//           78, 79, 76, 75, 73, 74, 77, 78, 81, 82, 84, 85, 87, 88, 89, 90, 91,
//           92, 93, 94, 95, 96, 97, 98, 96, 94, 93, 92, 90, 91, 92, 93, 94, 95,
//           96, 94,
//         ], // Sample data (capacity factor)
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
//         color: "#9ca3afa2", // Title color
//         fontSize: "13px", // Title font size
//         fontWeight: 300,
//       },
//     },
//     xaxis: {
//       categories: data.labels,
//       title: {
//         text: "Age of Reactor (years)",
//         style: {
//           color: "#9ca3afa2", // X-axis title color
//           fontSize: 12,
//           fontWeight: 200,
//         },
//       },
//       axisBorder: {
//         show: true,
//         color: "#9ca3afa2", // Change this to the desired color for the X-axis line
//       },
//       axisTicks: {
//         show: true,
//         color: "#9ca3afa2", // Change this to the desired color for the tick marks
//       },
//       labels: {
//         style: {
//           colors: "#9ca3afa2", // X-axis labels color
//         },
//       },
//       grid: {
//         color: "#2727274b", // Gridline color
//       },
//     },
//     yaxis: {
//       title: {
//         text: "Capacity Factor (%)",
//         style: {
//           color: "#9ca3afa2", // Y-axis title color
//           fontSize: 12,
//           fontWeight: 200,
//         },
//       },
//       labels: {
//         style: {
//           colors: "#9ca3afa2", // Y-axis labels color
//         },
//       },
//       grid: {
//         color: "rgba(255, 255, 255, 0.1)", // Gridline color
//       },
//       min: 0, // Start y-axis at 0
//       max: 100, // Set max y-axis value
//     },
//     tooltip: {
//       theme: "dark", // Tooltip theme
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
//         className="border border-[#373535] rounded-lg shadow-md p-7 px-7 mt-8"
//         style={{ height: "400px" }}
//       >
//         <Chart
//           options={options}
//           series={data.series}
//           type="line"
//           height="100%" // Full height
//         />
//       </div>
//     </div>
//   );
// };

// export default Data2AgeOfReactorsChart;

import React from "react";
import Chart from "react-apexcharts";

const Data2AgeOfReactorsChart = () => {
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
      curve: "straight", // Smooth curve for wave effect
      width: 2, // Line width
    },
    colors: ["#1DBF8D"], // Line color
    title: {
      text: "Mean Capacity Factor 2019-2023 by Age of Reactor",
      align: "center", // Align the title to center
      margin: 10, // Margin between chart and title
      style: {
        color: "#9ca3afa2", // Title color
        fontSize: "13px", // Title font size
        fontWeight: 300,
      },
    },
    xaxis: {
      categories: data.labels,
      title: {
        text: "Age of Reactor (years)",
        style: {
          color: "#9ca3afa2", // X-axis title color
          fontSize: 12,
          fontWeight: 200,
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
      labels: {
        style: {
          colors: "#9ca3afa2", // X-axis labels color
        },
      },
      grid: {
        color: "#2727274b", // Gridline color
      },
    },
    yaxis: {
      title: {
        text: "Capacity Factor (%)",
        style: {
          color: "#9ca3afa2", // Y-axis title color
          fontSize: 12,
          fontWeight: 200,
        },
      },
      labels: {
        style: {
          colors: "#9ca3afa2", // Y-axis labels color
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
      borderColor: "#2727274b", // Grid line color
    },
  };

  return (
    <div>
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

export default Data2AgeOfReactorsChart;
