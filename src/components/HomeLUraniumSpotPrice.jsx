// import React, { useState, useMemo } from "react";
// import Chart from "react-apexcharts";
// import { uranium_price } from "../uranium_price2";

// const HomeLUraniumSpotPrice = () => {
//   const [selectedRange, setSelectedRange] = useState("all");

//   // Function to filter data based on selected range
//   const filteredData = useMemo(() => {
//     const allSpotData = uranium_price.spotPrices.flatMap((yearData) => {
//       return yearData.prices.map((monthData) => ({
//         year: yearData.year,
//         // Use ISO string format for better cross-browser compatibility
//         date: `${yearData.year}-${String(monthData.month).padStart(2, "0")}-01`,
//         price: monthData.price,
//       }));
//     });

//     const allLongTermData = uranium_price.longTermPrices.flatMap((yearData) => {
//       return yearData.prices.map((monthData) => ({
//         year: yearData.year,
//         // Use ISO string format for better cross-browser compatibility
//         date: `${yearData.year}-${String(monthData.month).padStart(2, "0")}-01`,
//         price: monthData.price,
//       }));
//     });

//     // Find the latest date in the dataset
//     const latestDate = new Date(
//       Math.max(...allSpotData.map((data) => new Date(data.date)))
//     );

//     const rangeFilters = {
//       "1y": (date) =>
//         new Date(date) >=
//         new Date(latestDate.getFullYear() - 1, latestDate.getMonth()),
//       "2y": (date) =>
//         new Date(date) >=
//         new Date(latestDate.getFullYear() - 2, latestDate.getMonth()),
//       "3y": (date) =>
//         new Date(date) >=
//         new Date(latestDate.getFullYear() - 3, latestDate.getMonth()),
//       "4y": (date) =>
//         new Date(date) >=
//         new Date(latestDate.getFullYear() - 4, latestDate.getMonth()),
//       "5y": (date) =>
//         new Date(date) >=
//         new Date(latestDate.getFullYear() - 5, latestDate.getMonth()),
//       all: () => true,
//     };

//     // Filter the spot and long-term data based on the selected range
//     const filteredSpotData = allSpotData.filter((data) =>
//       rangeFilters[selectedRange](data.date)
//     );
//     const filteredLongTermData = allLongTermData.filter((data) =>
//       rangeFilters[selectedRange](data.date)
//     );

//     return { filteredSpotData, filteredLongTermData };
//   }, [selectedRange]);

//   // Prepare chart data (dates and prices)
//   const spotChartData = filteredData.filteredSpotData.map((data) => ({
//     x: new Date(data.date).getTime(), // Ensure timestamp is created from a valid date
//     y: data.price,
//   }));

//   const longTermChartData = filteredData.filteredLongTermData.map((data) => ({
//     x: new Date(data.date).getTime(), // Ensure timestamp is created from a valid date
//     y: data.price,
//   }));

//   const options = {
//     chart: {
//       type: "line",
//       height: 460,
//       toolbar: { show: false },
//       zoom: { enabled: false },
//     },
//     legend: {
//       show: false,
//     },
//     grid: { borderColor: "#3333333e" },
//     title: {
//       align: "center",
//       style: { fontSize: "18px" },
//     },
//     xaxis: {
//       type: "datetime",
//       labels: {
//         style: { colors: "#494949a1", fontSize: 11.5 },
//         format: selectedRange === "all" ? "yyyy" : "MMM yyyy",
//         datetimeFormatter: {
//           year: "yyyy",
//           month: "MMM 'yy",
//           day: "dd MMM",
//         },
//       },
//       axisBorder: { show: true, color: "#494949a1" },
//       axisTicks: { show: true, color: "#494949a1" },
//     },
//     yaxis: {
//       labels: { style: { colors: "#494949a1" } },
//     },
//     stroke: { curve: "smooth", width: 2 },
//     tooltip: {
//       theme: "light",
//       x: {
//         format: "MMMM yyyy",
//         // Ensure consistent date formatting
//         formatter: (timestamp) =>
//           new Date(timestamp).toLocaleString("default", {
//             month: "long",
//             year: "numeric",
//           }),
//       },
//       y: { formatter: (value) => `$${value}` },
//     },
//     markers: { size: 0 },
//     colors: ["#04a676", "#046647"],
//   };

//   const series = [
//     { name: "Spot Prices", data: spotChartData },
//     { name: "Long-Term Prices", data: longTermChartData },
//   ];

//   return (
//     <div className="w-full p-1 py-4 md:p-2 border border-date/20 rounded-sm">
//       <div className="mt-2 mb-4 text-white flex gap-2 ml-0 md:ml-4">
//         {/* Filter buttons for time ranges */}
//         {[
//           { label: "All", value: "all" },
//           { label: "1Y", value: "1y" },
//           { label: "2Y", value: "2y" },
//           { label: "3Y", value: "3y" },
//           { label: "4Y", value: "4y" },
//           { label: "5Y", value: "5y" },
//         ].map((range) => (
//           <button
//             key={range.value}
//             onClick={() => setSelectedRange(range.value)}
//             className={`text-[12px] px-[6px] py-[5px] ${
//               selectedRange === range.value
//                 ? "bg-lime2 font-bold text-black1"
//                 : "bg-zinc-800"
//             }`}
//           >
//             {range.label}
//           </button>
//         ))}
//       </div>
//       <Chart options={options} series={series} type="line" height={385} />
//     </div>
//   );
// };

// export default HomeLUraniumSpotPrice;

// ===============================================================================================================================================================================================

// import React, { useState, useMemo } from "react";
// import { Line } from "react-chartjs-2";
// import {
//   Chart as ChartJS,
//   LineElement,
//   CategoryScale,
//   LinearScale,
//   PointElement,
//   Tooltip,
//   Legend,
// } from "chart.js";
// import { uranium_price } from "../uranium_price2";

// // Register Chart.js components
// ChartJS.register(
//   LineElement,
//   CategoryScale,
//   LinearScale,
//   PointElement,
//   Tooltip,
//   Legend
// );

// const HomeLUraniumSpotPrice = () => {
//   const [selectedRange, setSelectedRange] = useState("all");

//   const filteredData = useMemo(() => {
//     try {
//       const allSpotData = uranium_price.spotPrices.flatMap((yearData) =>
//         yearData.prices.map((monthData) => ({
//           date: `${yearData.year}-${String(monthData.month).padStart(
//             2,
//             "0"
//           )}-01`,
//           price: monthData.price,
//         }))
//       );

//       const allLongTermData = uranium_price.longTermPrices.flatMap((yearData) =>
//         yearData.prices.map((monthData) => ({
//           date: `${yearData.year}-${String(monthData.month).padStart(
//             2,
//             "0"
//           )}-01`,
//           price: monthData.price,
//         }))
//       );

//       const latestDate = new Date(
//         Math.max(...allSpotData.map((data) => new Date(data.date)))
//       );

//       const rangeFilters = {
//         "1y": (date) => {
//           const oneYearAgo = new Date(latestDate);
//           oneYearAgo.setFullYear(oneYearAgo.getFullYear() - 1);
//           return new Date(date) >= oneYearAgo;
//         },
//         "2y": (date) => {
//           const twoYearsAgo = new Date(latestDate);
//           twoYearsAgo.setFullYear(twoYearsAgo.getFullYear() - 2);
//           return new Date(date) >= twoYearsAgo;
//         },
//         "3y": (date) => {
//           const threeYearsAgo = new Date(latestDate);
//           threeYearsAgo.setFullYear(threeYearsAgo.getFullYear() - 3);
//           return new Date(date) >= threeYearsAgo;
//         },
//         "4y": (date) => {
//           const fourYearsAgo = new Date(latestDate);
//           fourYearsAgo.setFullYear(fourYearsAgo.getFullYear() - 4);
//           return new Date(date) >= fourYearsAgo;
//         },
//         "5y": (date) => {
//           const fiveYearsAgo = new Date(latestDate);
//           fiveYearsAgo.setFullYear(fiveYearsAgo.getFullYear() - 5);
//           return new Date(date) >= fiveYearsAgo;
//         },
//         all: () => true,
//       };

//       return {
//         filteredSpotData: allSpotData.filter((data) =>
//           rangeFilters[selectedRange](data.date)
//         ),
//         filteredLongTermData: allLongTermData.filter((data) =>
//           rangeFilters[selectedRange](data.date)
//         ),
//       };
//     } catch (error) {
//       console.error("Data filtering error:", error);
//       return { filteredSpotData: [], filteredLongTermData: [] };
//     }
//   }, [selectedRange]);

//   if (
//     !filteredData.filteredSpotData.length ||
//     !filteredData.filteredLongTermData.length
//   ) {
//     return <div>No data available</div>;
//   }

//   const chartData = {
//     labels: filteredData.filteredSpotData.map((data) =>
//       new Date(data.date).toLocaleString("default", {
//         month: "short",
//         year: "numeric",
//       })
//     ),
//     datasets: [
//       {
//         label: "Spot Prices",
//         data: filteredData.filteredSpotData.map((data) => data.price),
//         borderColor: "#04a676",
//         backgroundColor: "rgba(4, 166, 118, 0.2)",
//         tension: 0.4,
//       },
//       {
//         label: "Long-Term Prices",
//         data: filteredData.filteredLongTermData.map((data) => data.price),
//         borderColor: "#046647",
//         backgroundColor: "rgba(4, 102, 71, 0.2)",
//         tension: 0.4,
//       },
//     ],
//   };

//   const chartOptions = {
//     responsive: true,
//     scales: {
//       x: {
//         ticks: {
//           color: "#494949a1",
//         },
//       },
//       y: {
//         ticks: {
//           color: "#494949a1",
//         },
//       },
//     },
//   };

//   return (
//     <div>
//       {/* Filter Buttons */}
//       <div style={styles.filterContainer}>
//         {["All", "1Y", "2Y", "3Y", "4Y", "5Y"].map((range) => (
//           <button
//             key={range}
//             onClick={() =>
//               setSelectedRange(range.toLowerCase().replace("y", "y"))
//             }
//             style={{
//               ...styles.filterButton,
//               ...(selectedRange === range.toLowerCase().replace("y", "y")
//                 ? styles.activeButton
//                 : {}),
//             }}
//           >
//             {range}
//           </button>
//         ))}
//       </div>

//       {/* Chart */}
//       <Line data={chartData} options={chartOptions} />
//     </div>
//   );
// };

// // Styles for the filters
// const styles = {
//   filterContainer: {
//     display: "flex",
//     justifyContent: "center",
//     marginBottom: "20px",
//   },
//   filterButton: {
//     padding: "10px 20px",
//     margin: "0 5px",
//     backgroundColor: "#e0e0e0",
//     border: "none",
//     borderRadius: "5px",
//     cursor: "pointer",
//     fontSize: "14px",
//     color: "#333",
//   },
//   activeButton: {
//     backgroundColor: "#04a676",
//     color: "#fff",
//   },
// };

// export default HomeLUraniumSpotPrice;

// ==================================================================================================================================================New chart from scratch ===============================================================================================================


import React, { useState, useMemo } from "react";
import Chart from "react-apexcharts";
import { uranium_price } from "../uranium_price2";

const HomeLUraniumSpotPrice = () => {
  const [selectedRange, setSelectedRange] = useState("1y"); // Default to 1Y

  // Prepare chart data with explicit date parsing
  const chartData = useMemo(() => {
    // Transform spot prices with explicit month index
    const spotData = uranium_price.spotPrices.flatMap((yearData) =>
      yearData.prices.map((monthData, index) => ({
        x: new Date(yearData.year, index, 1).getTime(),
        y: monthData.price,
      }))
    );

    // Transform long-term prices with explicit month index
    const longTermData = uranium_price.longTermPrices.flatMap((yearData) =>
      yearData.prices.map((monthData, index) => ({
        x: new Date(yearData.year, index, 1).getTime(),
        y: monthData.price,
      }))
    );

    return { spotData, longTermData };
  }, []);

  // Filter data based on selected range
  const filteredData = useMemo(() => {
    const latestDate = new Date();
    const getFilterDate = (years) =>
      new Date(
        latestDate.getFullYear() - years,
        latestDate.getMonth(),
        1
      ).getTime();

    const filterMap = {
      "1y": (x) => x >= getFilterDate(1),
      "2y": (x) => x >= getFilterDate(2),
      "3y": (x) => x >= getFilterDate(3),
      "4y": (x) => x >= getFilterDate(4),
      "5y": (x) => x >= getFilterDate(5),
      all: () => true,
    };

    return {
      spotData: chartData.spotData.filter((item) =>
        filterMap[selectedRange](item.x)
      ),
      longTermData: chartData.longTermData.filter((item) =>
        filterMap[selectedRange](item.x)
      ),
    };
  }, [selectedRange, chartData]);

  // Ensure compatibility with ApexCharts options
  const options = {
    chart: {
      type: "line",
      height: 370,
      toolbar: { show: false },
      zoom: { enabled: false },
    },
    legend: {
      show: false,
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
      },
      style: { colors: "#494949a1", fontSize: 11.5 },
    },
    yaxis: {
      labels: {
        formatter: (val) => `$${val.toFixed(2)}`,
      },
      style: { colors: "#494949a1", fontSize: 11.5 },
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
    <>
      <div className="w-full p-1 py-3 border border-date/20 rounded-sm">
        <div className="mt-2 mb-4 text-white flex gap-2 ml-0 md:ml-4">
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
        <Chart options={options} series={series} type="line" height={376} />
      </div>
      <p className="mt-1 font-medium text-date text-sm text-center">
        {/* source:{" "} */}
        <a
          target="_blank"
          className="text-green text-[13px] hover:text-green2 transition-all duration-200"
          // href="https://www.cameco.com/invest/markets/uranium-price"
          href="https://www.tradingview.com/?utm_source=localhost&utm_medium=widget_new&utm_campaign=advanced-chart"
        >
          {/* cameco.com */}
          Track all markets on TradingView
        </a>
      </p>
    </>
  );
};

export default HomeLUraniumSpotPrice;
