import React from "react";
import Chart from "react-apexcharts";

const Data1EnrichmentConversion = () => {
  const options = {
    chart: {
      type: "line",
      background: "#", // Dark background
      toolbar: {
        show: false,
      },
      zoom: {
        enabled: false,
      },
    },
    legend: {
      show: false,
    },
    colors: ["#3498db", "#f39c12", "#2ecc71"], // Colors for SWU, U3O8, and Conversion Price
    dataLabels: {
      enabled: false,
    },
    stroke: {
      width: 2,
      curve: "smooth",
    },
    grid: {
      borderColor: "#2727274b",
      padding: {
        left: 20,
        right: 20,
      },
    },
    xaxis: {
      categories: [
        "Jan-02",
        "Jan-03",
        "Jan-04",
        "Jan-05",
        "Jan-06",
        "Jan-07",
        "Jan-08",
        "Jan-09",
        "Jan-10",
        "Jan-11",
        "Jan-12",
        "Jan-13",
        "Jan-14",
        "Jan-15",
        "Jan-16",
        "Jan-17",
        "Jan-18",
        "Jan-19",
        "Jan-20",
        "Jan-21",
        "Jan-22",
        "Jan-23",
        "Jan-24",
      ],
      labels: {
        style: {
          colors: "#9ca3af4a",
          fontSize: 1,
        },
      },
      axisBorder: {
        show: true,
        color: "#9ca3af4a",
      },
      axisTicks: {
        show: true,
        color: "#9ca3af4a",
      },
    },
    yaxis: [
      {
        title: {
          //   text: '$ / lb U3O8e',
          style: { color: "#9ca3af4a" },
        },
        labels: {
          style: {
            colors: "#9ca3af4a",
          },
        },
      },
      {
        opposite: true,
        title: {
          //   text: '$ / lb U3O8e (RHS)',
          style: { color: "#9ca3af4a" },
        },
        labels: {
          style: {
            colors: "#9ca3af4a",
          },
        },
      },
    ],
    tooltip: {
      theme: "dark",
    },
  };

  const series = [
    {
      name: "U3O8",
      data: [
        10, 15, 25, 45, 65, 160, 170, 120, 75, 55, 40, 35, 30, 25, 22, 18, 15,
        30, 45, 55, 65, 75, 80,
      ], // Blue line data
    },
    {
      name: "SWU",
      data: [
        102, 105, 103, 106, 107, 120, 125, 145, 160, 140, 130, 120, 110, 100,
        90, 80, 70, 50, 40, 60, 70, 80, 90,
      ], // Orange line data
    },
    {
      name: "Conversion Price",
      data: [
        8, 9, 10, 15, 20, 35, 45, 30, 20, 18, 15, 12, 10, 9, 8, 7, 7, 15, 25,
        35, 50, 55, 60,
      ], // Green line data
    },
  ];

  return (
    <div className="bg-zinc-800/4 borde border-[#373535] rounded-lg shadow-md p- px- overflow-x-hidden">
      <div className="-ml-[16px] pr-2">
        <Chart options={options} series={series} type="line" height={240} />
      </div>
      <h1 className="font-medium w-[99%] text-white text-lg lg:text-xl mt-2">
        Enrichment And Conversion Prices Continue To Rise
      </h1>
    </div>
  );
};

export default Data1EnrichmentConversion;

// import React from "react";
// import Chart from "react-apexcharts";

// const Data1EnrichmentConversion = () => {
//   const options = {
//     chart: {
//       type: "line",
//       background: "#", // Dark background
//       toolbar: {
//         show: false,
//       },
//     },
//     legend: {
//       show: false,
//     },
//     colors: [ "#3498db", "#f39c12", "#2ecc71"], // Colors for SWU, U3O8, and Conversion Price
//     dataLabels: {
//       enabled: false,
//     },
//     stroke: {
//       width: 2,
//       curve: "smooth",
//     },
//     grid: {
//       borderColor: "#2727274b",
//       padding: {
//         left: 20,
//         right: 20,
//       },
//     },
//     xaxis: {
//       categories: [
//         "Jan-02", "Jan-03", "Jan-04", "Jan-05", "Jan-06", "Jan-07", "Jan-08", "Jan-09", "Jan-10", "Jan-11",
//         "Jan-12", "Jan-13", "Jan-14", "Jan-15", "Jan-16", "Jan-17", "Jan-18", "Jan-19", "Jan-20", "Jan-21",
//         "Jan-22", "Jan-23", "Jan-24"
//       ],
//       labels: {
//         style: {
//           colors: "#9ca3af4a",
//           fontSize: 1,
//         },
//       },
//       axisBorder: {
//         show: true,
//         color: "#9ca3af4a",
//       },
//       axisTicks: {
//         show: true,
//         color: "#9ca3af4a",
//       },
//     },
//     yaxis: [
//       {
//         title: {
//           style: { color: "#9ca3af4a" },
//         },
//         labels: {
//           style: {
//             colors: "#9ca3af4a",
//           },
//         },
//         min: 0,
//         max: 200,
//         tickAmount: 10,
//       },
//       {
//         opposite: true,
//         title: {
//           style: { color: "#9ca3af4a" },
//         },
//         labels: {
//           style: {
//             colors: "#9ca3af4a",
//           },
//         },
//         min: 0,
//         max: 80,
//         tickAmount: 8,
//       },
//     ],
//     tooltip: {
//       theme: "dark",
//     },
//   };

//   const series = [
//     {
//       name: "U3O8",
//       data: [
//         10, 15, 25, 45, 65, 160, 170, 120, 75, 55, 40, 35, 30, 25, 22, 18, 15,
//         30, 45, 55, 65, 75, 80
//       ],
//     },
//     {
//       name: "SWU",
//       data: [
//         20, 22, 25, 35, 50, 130, 140, 90, 70, 55, 45, 38, 30, 28, 25, 20, 18,
//         32, 48, 60, 70, 80, 90
//       ],
//     },
//     {
//       name: "Conversion Price",
//       data: [
//         8, 9, 10, 15, 20, 35, 45, 30, 20, 18, 15, 12, 10, 9, 8, 7, 7, 15, 25,
//         35, 50, 55, 60
//       ],
//     },
//   ];

//   return (
//     <div className="bg-zinc-800/4 borde border-[#373535] rounded-lg shadow-md px- py- overflow-x-hidden">
//       <div className="-ml-[16px] pr-2">
//         <Chart options={options} series={series} type="line" height={240} />
//       </div>
//       <h1 className="font-medium text-white text-lg lg:text-xl mt-2">
//         Enrichment And Conversion Prices Continue To Rise
//       </h1>
//     </div>
//   );
// };

// export default Data1EnrichmentConversion;
