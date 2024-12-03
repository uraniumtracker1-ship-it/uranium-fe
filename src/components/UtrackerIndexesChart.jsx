// import React, { useState, useEffect } from "react";
// import ReactApexChart from "react-apexcharts";

// const UtrackerIndexesChart = () => {
//   const [chartData, setChartData] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   useEffect(() => {
//     fetchData();
//   }, []);

//   const fetchData = async () => {
//     try {
//       const response = await fetch(
//         "https://web-production-d96b.up.railway.app/api/uranium-index/"
//       );
//       const rawData = await response.json();
//       const data = Array.isArray(rawData) ? rawData[0] : rawData;

//       if (!data) {
//         throw new Error("No data received from API");
//       }

//       const indexProperties = Object.keys(data).filter(
//         (key) => typeof data[key] === "object" && key.includes("index")
//       );

//       if (indexProperties.length === 0) {
//         throw new Error("No index data found in API response");
//       }

//       const dates = new Set();
//       indexProperties.forEach((prop) => {
//         if (data[prop]) {
//           Object.keys(data[prop]).forEach((date) => dates.add(date));
//         }
//       });

//       const sortedDates = Array.from(dates).sort();

//       // Map the API keys to the desired full names
//       const indexFullNames = {
//         utracker_uranium_index: "Utracker Proprietary Index",
//         utracker_mining_index: "Tracker Producer Index",
//         utracker_energy_index: "Utracker Planned Producers Index",
//         utracker_fossil_index: "Utracker Jr Miners Index",
//       };

//       const series = indexProperties.map((prop) => {
//         const seriesName = indexFullNames[prop] || prop;

//         return {
//           name: seriesName,
//           data: sortedDates.map((date) => ({
//             x: new Date(date).getTime(),
//             y: data[prop]?.[date] || null,
//           })),
//         };
//       });

//       const options = {
//         chart: {
//           type: "line",
//           height: 350,
//           background: "#ffffff0",
//           animations: {
//             enabled: true,
//             easing: "easeinout",
//             speed: 800,
//             animateGradually: {
//               enabled: true,
//               delay: 150,
//             },
//             dynamicAnimation: {
//               enabled: true,
//               speed: 350,
//             },
//           },
//           toolbar: {
//             show: false,
//           },
//           zoom: {
//             enabled: false,
//           },
//         },
//         stroke: {
//           curve: "smooth",
//           width: 3,
//           lineCap: "round",
//         },
//         colors: ["#027f3a", "#1C826A", "#30822d", "#12bc51"],
//         markers: {
//           size: 0,
//           hover: {
//             size: 5,
//             sizeOffset: 3,
//           },
//         },
//         grid: {
//           show: true,
//           borderColor: "#3333333e",
//           strokeDashArray: 3,
//           position: "back",
//           xaxis: {
//             lines: {
//               show: true,
//               opacity: 0.1,
//             },
//           },
//           yaxis: {
//             lines: {
//               show: true,
//               opacity: 0.1,
//             },
//           },
//         },
//         theme: {
//           mode: "light",
//           palette: "palette1",
//         },
//         xaxis: {
//           type: "datetime",
//           labels: {
//             datetimeFormatter: {
//               year: "yyyy",
//               month: "MMM 'yy",
//               day: "dd MMM",
//             },
//             rotate: 0,
//             style: {
//               colors: "#494949a1",
//               fontSize: "12px",
//             },
//           },
//           axisBorder: {
//             show: true,
//             color: "#333333",
//           },
//           axisTicks: {
//             show: true,
//             color: "#333333",
//           },
//           crosshairs: {
//             show: true,
//             stroke: {
//               color: "#444444",
//               width: 1,
//             },
//           },
//         },
//         yaxis: {
//           tickAmount: 5,
//           labels: {
//             formatter: (value) => (value ? value.toFixed(2) : "0.00"),
//             style: {
//               colors: "#494949a1",
//               fontSize: "12px",
//             },
//           },
//         },
//         tooltip: {
//           shared: true,
//           intersect: false,
//           theme: "light",
//           y: {
//             formatter: function (y) {
//               if (typeof y !== "undefined") {
//                 return y.toFixed(2);
//               }
//               return "No data";
//             },
//           },
//           x: {
//             format: "dd MMM yyyy",
//           },
//           style: {
//             fontSize: "12px",
//           },
//         },
//         legend: {
//           position: "top",
//           horizontalAlign: "center",
//           fontSize: "14px",
//           labels: {
//             colors: "#494949a1",
//           },
//           markers: {
//             width: 12,
//             height: 12,
//             strokeWidth: 0,
//             radius: 12,
//           },
//           itemMargin: {
//             horizontal: 10,
//             vertical: 8,
//           },
//         },
//         responsive: [
//           {
//             breakpoint: 480,
//             options: {
//               legend: {
//                 position: "bottom",
//                 offsetY: 7,
//               },
//             },
//           },
//         ],
//       };

//       setChartData({ series, options });
//       setLoading(false);
//     } catch (err) {
//       console.error("Chart error:", err);
//       setError(`${err.message}`);
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="w-full p-1 py-3 md:p-4 bg-green/10 border border-date/20 rounded-md">
//       <h1 className="font-semibold text-black1/90 text-lg lg:text-xl px-4">
//         Utracker Indexes
//       </h1>
//       <p className="text-lightgray text-sm mt-2 px-4 mb-8">
//         A chart showing Utracker Indexes over time.
//       </p>

//       {loading ? (
//         <div className="flex items-center justify-center h-[450px]">
//           <p className="text-date">Loading data...</p>
//         </div>
//       ) : error ? (
//         <div className="flex items-center justify-center h-[450px]">
//           <p className="text-red-400">Error loading chart: {error}</p>
//         </div>
//       ) : (
//         <div className="mt-4">
//           <ReactApexChart
//             options={chartData.options}
//             series={chartData.series}
//             type="line"
//             height={450}
//           />
//         </div>
//       )}
//     </div>
//   );
// };

// export default UtrackerIndexesChart;

import React, { useState, useEffect, useMemo } from "react";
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
      const response = await fetch(
        "https://web-production-d96b.up.railway.app/api/uranium-index/"
      );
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
      return Object.entries(indexData)
        .filter(([, value]) => value !== null)
        .map(([date, value]) => ({ x: date, y: value }));
    };

    const processPercentageChange = (indexData) => {
      const entries = Object.entries(indexData).filter(
        ([, value]) => value !== null
      );

      return entries.map(([date, value], index) => {
        if (index === 0) return { x: date, y: 0 };
        const prevValue = entries[index - 1][1];
        const percentChange = ((value - prevValue) / prevValue) * 100;
        return { x: date, y: parseFloat(percentChange.toFixed(2)) };
      });
    };

    return {
      spotPrice: processIndex(rawData.uranium_spot_price),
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
          const date = new Date(value); // Convert the x value to a Date object
          return date.toLocaleString("en-US", {
            month: "short",
            year: "numeric",
          }); // Format as "Jan 2024"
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

    return Object.entries(indexMap).map(([name, data]) => ({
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
    <div className="w-full p-1 py-4 md:p-4  border border-date/20 rounded-md">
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

      <div className="mt-4">
        <ReactApexChart
          options={chartOptions}
          series={chartSeries}
          type="line"
          height={400}
        />
      </div>
    </div>
  );
};

export default UtrackerIndexesChart;
