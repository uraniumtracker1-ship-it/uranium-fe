// import React, { useState, useEffect, useMemo } from "react";
// import { URANIUM_INDEX } from "../api/uraniumAPI";
// import ReactApexChart from "react-apexcharts";
// import { Calendar } from "lucide-react";
// import { Colors } from "chart.js";

// const UtrackerIndexesChart = () => {
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [rawData, setRawData] = useState(null);
//   const [dateRange, setDateRange] = useState("1y");
//   const [chartType, setChartType] = useState("price");

//   useEffect(() => {
//     fetchData();
//   }, []);

//   const fetchData = async () => {
//     try {
//       const response = await fetch(URANIUM_INDEX);
//       const data = await response.json();
//       setRawData(Array.isArray(data) ? data[0] : data);
//       setLoading(false);
//     } catch (err) {
//       console.error("Chart error:", err);
//       setError(`${err.message}`);
//       setLoading(false);
//     }
//   };

//   const processChartData = useMemo(() => {
//     if (!rawData) return null;

//     const processIndex = (indexData) => {
//       return Object.entries(indexData)
//         .filter(([, value]) => value !== null)
//         .map(([date, value]) => ({ x: date, y: value }));
//     };

//     const processPercentageChange = (indexData) => {
//       const entries = Object.entries(indexData).filter(
//         ([, value]) => value !== null
//       );

//       return entries.map(([date, value], index) => {
//         if (index === 0) return { x: date, y: 0 };
//         const prevValue = entries[index - 1][1];
//         const percentChange = ((value - prevValue) / prevValue) * 100;
//         return { x: date, y: parseFloat(percentChange.toFixed(2)) };
//       });
//     };

//     return {
//       spotPrice: processIndex(rawData.uranium_spot_price),
//       propIndex: {
//         price: processIndex(rawData.utracker_prop_index),
//         percentage: processPercentageChange(rawData.utracker_prop_index),
//       },
//       prodIndex: {
//         price: processIndex(rawData.utracker_prod_index),
//         percentage: processPercentageChange(rawData.utracker_prod_index),
//       },
//       plannedProdIndex: {
//         price: processIndex(rawData.utracker_planned_prod_index),
//         percentage: processPercentageChange(
//           rawData.utracker_planned_prod_index
//         ),
//       },
//       jrMinersIndex: {
//         price: processIndex(rawData.utracker_jr_miners_index),
//         percentage: processPercentageChange(rawData.utracker_jr_miners_index),
//       },
//     };
//   }, [rawData]);

//   const filterDataByDateRange = (data) => {
//     if (!data) return [];

//     switch (dateRange) {
//       case "6m":
//         return data.slice(-6);
//       case "1y":
//         return data.slice(-12);
//       case "all":
//       default:
//         return data;
//     }
//   };

//   const chartOptions = {
//     chart: {
//       type: "line",
//       height: 450,
//       toolbar: { show: false },
//       zoom: { enabled: false },
//     },
//     stroke: { curve: "smooth", width: 2 },
//     xaxis: {
//       type: "category",
//       labels: {
//         rotate: -45,
//         formatter: (value) => {
//           const date = new Date(value); // Convert the x value to a Date object
//           return date.toLocaleString("en-US", {
//             month: "short",
//             year: "numeric",
//           }); // Format as "Jan 2024"
//         },
//       },
//     },

//     tooltip: {
//       shared: true,
//       x: { format: "MMM yyyy" },
//       y: {
//         formatter: (value) =>
//           chartType === "percentage"
//             ? `${value}%`
//             : chartType === "price"
//             ? value.toFixed(2)
//             : value,
//       },
//     },
//     legend: { position: "top" },
//     colors: ["#04a676", "#e18605", "#075ed7", "#f3144c", "#9223f3"],
//   };

//   const chartSeries = useMemo(() => {
//     if (!processChartData) return [];

//     const indexMap = {
//       "Uranium Spot Price": processChartData.spotPrice,
//       "Prop Index":
//         chartType === "price"
//           ? processChartData.propIndex.price
//           : processChartData.propIndex.percentage,
//       "Prod Index":
//         chartType === "price"
//           ? processChartData.prodIndex.price
//           : processChartData.prodIndex.percentage,
//       "Planned Prod Index":
//         chartType === "price"
//           ? processChartData.plannedProdIndex.price
//           : processChartData.plannedProdIndex.percentage,
//       "Jr Miners Index":
//         chartType === "price"
//           ? processChartData.jrMinersIndex.price
//           : processChartData.jrMinersIndex.percentage,
//     };

//     return Object.entries(indexMap).map(([name, data]) => ({
//       name,
//       data: filterDataByDateRange(data),
//     }));
//   }, [processChartData, dateRange, chartType]);

//   if (loading) {
//     return (
//       <div className="flex items-center justify-center h-[450px]">
//         <p className="text-date">Loading data...</p>
//       </div>
//     );
//   }

//   if (error) {
//     return (
//       <div className="flex items-center justify-center h-[450px]">
//         <p className="text-red-400">Error loading chart: {error}</p>
//       </div>
//     );
//   }

//   return (
//     <div className="w-full p-1 py-4 md:p-4  border border-date/20 rounded-md">
//       <h1 className="font-semibold text-black1/90 text-lg lg:text-xl px-4">
//         Utracker Indexes
//       </h1>
//       <p className="text-lightgray text-sm mt-2 px-4 mb-4">
//         A chart showing Utracker Indexes and Uranium Spot Price over time.
//       </p>

//       <div className="flex justify-between items-center px-4 mb-4">
//         <div className="flex space-x-2">
//           <button
//             onClick={() => setChartType("price")}
//             className={`px-3 py-1 rounded text-sm ${
//               chartType === "price"
//                 ? "bg-green text-white"
//                 : "bg-gray-200 text-gray-700"
//             }`}
//           >
//             Price
//           </button>
//           <button
//             onClick={() => setChartType("percentage")}
//             className={`px-3 py-1 rounded text-sm ${
//               chartType === "percentage"
//                 ? "bg-green text-white"
//                 : "bg-gray-200 text-gray-700"
//             }`}
//           >
//             % Change
//           </button>
//         </div>
//         <div className="flex space-x-2">
//           <button
//             onClick={() => setDateRange("6m")}
//             className={`px-3 py-1 rounded text-sm ${
//               dateRange === "6m"
//                 ? "bg-green text-white"
//                 : "bg-gray-200 text-gray-700"
//             }`}
//           >
//             6M
//           </button>
//           <button
//             onClick={() => setDateRange("1y")}
//             className={`px-3 py-1 rounded text-sm ${
//               dateRange === "1y"
//                 ? "bg-green text-white"
//                 : "bg-gray-200 text-gray-700"
//             }`}
//           >
//             1Y
//           </button>
//           <button
//             onClick={() => setDateRange("all")}
//             className={`px-3 py-1 rounded text-sm ${
//               dateRange === "all"
//                 ? "bg-green text-white"
//                 : "bg-gray-200 text-gray-700"
//             }`}
//           >
//             All
//           </button>
//         </div>
//       </div>

//       <div className="mt-4">
//         <ReactApexChart
//           options={chartOptions}
//           series={chartSeries}
//           type="line"
//           height={400}
//         />
//       </div>
//     </div>
//   );
// };

// export default UtrackerIndexesChart;

// import React, { useState, useEffect, useMemo } from "react";
// import { URANIUM_INDEX } from "../api/uraniumAPI";
// import ReactApexChart from "react-apexcharts";
// import { Calendar } from "lucide-react";
// import { Colors } from "chart.js";

// const UtrackerIndexesChart = () => {
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [rawData, setRawData] = useState(null);
//   const [dateRange, setDateRange] = useState("1y");
//   const [chartType, setChartType] = useState("price");

//   useEffect(() => {
//     fetchData();
//   }, []);

//   const fetchData = async () => {
//     try {
//       const response = await fetch(URANIUM_INDEX);
//       const data = await response.json();
//       setRawData(Array.isArray(data) ? data[0] : data);
//       setLoading(false);
//     } catch (err) {
//       console.error("Chart error:", err);
//       setError(`${err.message}`);
//       setLoading(false);
//     }
//   };

//   const processChartData = useMemo(() => {
//     if (!rawData) return null;

//     const processIndex = (indexData) => {
//       // Get all dates from the data
//       const dates = Object.keys(indexData).sort();
//       const result = [];

//       // Find the first non-null value
//       let firstNonNullValue = null;
//       for (const date of dates) {
//         if (indexData[date] !== null) {
//           firstNonNullValue = indexData[date];
//           break;
//         }
//       }

//       // Process each date
//       for (const date of dates) {
//         if (indexData[date] === null) {
//           // For null values at the start, use the first non-null value
//           result.push({
//             x: date,
//             y: firstNonNullValue,
//           });
//         } else {
//           result.push({
//             x: date,
//             y: indexData[date],
//           });
//         }
//       }
//       return result;
//     };

//     const processPercentageChange = (indexData) => {
//       const dates = Object.keys(indexData).sort();
//       const result = [];

//       // Find first non-null value
//       let firstNonNullValue = null;
//       for (const date of dates) {
//         if (indexData[date] !== null) {
//           firstNonNullValue = indexData[date];
//           break;
//         }
//       }

//       let prevValue = firstNonNullValue;

//       for (const date of dates) {
//         if (indexData[date] === null) {
//           // For null values at start, assume 0% change
//           result.push({
//             x: date,
//             y: 0,
//           });
//         } else {
//           const percentChange =
//             ((indexData[date] - prevValue) / prevValue) * 100;
//           result.push({
//             x: date,
//             y: parseFloat(percentChange.toFixed(2)),
//           });
//           prevValue = indexData[date];
//         }
//       }
//       return result;
//     };

//     return {
//       spotPrice: processIndex(rawData.uranium_spot_price),
//       propIndex: {
//         price: processIndex(rawData.utracker_prop_index),
//         percentage: processPercentageChange(rawData.utracker_prop_index),
//       },
//       prodIndex: {
//         price: processIndex(rawData.utracker_prod_index),
//         percentage: processPercentageChange(rawData.utracker_prod_index),
//       },
//       plannedProdIndex: {
//         price: processIndex(rawData.utracker_planned_prod_index),
//         percentage: processPercentageChange(
//           rawData.utracker_planned_prod_index
//         ),
//       },
//       jrMinersIndex: {
//         price: processIndex(rawData.utracker_jr_miners_index),
//         percentage: processPercentageChange(rawData.utracker_jr_miners_index),
//       },
//     };
//   }, [rawData]);

//   // Rest of the component remains the same...
//   const filterDataByDateRange = (data) => {
//     if (!data) return [];

//     switch (dateRange) {
//       case "6m":
//         return data.slice(-6);
//       case "1y":
//         return data.slice(-12);
//       case "all":
//       default:
//         return data;
//     }
//   };

//   const chartOptions = {
//     chart: {
//       type: "line",
//       height: 450,
//       toolbar: { show: false },
//       zoom: { enabled: false },
//     },
//     stroke: { curve: "smooth", width: 2 },
//     xaxis: {
//       type: "category",
//       labels: {
//         rotate: -45,
//         formatter: (value) => {
//           const date = new Date(value);
//           return date.toLocaleString("en-US", {
//             month: "short",
//             year: "numeric",
//           });
//         },
//       },
//     },
//     tooltip: {
//       shared: true,
//       x: { format: "MMM yyyy" },
//       y: {
//         formatter: (value) =>
//           chartType === "percentage"
//             ? `${value}%`
//             : chartType === "price"
//             ? value.toFixed(2)
//             : value,
//       },
//     },
//     legend: { position: "top" },
//     colors: ["#04a676", "#e18605", "#075ed7", "#f3144c", "#9223f3"],
//   };

//   const chartSeries = useMemo(() => {
//     if (!processChartData) return [];

//     const indexMap = {
//       "Uranium Spot Price": processChartData.spotPrice,
//       "Prop Index":
//         chartType === "price"
//           ? processChartData.propIndex.price
//           : processChartData.propIndex.percentage,
//       "Prod Index":
//         chartType === "price"
//           ? processChartData.prodIndex.price
//           : processChartData.prodIndex.percentage,
//       "Planned Prod Index":
//         chartType === "price"
//           ? processChartData.plannedProdIndex.price
//           : processChartData.plannedProdIndex.percentage,
//       "Jr Miners Index":
//         chartType === "price"
//           ? processChartData.jrMinersIndex.price
//           : processChartData.jrMinersIndex.percentage,
//     };

//     return Object.entries(indexMap).map(([name, data]) => ({
//       name,
//       data: filterDataByDateRange(data),
//     }));
//   }, [processChartData, dateRange, chartType]);

//   if (loading) {
//     return (
//       <div className="flex items-center justify-center h-[450px]">
//         <p className="text-date">Loading data...</p>
//       </div>
//     );
//   }

//   if (error) {
//     return (
//       <div className="flex items-center justify-center h-[450px]">
//         <p className="text-red-400">Error loading chart: {error}</p>
//       </div>
//     );
//   }

//   return (
//     <div className="w-full p-1 py-4 md:p-4 border border-date/20 rounded-md">
//       <h1 className="font-semibold text-black1/90 text-lg lg:text-xl px-4">
//         Utracker Indexes
//       </h1>
//       <p className="text-lightgray text-sm mt-2 px-4 mb-4">
//         A chart showing Utracker Indexes and Uranium Spot Price over time.
//       </p>

//       <div className="flex justify-between items-center px-4 mb-4">
//         <div className="flex space-x-2">
//           <button
//             onClick={() => setChartType("price")}
//             className={`px-3 py-1 rounded text-sm ${
//               chartType === "price"
//                 ? "bg-green text-white"
//                 : "bg-gray-200 text-gray-700"
//             }`}
//           >
//             Price
//           </button>
//           <button
//             onClick={() => setChartType("percentage")}
//             className={`px-3 py-1 rounded text-sm ${
//               chartType === "percentage"
//                 ? "bg-green text-white"
//                 : "bg-gray-200 text-gray-700"
//             }`}
//           >
//             % Change
//           </button>
//         </div>
//         <div className="flex space-x-2">
//           <button
//             onClick={() => setDateRange("6m")}
//             className={`px-3 py-1 rounded text-sm ${
//               dateRange === "6m"
//                 ? "bg-green text-white"
//                 : "bg-gray-200 text-gray-700"
//             }`}
//           >
//             6M
//           </button>
//           <button
//             onClick={() => setDateRange("1y")}
//             className={`px-3 py-1 rounded text-sm ${
//               dateRange === "1y"
//                 ? "bg-green text-white"
//                 : "bg-gray-200 text-gray-700"
//             }`}
//           >
//             1Y
//           </button>
//           <button
//             onClick={() => setDateRange("all")}
//             className={`px-3 py-1 rounded text-sm ${
//               dateRange === "all"
//                 ? "bg-green text-white"
//                 : "bg-gray-200 text-gray-700"
//             }`}
//           >
//             All
//           </button>
//         </div>
//       </div>

//       <div className="mt-4">
//         <ReactApexChart
//           options={chartOptions}
//           series={chartSeries}
//           type="line"
//           height={400}
//         />
//       </div>
//     </div>
//   );
// };

// export default UtrackerIndexesChart;

import React, { useState, useEffect, useMemo } from "react";
import { URANIUM_INDEX } from "../api/uraniumAPI";
import ReactApexChart from "react-apexcharts";
import { Calendar } from "lucide-react";
import { Colors } from "chart.js";

const UtrackerIndexesChart = () => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [rawData, setRawData] = useState(null);
  const [dateRange, setDateRange] = useState("1y");
  const [chartType, setChartType] = useState("price");

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const response = await fetch(URANIUM_INDEX);
      const data = await response.json();
      setRawData(Array.isArray(data) ? data[0] : data);
      setLoading(false);
    } catch (err) {
      console.error("Chart error:", err);
      setError(`${err.message}`);
      setLoading(false);
    }
  };

  const processChartData = useMemo(() => {
    if (!rawData) return null;

    const processIndex = (indexData) => {
      if (!indexData || typeof indexData !== "object") {
        return [];
      }

      const dates = Object.keys(indexData).sort();
      const result = [];

      if (dates.every((date) => indexData[date] === null)) {
        return [];
      }

      let firstNonNullValue = null;
      for (const date of dates) {
        if (indexData[date] !== null) {
          firstNonNullValue = indexData[date];
          break;
        }
      }

      for (const date of dates) {
        result.push({
          x: date,
          y:
            indexData[date] !== null ? indexData[date] : firstNonNullValue || 0,
        });
      }
      return result;
    };

    const processPercentageChange = (indexData) => {
      if (!indexData || typeof indexData !== "object") {
        return [];
      }

      const dates = Object.keys(indexData).sort();
      const result = [];

      if (dates.every((date) => indexData[date] === null)) {
        return [];
      }

      let firstNonNullValue = null;
      for (const date of dates) {
        if (indexData[date] !== null) {
          firstNonNullValue = indexData[date];
          break;
        }
      }

      let prevValue = firstNonNullValue;

      for (const date of dates) {
        if (indexData[date] === null) {
          result.push({
            x: date,
            y: 0,
          });
        } else {
          const percentChange =
            ((indexData[date] - prevValue) / prevValue) * 100;
          result.push({
            x: date,
            y: parseFloat(percentChange.toFixed(2)),
          });
          prevValue = indexData[date];
        }
      }
      return result;
    };

    return {
      spotPrice: rawData.uranium_spot_price
        ? processIndex(rawData.uranium_spot_price)
        : [],
      propIndex: {
        price: processIndex(rawData.utracker_prop_index),
        percentage: processPercentageChange(rawData.utracker_prop_index),
      },
      prodIndex: {
        price: processIndex(rawData.utracker_prod_index),
        percentage: processPercentageChange(rawData.utracker_prod_index),
      },
      plannedProdIndex: {
        price: processIndex(rawData.utracker_planned_prod_index),
        percentage: processPercentageChange(
          rawData.utracker_planned_prod_index
        ),
      },
      jrMinersIndex: {
        price: processIndex(rawData.utracker_jr_miners_index),
        percentage: processPercentageChange(rawData.utracker_jr_miners_index),
      },
    };
  }, [rawData]);

  const filterDataByDateRange = (data) => {
    if (!data) return [];

    switch (dateRange) {
      case "6m":
        return data.slice(-6);
      case "1y":
        return data.slice(-12);
      case "all":
      default:
        return data;
    }
  };

  const chartOptions = {
    chart: {
      type: "line",
      height: 450,
      toolbar: { show: false },
      zoom: { enabled: false },
    },
    stroke: { curve: "smooth", width: 2 },
    xaxis: {
      type: "category",
      labels: {
        rotate: -45,
        formatter: (value) => {
          const date = new Date(value);
          return date.toLocaleString("en-US", {
            month: "short",
            year: "numeric",
          });
        },
      },
    },
    tooltip: {
      shared: true,
      x: { format: "MMM yyyy" },
      y: {
        formatter: (value) =>
          chartType === "percentage"
            ? `${value}%`
            : chartType === "price"
            ? value.toFixed(2)
            : value,
      },
    },
    legend: { position: "top" },
    colors: ["#04a676", "#e18605", "#075ed7", "#f3144c", "#9223f3"],
  };

  const chartSeries = useMemo(() => {
    if (!processChartData) return [];

    const indexMap = {
      "Uranium Spot Price": processChartData.spotPrice,
      "Prop Index":
        chartType === "price"
          ? processChartData.propIndex.price
          : processChartData.propIndex.percentage,
      "Prod Index":
        chartType === "price"
          ? processChartData.prodIndex.price
          : processChartData.prodIndex.percentage,
      "Planned Prod Index":
        chartType === "price"
          ? processChartData.plannedProdIndex.price
          : processChartData.plannedProdIndex.percentage,
      "Jr Miners Index":
        chartType === "price"
          ? processChartData.jrMinersIndex.price
          : processChartData.jrMinersIndex.percentage,
    };

    return Object.entries(indexMap)
      .filter(([_, data]) => data.length > 0)
      .map(([name, data]) => ({
        name,
        data: filterDataByDateRange(data),
      }));
  }, [processChartData, dateRange, chartType]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-[450px]">
        <p className="text-date">Loading data...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center h-[450px]">
        <p className="text-red-400">Error loading chart: {error}</p>
      </div>
    );
  }

  return (
    <div className="w-full p-1 py-4 md:p-4 border border-date/20 rounded-md">
      <h1 className="font-semibold text-black1/90 text-lg lg:text-xl px-4">
        Utracker Indexes
      </h1>
      <p className="text-lightgray text-sm mt-2 px-4 mb-4">
        A chart showing Utracker Indexes and Uranium Spot Price over time.
      </p>

      <div className="flex justify-between items-center px-4 mb-4">
        <div className="flex space-x-2">
          <button
            onClick={() => setChartType("price")}
            className={`px-3 py-1 rounded text-sm ${
              chartType === "price"
                ? "bg-green text-white"
                : "bg-gray-200 text-gray-700"
            }`}
          >
            Price
          </button>
          <button
            onClick={() => setChartType("percentage")}
            className={`px-3 py-1 rounded text-sm ${
              chartType === "percentage"
                ? "bg-green text-white"
                : "bg-gray-200 text-gray-700"
            }`}
          >
            % Change
          </button>
        </div>
        <div className="flex space-x-2">
          <button
            onClick={() => setDateRange("6m")}
            className={`px-3 py-1 rounded text-sm ${
              dateRange === "6m"
                ? "bg-green text-white"
                : "bg-gray-200 text-gray-700"
            }`}
          >
            6M
          </button>
          <button
            onClick={() => setDateRange("1y")}
            className={`px-3 py-1 rounded text-sm ${
              dateRange === "1y"
                ? "bg-green text-white"
                : "bg-gray-200 text-gray-700"
            }`}
          >
            1Y
          </button>
          <button
            onClick={() => setDateRange("all")}
            className={`px-3 py-1 rounded text-sm ${
              dateRange === "all"
                ? "bg-green text-white"
                : "bg-gray-200 text-gray-700"
            }`}
          >
            All
          </button>
        </div>
      </div>

      {chartSeries.length > 0 ? (
        <div className="mt-4">
          <ReactApexChart
            options={chartOptions}
            series={chartSeries}
            type="line"
            height={400}
          />
        </div>
      ) : (
        <div className="flex items-center justify-center h-[400px] text-gray-500">
          No data available for the selected indexes
        </div>
      )}
    </div>
  );
};

export default UtrackerIndexesChart;
