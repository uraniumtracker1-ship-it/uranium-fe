// import { useState, useEffect, useMemo } from "react";
// import Chart from "react-apexcharts";
// import { SPOT_PRICE_INNER_CHART } from "../api/uraniumAPI";

// const HomeLUraniumSpotPrice = ({
//   desc,
//   fontSize = 1,
//   legend = false,
//   height = 265,
// }) => {
//   const [selectedRange, setSelectedRange] = useState("1y");
//   const [chartData, setChartData] = useState({
//     spotData: [],
//     longTermData: [],
//   });

//   useEffect(() => {
//     const fetchChartData = async () => {
//       try {
//         const response = await fetch(SPOT_PRICE_INNER_CHART);
//         const data = await response.json();
//         const transformedData = transformApiResponse(data);
//         setChartData(transformedData);
//       } catch (error) {
//         console.error("Failed to fetch chart data:", error);
//       }
//     };

//     fetchChartData();
//   }, []);

//   const transformApiResponse = (data) => {
//     const spotData = [];
//     const longTermData = [];

//     // Sort and deduplicate data points
//     data.forEach((entry) => {
//       Object.entries(entry.spot_price).forEach(([month, yearValues]) => {
//         Object.entries(yearValues).forEach(([year, value]) => {
//           const monthIndex = new Date(`${month} 1`).getMonth();
//           const timestamp = new Date(parseInt(year), monthIndex, 1).getTime();

//           // Only add if we don't already have a value for this timestamp
//           if (!spotData.some((point) => point.x === timestamp)) {
//             spotData.push({
//               x: timestamp,
//               y: parseFloat(value),
//             });
//           }
//         });
//       });

//       Object.entries(entry.long_term_price).forEach(([month, yearValues]) => {
//         Object.entries(yearValues).forEach(([year, value]) => {
//           const monthIndex = new Date(`${month} 1`).getMonth();
//           const timestamp = new Date(parseInt(year), monthIndex, 1).getTime();

//           // Only add if we don't already have a value for this timestamp
//           if (!longTermData.some((point) => point.x === timestamp)) {
//             longTermData.push({
//               x: timestamp,
//               y: parseFloat(value),
//             });
//           }
//         });
//       });
//     });

//     // Sort data points by timestamp
//     return {
//       spotData: spotData.sort((a, b) => a.x - b.x),
//       longTermData: longTermData.sort((a, b) => a.x - b.x),
//     };
//   };

//   const filteredData = useMemo(() => {
//     const now = new Date();
//     const getFilterDate = (years) =>
//       new Date(now.getFullYear() - years, now.getMonth(), 1).getTime();

//     const filterMap = {
//       "1y": getFilterDate(1),
//       "2y": getFilterDate(2),
//       "3y": getFilterDate(3),
//       "4y": getFilterDate(4),
//       "5y": getFilterDate(5),
//       all: 0,
//     };

//     const cutoffDate = filterMap[selectedRange];

//     return {
//       spotData: chartData.spotData.filter((item) => item.x >= cutoffDate),
//       longTermData: chartData.longTermData.filter(
//         (item) => item.x >= cutoffDate
//       ),
//     };
//   }, [selectedRange, chartData]);

//   const options = {
//     chart: {
//       type: "line",
//       height: 370,
//       toolbar: { show: false },
//       zoom: { enabled: false },
//     },
//     legend: {
//       show: legend,
//       position: "top",
//       offsetY: 10,
//     },
//     grid: { borderColor: "#3333333e" },
//     axisBorder: { show: true, color: "#494949a1" },
//     axisTicks: { show: true, color: "#494949a1" },
//     dataLabels: { enabled: false },
//     stroke: {
//       curve: "smooth",
//       width: 2,
//       lineCap: "round",
//     },
//     title: {
//       align: "left",
//     },
//     xaxis: {
//       type: "datetime",
//       labels: {
//         format: "MMM yyyy",
//         datetimeUTC: false,
//         style: { colors: "#494949a1", fontSize },
//       },
//     },
//     yaxis: {
//       labels: {
//         formatter: (val) => `$${val.toFixed(2)}`,
//         style: { colors: "#494949a1", fontSize },
//       },
//     },
//     tooltip: {
//       x: {
//         format: "MMM yyyy",
//       },
//       y: {
//         formatter: (val) => `$${val.toFixed(2)}`,
//       },
//     },
//     colors: ["#04a676", "#046647"],
//   };

//   const series = [
//     { name: "Spot Prices", data: filteredData.spotData },
//     { name: "Long-Term Prices", data: filteredData.longTermData },
//   ];

//   return (
//     <div className="w-full py-3 bg-green/0 border-date/20 rounded-lg">
//       <div className="mt-5 text-white flex gap-2 ml-4 md:ml-4">
//         {["all", "1y", "2y", "3y", "4y", "5y"].map((range) => (
//           <button
//             key={range}
//             onClick={() => setSelectedRange(range)}
//             className={`text-[12px] px-[6px] py-[5px] ${
//               selectedRange === range
//                 ? "bg-lime2 font-bold text-black1"
//                 : "bg-zinc-800"
//             }`}
//           >
//             {range === "all" ? "All" : `${range.replace("y", "Y")}`}
//           </button>
//         ))}
//       </div>
//       <Chart options={options} series={series} type="line" height={height} />
//       <a href="/uranium-spot-price">
//         <h1 className="font-medium text-black1/90 text-lg lg:text-xl px-4 mt-2">
//           ⁠Uranium Spot Price (Monthly)
//         </h1>
//         <p className="mt-1 font-medium text-date text-sm px-4">
//           Source:{" "}
//           <a
//             target="_blank"
//             className="text-date hover:text-green transition-all duration-200"
//             href="https://www.cameco.com/invest/markets/uranium-price"
//           >
//             cameco.com
//           </a>
//         </p>
//         <p className="mt-1.5 text-black1/70 text-sm px-4">{desc}</p>
//       </a>
//     </div>
//   );
// };

// export default HomeLUraniumSpotPrice;

import { useState, useEffect, useMemo } from "react";
import Chart from "react-apexcharts";
import { SPOT_PRICE_INNER_CHART } from "../api/uraniumAPI";
import SEO from "./SEO";
const HomeLUraniumSpotPrice = ({
  desc,
  fontSize = 1,
  legend = false,
  height = 265,
}) => {
  const [selectedRange, setSelectedRange] = useState("1y");
  const [chartData, setChartData] = useState({
    spotData: [],
    longTermData: [],
  });

  useEffect(() => {
    const fetchChartData = async () => {
      try {
        const response = await fetch(SPOT_PRICE_INNER_CHART);
        const data = await response.json();
        const transformedData = transformApiResponse(data[0]);
        setChartData(transformedData);
      } catch (error) {
        console.error("Failed to fetch chart data:", error);
      }
    };

    fetchChartData();
  }, []);

  const transformApiResponse = (data) => {
    const spotData = [];
    const longTermData = [];

    // Process spot prices
    Object.entries(data.spot_price).forEach(([month, yearValues]) => {
      Object.entries(yearValues).forEach(([year, value]) => {
        // Handle different cases for value
        const processedValue = value === "-" ? null : parseFloat(value);

        // Only add if the value is not null
        if (processedValue !== null) {
          const monthIndex = new Date(`${month} 1, ${year}`).getMonth();
          const timestamp = new Date(parseInt(year), monthIndex, 1).getTime();

          spotData.push({
            x: timestamp,
            y: processedValue,
            // Add a marker to show 2025 Jan data
            marker:
              year === "2025"
                ? {
                    size: 5,
                    fillColor: "#ff0000",
                    strokeColor: "#ff0000",
                  }
                : undefined,
          });
        }
      });
    });

    // Process long-term prices
    Object.entries(data.long_term_price).forEach(([month, yearValues]) => {
      Object.entries(yearValues).forEach(([year, value]) => {
        // Handle different cases for value
        const processedValue = value === "-" ? null : parseFloat(value);

        // Only add if the value is not null
        if (processedValue !== null) {
          const monthIndex = new Date(`${month} 1, ${year}`).getMonth();
          const timestamp = new Date(parseInt(year), monthIndex, 1).getTime();

          longTermData.push({
            x: timestamp,
            y: processedValue,
            // Add a marker to show 2025 Jan data
            marker:
              year === "2025"
                ? {
                    size: 5,
                    fillColor: "#0000ff",
                    strokeColor: "#0000ff",
                  }
                : undefined,
          });
        }
      });
    });

    // Sort data points by timestamp
    return {
      spotData: spotData.sort((a, b) => a.x - b.x),
      longTermData: longTermData.sort((a, b) => a.x - b.x),
    };
  };

  const filteredData = useMemo(() => {
    const now = new Date();
    const getFilterDate = (years) =>
      new Date(now.getFullYear() - years, now.getMonth(), 1).getTime();

    const filterMap = {
      "1y": getFilterDate(1),
      "2y": getFilterDate(2),
      "3y": getFilterDate(3),
      "4y": getFilterDate(4),
      "5y": getFilterDate(5),
      all: 0,
    };

    const cutoffDate = filterMap[selectedRange];

    return {
      spotData: chartData.spotData.filter((item) => item.x >= cutoffDate),
      longTermData: chartData.longTermData.filter(
        (item) => item.x >= cutoffDate
      ),
    };
  }, [selectedRange, chartData]);

  // const options = {
  //   chart: {
  //     type: "line",
  //     height: height,
  //     toolbar: { show: false },
  //     zoom: { enabled: false },
  //   },
  //   legend: {
  //     show: legend,
  //     position: "top",
  //     offsetY: 10,
  //   },
  //   grid: { borderColor: "#3333333e" },
  //   axisBorder: { show: true, color: "#494949a1" },
  //   axisTicks: { show: true, color: "#494949a1" },
  //   dataLabels: { enabled: false },
  //   stroke: {
  //     curve: "smooth",
  //     width: 2,
  //     lineCap: "round",
  //   },
  //   markers: {
  //     size: 0,
  //     hover: {
  //       size: 2,
  //     },
  //   },
  //   title: {
  //     align: "left",
  //   },
  //   xaxis: {
  //     type: "datetime",
  //     labels: {
  //       format: "MMM yyyy",
  //       datetimeUTC: false,
  //       style: { colors: "#494949a1", fontSize },
  //     },
  //   },
  //   yaxis: {
  //     labels: {
  //       formatter: (val) => `$${val.toFixed(2)}`,
  //       style: { colors: "#494949a1", fontSize },
  //     },
  //   },
  //   tooltip: {
  //     x: {
  //       format: "MMM yyyy",
  //     },
  //     y: {
  //       formatter: (val) => `$${val.toFixed(2)}`,
  //     },
  //     marker: {
  //       show: true,
  //     },
  //   },
  //   colors: ["#04a676", "#046647"],
  // };

  const options = {
    chart: {
      type: "line",
      height: height,
      toolbar: { show: false },
      zoom: { enabled: false },
    },
    legend: {
      show: legend,
      position: "top",
      offsetY: 10,
    },
    grid: { borderColor: "#3333333e" },
    axisBorder: { show: true, color: "#494949a1" },
    axisTicks: { show: true, color: "#494949a1" },
    dataLabels: { enabled: false },
    stroke: {
      curve: "smooth",
      width: 2,
      lineCap: "round",
    },
    markers: {
      size: 0, // Default size
      colors: ["#04a676", "#046647"], // Better visibility
      strokeColors: "#ffffff", // White border
      strokeWidth: 2,
      hover: {
        size: 6, // Bigger size on hover
      },
    },
    title: {
      align: "left",
    },
    xaxis: {
      type: "datetime",
      labels: {
        format: "MMM yyyy",
        datetimeUTC: false,
        style: { colors: "#494949a1", fontSize },
      },
      tickAmount: 6, // Adjust the number of ticks displayed
      min: filteredData.spotData[0]?.x, // Set the minimum value to the first data point's x value
      max: filteredData.spotData[filteredData.spotData.length - 1]?.x, // Set the maximum value to the last data point's x value
    },
    yaxis: {
      labels: {
        formatter: (val) => `$${val.toFixed(2)}`,
        style: { colors: "#494949a1", fontSize },
      },
    },
    tooltip: {
      x: {
        format: "MMM yyyy",
      },
      y: {
        formatter: (val) => `$${val.toFixed(2)}`,
      },
      marker: {
        show: true,
      },
    },
    colors: ["#04a676", "#046647"],
  };

  const series = [
    { name: "Spot Prices", data: filteredData.spotData },
    { name: "Long-Term Prices", data: filteredData.longTermData },
  ];

  return (
    <div className="w-full py-3 bg-green/0 border-date/20 rounded-lg">
      <SEO
        title="U3O8 3-Year Spot Price Overview | Uranium Market Trends & Analysis"
        description="Explore the 3-year uranium (U3O8) spot price trends, market fluctuations, and factors driving uranium pricing. Stay informed on long-term uranium market movements."
        keywords="U3O8 spot price, Uranium 3-year price trends, Uranium market analysis, Long-term uranium pricing, Nuclear energy investment, Uranium market fluctuations"
        path="/uranium-spot-price"
      />

      <div className="mt-5 text-white flex gap-2 ml-4 md:ml-4">
        {["all", "1y", "2y", "3y", "4y", "5y"].map((range) => (
          <button
            key={range}
            onClick={() => setSelectedRange(range)}
            className={`text-[12px] px-[6px] py-[5px] ${
              selectedRange === range
                ? "bg-lime2 font-bold text-black1"
                : "bg-zinc-800"
            }`}
          >
            {range === "all" ? "All" : `${range.replace("y", "Y")}`}
          </button>
        ))}
      </div>
      <Chart options={options} series={series} type="line" height={height} />
      <a href="/uranium-spot-price">
        <h1 className="font-medium text-black1/90 text-lg lg:text-xl px-4 mt-2">
          ⁠Uranium Spot Price (Monthly)
        </h1>
        <p className="mt-1 font-medium text-date text-sm px-4">
          Source:{" "}
          <a
            target="_blank"
            className="text-date hover:text-green transition-all duration-200"
            href="https://www.cameco.com/invest/markets/uranium-price"
          >
            cameco.com
          </a>
        </p>
        <p className="mt-1.5 text-black1/70 text-sm px-4">{desc}</p>
      </a>
    </div>
  );
};

export default HomeLUraniumSpotPrice;
