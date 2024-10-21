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
import Chart from "react-apexcharts";

const Data2NuclearElectricity = () => {
  const data = {
    labels: [
      "1970",
      "1971",
      "1972",
      "1973",
      "1974",
      "1975",
      "1976",
      "1977",
      "1978",
      "1979",
      "1980",
      "1981",
      "1982",
      "1983",
      "1984",
      "1985",
      "1986",
      "1987",
      "1988",
      "1989",
      "1990",
      "1991",
      "1992",
      "1993",
      "1994",
      "1995",
      "1996",
      "1997",
      "1998",
      "1999",
      "2000",
      "2001",
      "2002",
      "2003",
      "2004",
      "2005",
      "2006",
      "2007",
      "2008",
      "2009",
      "2010",
      "2011",
      "2012",
      "2013",
      "2014",
      "2015",
      "2016",
      "2017",
      "2018",
      "2019",
      "2020",
      "2021",
      "2022",
    ],
    series: [
      {
        name: "West & Central Europe",
        data: [
          76, 99, 135, 176, 241, 329, 388, 464, 574, 582, 635, 758, 835, 923,
          1118, 1330, 1448, 1601, 1730, 1836, 1995, 1993, 2072, 2107, 2189,
          2266, 2254, 2307, 2360, 2460, 2519, 2542, 2501, 2618, 2630, 2660,
          2618, 2600, 2553, 2630, 2523, 2346, 2364, 2417, 2435, 2476, 2499,
          2570, 2664, 2546, 2652, 2546, 2599,
        ],
      },
      {
        name: "South America",
        data: [
          0, 47, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 630, 696, 737, 797, 931,
          1021, 1062, 1115, 1190, 1184, 1224, 1266, 1330, 1378, 1384, 1472,
          1519, 1536, 1576, 1613, 1636, 1678, 1642, 1654, 1714, 1599, 1454,
          1470, 1523, 1584, 1635, 1658, 1718, 1824, 1800, 1864, 1870, 1884,
          1872,
        ],
      },
      {
        name: "North America",
        data: [
          23, 46, 76, 117, 158, 229, 270, 317, 393, 387, 423, 464, 499, 540,
          628, 693, 734, 793, 929, 1017, 1058, 1111, 1188, 1182, 1223, 1264,
          1329, 1376, 1381, 1470, 1517, 1534, 1574, 1611, 1634, 1675, 1640,
          1651, 1710, 1598, 1451, 1468, 1521, 1580, 1633, 1656, 1715, 1821,
          1798, 1862, 1868, 1882, 1870,
        ],
      },
      {
        name: "East Europe & Russia",
        data: [
          0, 0, 0, 17, 28, 40, 64, 63, 81, 99, 140, 151, 169, 192, 223, 245,
          287, 328, 398, 398, 439, 451, 469, 492, 521, 515, 557, 598, 627, 639,
          645, 686, 691, 715, 679, 732, 762, 785, 773, 793, 813, 759, 680, 685,
          694, 712, 722, 778, 825, 852, 848, 914, 924,
        ],
      },
      {
        name: "Asia",
        data: [
          0, 0, 0, 3, 9, 11, 11, 28, 16, 46, 69, 87, 63, 87, 87, 104, 110, 133,
          157, 186, 216, 227, 251, 274, 298, 303, 339, 356, 397, 427, 450, 474,
          474, 475, 491, 493, 444, 503, 520, 520, 514, 502, 526, 555, 472, 343,
          325, 366, 407, 531, 631, 619, 695,
        ],
      },
      {
        name: "Africa",
        data: [
          0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 3, 7, 8, 8, 9, 9,
          10, 10, 11, 11, 12, 12, 13, 13, 13, 13, 12, 12, 12, 13, 13, 13, 12,
          14, 13, 11, 12, 12, 11, 12, 14, 13, 11,
        ],
      },
    ],
  };

  const chartOptions = {
    chart: {
      type: "bar",
      height: 400,
      stacked: true,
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
        borderRadius: 0,
        dataLabels: {
          position: "top",
        },
      },
    },
    dataLabels: {
      enabled: false,
    },
    xaxis: {
      categories: data.labels,
      labels: {
        style: {
          colors: "#9ca3afa2",
          fontSize: "10px",
        },
        rotateAlways: true,
        rotate: -45,
        formatter: (value, index) => {
          // Display every second year by checking if the index is even
          return index % 2 === 0 ? value : "";
        },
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
    },
    legend: {
      show: false,
    },
    tooltip: {
      theme: "dark",
    },
    grid: {
      borderColor: "#2727274b",
    },
    colors: ["#087d5a", "#4DEBC0", "#A6F1E2", "#1d9579", "#1DBF8D", "#0B4F3A"],
  };

  return (
    <div className=" bg-zinc-800/4 p-4 px-7 border border-[#373535] rounded-lg shadow-md">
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
            className="text-white/50 hover:text-lime2 transition-all duration-200"
            href="https://world-nuclear.org/"
          >
            world-nuclear.org
          </a>
        </p>
      </div>
      <div className="-ml-[16px] pr-2 mt-7">
        <Chart
          options={chartOptions}
          series={data.series}
          type="bar"
          height={420}
        />
      </div>
    </div>
  );
};

export default Data2NuclearElectricity;
