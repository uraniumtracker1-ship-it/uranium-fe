// import React from "react";
// import { data } from "../nuclear_power_generation"; // Assuming this file exports your data
// import Chart from "react-apexcharts";

// const Data2NuclearElectricity = ({
//   fontSize,
//   legend = false,
//   height = 360,
// }) => {
//   const categories = data.data.map((item) => item.year);
//   const series = data.regions
//     .map((region) => ({
//       name: region,
//       data: data.data.map((item) => item[region]), // Get the data for each region for each year
//     }))
//     .reverse();

//   const chartOptions = {
//     chart: {
//       type: "bar",
//       height: 400,
//       stacked: true, // Set to true for stacked bar graph
//       toolbar: {
//         show: false,
//       },
//       zoom: {
//         enabled: false,
//       },
//     },
//     plotOptions: {
//       bar: {
//         horizontal: false,
//         borderRadius: 2,
//         dataLabels: {
//           position: "top",
//           enabled: false, // Disable data labels
//         },
//       },
//     },
//     dataLabels: {
//       enabled: false, // Disable data labels for the entire chart
//     },
//     xaxis: {
//       categories: categories,
//       labels: {
//         style: {
//           colors: "#494949a1",
//           fontSize: fontSize, // Dynamic font size for labels
//         },
//         rotateAlways: true,
//         rotate: -45,
//       },
//       axisBorder: {
//         show: false,
//         color: "#bebebea0",
//       },
//       axisTicks: {
//         show: false,
//         color: "#bebebea0",
//       },
//     },
//     yaxis: {
//       labels: {
//         style: {
//           colors: "#494949a1",
//           fontSize: fontSize, // Dynamic font size for labels
//         },
//       },
//       min: 0,
//     },
//     legend: {
//       show: legend,
//     },
//     tooltip: {
//       theme: "light",
//       shared: true,
//       intersect: false,
//     },
//     grid: {
//       borderColor: "#3333333e",
//     },
//     colors: [
//       "#087d5a", // color for region 1
//       "#4DEBC0", // color for region 2
//       "#A6F1E2", // color for region 3
//       "#1d9579", // color for region 4
//       "#1DBF8D", // color for region 5
//       "#027752", // color for region 6
//     ],
//   };

//   return (
//     <div className="bg-zinc-800/4 p- px- border-date/20 rounded-lg">
//       <div>
//         <h1 className="font-semibold text-black1/90 text-lg lg:text-xl mt-2">
//           ⁠Nuclear Electricity Generation
//         </h1>
//         <p className="text-lightgray text-[15px] mt-2 font-normal">
//           Nuclear reactors generated a total of 2602 TWh of electricity in 2023,
//           up 58 TWh from 2544 TWh in 2022, but still down 51 TWh on the 2653 TWh
//           generated in 2021. A key contributor to the recovery in 2023 was the
//           42 TWh increase in generation in France.
//         </p>
//         <p className="mt-2 font-medium text-date text-sm">
//           Source:{" "}
//           <a
//             target="_blank"
//             rel="noopener noreferrer"
//             className="text-date hover:text-green transition-all duration-200"
//             href="https://world-nuclear.org/"
//           >
//             world-nuclear.org
//           </a>
//         </p>
//       </div>
//       <div className="-ml-[16px] pr-2 mt-3">
//         <Chart
//           options={chartOptions}
//           series={series}
//           type="bar"
//           height={height}
//         />
//       </div>
//     </div>
//   );
// };

// export default Data2NuclearElectricity;

import React from "react";
import { data } from "../nuclear_power_generation"; // Assuming this file exports your data
import Chart from "react-apexcharts";

const Data2NuclearElectricity = ({
  fontSize,
  legend = false,
  height = 330,
}) => {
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
          colors: "#494949a1",
          fontSize: fontSize, // Dynamic font size for labels
        },
        rotateAlways: true,
        rotate: -45,
      },
      axisBorder: {
        show: false,
        color: "#bebebea0",
      },
      axisTicks: {
        show: false,
        color: "#bebebea0",
      },
    },
    yaxis: {
      labels: {
        style: {
          colors: "#494949a1",
          fontSize: fontSize, // Dynamic font size for labels
        },
      },
      min: 0,
    },
    legend: {
      show: legend,
    },
    tooltip: {
      theme: "light",
      shared: true,
      intersect: false,
    },
    grid: {
      borderColor: "#3333333e",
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
    <div className="border border-date/20 rounded-lg p-7 px-7">
      <h1 className="font-bold text-black1/90 text-xl">
        ⁠Nuclear Electricity Generation
      </h1>
      <p className="text-lightgray text-[14px] mt-2">
        Nuclear reactors generated a total of 2602 TWh of electricity in 2023,
        up 58 TWh from 2544 TWh in 2022, but still down 51 TWh on the 2653 TWh
        generated in 2021. A key contributor to the recovery in 2023 was the 42
        TWh increase in generation in France.
      </p>
      <p className="mt-2 font-medium text-date text-sm">
        Source:{" "}
        <a
          target="_blank"
          rel="noopener noreferrer"
          className="text-date hover:text-green transition-all duration-200"
          href="https://world-nuclear.org/"
        >
          world-nuclear.org
        </a>
      </p>

      <div className="mt-14 grid grid-cols-1 sm:grid-cols-1 gap-7 ">
        {/* <div className="-ml-[16px] pr-2 mt-3"> */}
        <Chart
          options={chartOptions}
          series={series}
          type="bar"
          height={height}
        />
        {/* </div> */}
      </div>
    </div>
  );
};

export default Data2NuclearElectricity;
