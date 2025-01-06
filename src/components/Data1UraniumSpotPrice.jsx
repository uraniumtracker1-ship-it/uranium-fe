// import React, { useState, useMemo } from "react";
// import Chart from "react-apexcharts";
// import { uranium_price } from "../uranium_price2";

// const HomeLUraniumSpotPrice = ({
//   fontSize = 1,
//   legend = false,
//   height = 265,
// }) => {
//   const [selectedRange, setSelectedRange] = useState("1y"); // Default to 1Y

//   // Prepare chart data with explicit date parsing
//   const chartData = useMemo(() => {
//     const spotData = uranium_price.spotPrices.flatMap((yearData) =>
//       yearData.prices.map((monthData, index) => ({
//         x: new Date(yearData.year, index, 1).getTime(),
//         y: monthData.price,
//       }))
//     );

//     const longTermData = uranium_price.longTermPrices.flatMap((yearData) =>
//       yearData.prices.map((monthData, index) => ({
//         x: new Date(yearData.year, index, 1).getTime(),
//         y: monthData.price,
//       }))
//     );

//     return { spotData, longTermData };
//   }, []);

//   // Filter data based on selected range
//   const filteredData = useMemo(() => {
//     const latestDate = new Date();
//     const getFilterDate = (years) =>
//       new Date(
//         latestDate.getFullYear() - years,
//         latestDate.getMonth(),
//         1
//       ).getTime();

//     const filterMap = {
//       "1y": (x) => x >= getFilterDate(1),
//       "2y": (x) => x >= getFilterDate(2),
//       "3y": (x) => x >= getFilterDate(3),
//       "4y": (x) => x >= getFilterDate(4),
//       "5y": (x) => x >= getFilterDate(5),
//       all: () => true,
//     };

//     return {
//       spotData: chartData.spotData.filter((item) =>
//         filterMap[selectedRange](item.x)
//       ),
//       longTermData: chartData.longTermData.filter((item) =>
//         filterMap[selectedRange](item.x)
//       ),
//     };
//   }, [selectedRange, chartData]);

//   // ApexCharts options with dynamic font size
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
//       <div className="mt-5 mb-4 text-white flex gap-2 ml-4 md:ml-4">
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
//         {/* <p className="text-lightgray text-sm mt-2 px-4">
//           A long-term time series of the uranium price.
//         </p> */}
//         <p className="mt-1 font-medium text-date text-sm px-4">
//           Source:{" "}
//           <a
//             target="_blank"
//             className="text-date hover:text-green transition-all duration-200"
//             href="https://www.cameco.com/invest/markets/uranium-price"
//           >
//             cameco.com
//           </a>
//           <p className="mt-1.5 text-black1/70 text-sm">
//             The uranium spot price has experienced significant movement over the
//             past year, reflecting growing interest in nuclear energy...
//           </p>
//         </p>
//       </a>
//     </div>
//   );
// };

// export default HomeLUraniumSpotPrice;
import React, { useState, useEffect, useMemo } from "react";
import Chart from "react-apexcharts";

const HomeLUraniumSpotPrice = ({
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
        const response = await fetch(
          "https://web-production-d96b.up.railway.app/api/spot-price-inner-chart/"
        );
        const data = await response.json();
        const transformedData = transformApiResponse(data);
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

    // Sort and deduplicate data points
    data.forEach((entry) => {
      Object.entries(entry.spot_price).forEach(([month, yearValues]) => {
        Object.entries(yearValues).forEach(([year, value]) => {
          const monthIndex = new Date(`${month} 1`).getMonth();
          const timestamp = new Date(parseInt(year), monthIndex, 1).getTime();

          // Only add if we don't already have a value for this timestamp
          if (!spotData.some((point) => point.x === timestamp)) {
            spotData.push({
              x: timestamp,
              y: parseFloat(value),
            });
          }
        });
      });

      Object.entries(entry.long_term_price).forEach(([month, yearValues]) => {
        Object.entries(yearValues).forEach(([year, value]) => {
          const monthIndex = new Date(`${month} 1`).getMonth();
          const timestamp = new Date(parseInt(year), monthIndex, 1).getTime();

          // Only add if we don't already have a value for this timestamp
          if (!longTermData.some((point) => point.x === timestamp)) {
            longTermData.push({
              x: timestamp,
              y: parseFloat(value),
            });
          }
        });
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

  const options = {
    chart: {
      type: "line",
      height: 370,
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
    },
    colors: ["#04a676", "#046647"],
  };

  const series = [
    { name: "Spot Prices", data: filteredData.spotData },
    { name: "Long-Term Prices", data: filteredData.longTermData },
  ];

  return (
    <div className="w-full py-3 bg-green/0 border-date/20 rounded-lg">
      <div className="mt-5 mb-4 text-white flex gap-2 ml-4 md:ml-4">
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
        <p className="mt-1.5 text-black1/70 text-sm px-4">
          The uranium spot price has experienced significant movement over the
          past year, reflecting growing interest in nuclear energy...
        </p>
      </a>
    </div>
  );
};

export default HomeLUraniumSpotPrice;
