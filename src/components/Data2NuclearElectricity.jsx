// import React from "react";
// import Chart from "react-apexcharts";

// const Data2NuclearElectricity = () => {
//   const data = {
//     labels: [
//       "1970",
//       "1972",
//       "1974",
//       "1976",
//       "1978",
//       "1980",
//       "1982",
//       "1984",
//       "1986",
//       "1988",
//       "1990",
//       "1992",
//       "1994",
//       "1996",
//       "1998",
//       "2000",
//       "2002",
//       "2004",
//       "2006",
//       "2008",
//       "2010",
//       "2012",
//       "2014",
//       "2016",
//       "2018",
//       "2020",
//       "2022",
//     ],
//     series: [
//       {
//         name: "West & Central Europe",
//         data: [
//           0, 10, 30, 50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 1000,
//           1100, 1200, 1300, 1400, 1500, 1600, 1700, 1800, 1900, 2000, 2100,
//           2200, 2300,
//         ],
//       },
//       {
//         name: "North America",
//         data: [
//           0, 50, 100, 200, 300, 500, 600, 700, 900, 1100, 1300, 1500, 1600,
//           1700, 1800, 1900, 2000, 2100, 2200, 2300, 2400, 2500, 2600, 2700,
//           2800, 2900, 3000,
//         ],
//       },
//       {
//         name: "East Europe & Russia",
//         data: [
//           0, 0, 10, 20, 40, 60, 80, 100, 120, 150, 180, 210, 240, 270, 300, 330,
//           360, 390, 420, 450, 480, 510, 540, 570, 600, 630, 660,
//         ],
//       },
//       {
//         name: "Asia",
//         data: [
//           0, 0, 0, 10, 20, 40, 60, 100, 150, 200, 250, 300, 350, 400, 450, 500,
//           550, 600, 650, 700, 750, 800, 850, 900, 950, 1000, 1100,
//         ],
//       },
//       {
//         name: "Africa",
//         data: [
//           0, 0, 0, 0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100, 110, 120, 130,
//           140, 150, 160, 170, 180, 190, 200, 210, 220, 230,
//         ],
//       },
//       {
//         name: "South America",
//         data: [
//           0, 0, 0, 0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100, 110, 120, 130,
//           140, 150, 160, 170, 180, 190, 200, 210, 220, 230,
//         ],
//       },
//     ],
//   };

//   const chartOptions = {
//     chart: {
//       type: "bar",
//       height: 400,
//       stacked: true, // Stack bars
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
//         borderRadius: 0,
//         dataLabels: {
//           position: "top", // Remove this or set position as 'none' to keep bars plain
//         },
//       },
//     },
//     dataLabels: {
//       enabled: false, // Disable data labels
//     },
//     xaxis: {
//       categories: data.labels,
//       labels: {
//         style: {
//           colors: "#9ca3afa2",
//           fontSize: "10px",
//         },
//       },
//       axisBorder: {
//         show: true,
//         color: "#9ca3afa2",
//       },
//       axisTicks: {
//         show: true,
//         color: "#9ca3afa2",
//       },
//     },
//     yaxis: {
//       labels: {
//         style: {
//           colors: "#9ca3afa2",
//         },
//       },
//       min: 0,
//     },
//     legend: {
//       show: false,
//     },
//     tooltip: {
//       theme: "dark",
//     },
//     grid: {
//       borderColor: "#2727274b",
//     },
//     colors: ["#087d5a", "#4DEBC0", "#A6F1E2", "#1d9579", "#1DBF8D"], // Colors for the bars
//   };

//   return (
//     <div className="bg-zinc-800/4 borde border-[#373535] rounded-lg shadow-md">
//       <div>
//         <h1 className="font-medium text-white text-lg lg:text-xl mt-2">
//           Nuclear Electricity
//         </h1>
//         <p className="text-white/70 text-[15px] mt-2 font-light">
//           Nuclear reactors generated a total of 2602 TWh of electricity in 2023,
//           up 58 TWh from 2544 TWh in 2022, but still down 51 TWh on the 2653 TWh
//           generated in 2021. A key contributor to the recovery in 2023 was the
//           42 TWh increase in generation in France.
//         </p>
//         <p className="mt-2 font-light text-white/70 text-sm">
//           source:{" "}
//           <a
//             target="_blank"
//             className="text-white/50 hover:text-lime2 transition-all duration-200"
//             href="https://world-nuclear.org/"
//           >
//             world-nuclear.org
//           </a>
//         </p>
//       </div>
//       <div className="-ml-[16px] pr-2 mt-7">
//         <Chart
//           options={chartOptions}
//           series={data.series}
//           type="bar"
//           height={350}
//         />
//       </div>
//     </div>
//   );
// };

// export default Data2NuclearElectricity;


import React from "react";
import { data } from "../nuclear_power_generation"; // Assuming this file exports your data
import Chart from "react-apexcharts";

const Data2NuclearElectricity = () => {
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
          colors: "#9ca3afa2",
          fontSize: "10px",
        },
        rotateAlways: true,
        rotate: -45,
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
          colors: "#9ca3afa2",
        },
      },
      min: 0,
      // max: 3000,
    },
    legend: {
      show: false,
    },
    tooltip: {
      theme: "dark",
      shared: true,
      intersect: false,
      formatter: function (val, { series, seriesIndex, dataPointIndex }) {
        const year = categories[dataPointIndex];

        // Reverse the series array to display the regions in reverse order
        const reversedValues = series
          .reverse() // Reverse the series array
          .map((serie) => (
            <div key={serie.name}>
              <strong>{serie.name}:</strong> {serie.data[dataPointIndex]}
            </div>
          ))
          .join("");

        return (
          <div>
            <strong>Year: {year}</strong>
            {reversedValues}
          </div>
        );
      },
    },
    grid: {
      borderColor: "#2727274b",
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
    <div className="bg-zinc-800/4 p-4 px-7 border border-[#373535] rounded-lg shadow-md">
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
            rel="noopener noreferrer"
            className="text-white/50 hover:text-lime2 transition-all duration-200"
            href="https://world-nuclear.org/"
          >
            world-nuclear.org
          </a>
        </p>
      </div>
      <div className="-ml-[16px] pr-2 mt-7">
        <Chart options={chartOptions} series={series} type="bar" height={420} />
      </div>
    </div>
  );
};

export default Data2NuclearElectricity;
