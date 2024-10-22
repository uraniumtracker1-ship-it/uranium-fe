// import React, { useState } from "react";
// import ReactApexChart from "react-apexcharts";

// const Data1UraniumSpotPrice = ({ data }) => {
//   const chartData = data[0];
//   const allMonths = [
//     "Jan", "Feb", "Mar", "Apr", "May", "Jun",
//     "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
//   ];
//   const years = Object.keys(chartData.spot_price["Jan"]);
//   const [selectedYear, setSelectedYear] = useState("All");

//   const dates = years.flatMap((year) =>
//     allMonths.map((month) => `${month} ${year}`)
//   );

//   const spotPrices = dates.map((date) => {
//     const [month, year] = date.split(" ");
//     return parseFloat(chartData.spot_price[month][year]) || null;
//   });

//   const longTermPrices = dates.map((date) => {
//     const [month, year] = date.split(" ");
//     return parseFloat(chartData.long_term_price[month][year]) || null;
//   });

//   const filteredSpotPrices =
//     selectedYear === "All"
//       ? spotPrices
//       : dates
//           .filter((date) => date.includes(selectedYear))
//           .map((date) => {
//             const [month, year] = date.split(" ");
//             return parseFloat(chartData.spot_price[month][year]) || null;
//           });

//   const filteredLongTermPrices =
//     selectedYear === "All"
//       ? longTermPrices
//       : dates
//           .filter((date) => date.includes(selectedYear))
//           .map((date) => {
//             const [month, year] = date.split(" ");
//             return parseFloat(chartData.long_term_price[month][year]) || null;
//           });

//   const chartOptions = {
//     chart: {
//       type: "line",
//       background: "transparent",
//       toolbar: { show: false },
//       zoom: { enabled: false },
//     },
//     colors: ["#087d5a", "#5ad8b3"],
//     xaxis: {
//       categories:
//         selectedYear === "All"
//           ? dates
//           : dates.filter((date) => date.includes(selectedYear)),
//       labels: { style: { colors: "#9ca3afa2", fontSize: 10 } },
//       axisBorder: { show: true, color: "#9ca3afa2" },
//       axisTicks: { show: true, color: "#9ca3afa2" },
//     },
//     yaxis: {
//       labels: { style: { colors: "#9ca3afa2", fontSize: 10 } },
//       min: 0,
//       max: 125,
//       tickAmount: 5,
//     },
//     tooltip: { theme: "dark", shared: true, intersect: false },
//     stroke: { curve: "smooth", width: 2.1 },
//     grid: { borderColor: "#3333339f" },
//     legend: { labels: { colors: "#9ca3afa2" }, show: false },
//   };

//   const series = [
//     { name: "Spot Price", data: filteredSpotPrices },
//     { name: "Long Term Price", data: filteredLongTermPrices },
//   ];

//   return (
//     <div className="bg-zinc-800/20 borde border-zinc-700 rounded-lg p-4 py-5 mt-10 md:mt-0">
//       <div className="flex justify-start w-[8rem] items-center mb-5 ml-4">
//         <label htmlFor="year" className="text-gray-300 text-sm">
//           Year
//         </label>
//         <select
//           id="year"
//           value={selectedYear}
//           onChange={(e) => setSelectedYear(e.target.value)}
//           className="ml-2 p-1 rounded border border-[#373535] bg-black1 text-gray-300 text-[12.2px] w-full md:w-auto"
//         >
//           <option value="All">All</option>
//           {years.map((year) => (
//             <option key={year} value={year}>
//               {year}
//             </option>
//           ))}
//         </select>
//       </div>
//       <div className="w-full">
//         <div className="min-w-[300px]">
//           <ReactApexChart
//             options={chartOptions}
//             series={series}
//             type="line"
//             height={360}
//           />
//         </div>
//       </div>
//       <a href="/uranium-spot-price">
//         <h1 className="font-medium text-white text-lg lg:text-xl px-4">
//           Uranium Spot Prices
//         </h1>
//         <p className="text-gray-400 text-sm mt-2 px-4">
//           A long-term time series of the uranium price.
//         </p>
//       </a>
//     </div>
//   );
// };

// export default Data1UraniumSpotPrice;

// chart from json ==================================================================================================================

// import React, { useState, useMemo } from "react";
// import Chart from "react-apexcharts";
// import { uranium_price } from "../uranium_price";

// const UraniumPriceChart = () => {
//   const [selectedYear, setSelectedYear] = useState("all");

//   const years = useMemo(() => {
//     return [
//       "all",
//       ...new Set(uranium_price.spotPrices.map((yearData) => yearData.year)),
//     ];
//   }, []);

//   const filteredData = useMemo(() => {
//     if (selectedYear === "all") {
//       return uranium_price.spotPrices; // All years
//     }
//     return uranium_price.spotPrices.filter(
//       (yearData) => yearData.year === parseInt(selectedYear)
//     ); // Specific year
//   }, [selectedYear]);

//   // Chart labels and data based on selection
//   const chartLabels = filteredData.flatMap((yearData) => {
//     if (selectedYear === "all") {
//       // For all years, include only Jan and Jul
//       return yearData.prices
//         .filter(
//           (monthData) => monthData.month === "Jan" || monthData.month === "Jul"
//         )
//         .map((monthData) => `${monthData.month} ${yearData.year}`);
//     } else {
//       // For selected year, include all months
//       return yearData.prices.map(
//         (monthData) => `${monthData.month} ${yearData.year}`
//       );
//     }
//   });

//   const chartData = filteredData.flatMap((yearData) => {
//     if (selectedYear === "all") {
//       // For all years, include only Jan and Jul
//       return yearData.prices
//         .filter(
//           (monthData) => monthData.month === "Jan" || monthData.month === "Jul"
//         )
//         .map((monthData) => monthData.price);
//     } else {
//       // For selected year, include all months
//       return yearData.prices.map((monthData) => monthData.price);
//     }
//   });

//   const options = {
//     chart: {
//       type: "line",
//       height: 460,
//       toolbar: { show: false },
//       zoom: { enabled: false },
//     },
//     grid: { borderColor: "#3333339f" },
//     title: {
//       align: "center",
//       style: { fontSize: "18px" },
//     },
//     xaxis: {
//       categories: chartLabels,
//       labels: {
//         style: { colors: "#9ca3afa2", fontSize: 9 },
//         offsetY: 0,
//       },
//       axisBorder: { show: true, color: "#9ca3afa2" },
//       axisTicks: { show: true, color: "#9ca3afa2" },
//     },
//     yaxis: {
//       labels: { style: { colors: "#9ca3afa2" } },
//     },
//     stroke: { curve: "smooth", width: 2 },
//     tooltip: {
//       theme: "dark",
//       y: { formatter: (value) => `$${value}` },
//     },
//     markers: { size: 0 },
//     colors: ["#08c089"],
//   };

//   const series = [{ name: uranium_price.title, data: chartData }];

//   return (
//     <div className="w-full p-1 py-3 md:p-4 bg-zinc-800/20 rounded-md">
//       <a href="/uranium-spot-price">
//         <h1 className="font-medium text-white text-lg lg:text-xl px-4">
//           Uranium Spot Prices
//         </h1>
//         <p className="text-gray-400 text-sm mt-2 px-4">
//           A long-term time series of the uranium price.
//         </p>
//       </a>
//       <div className="mt-10 text-white/80">
//         <label htmlFor="yearFilter" className="mr-2 text-[13px] ml-3">
//           Year
//         </label>
//         <select
//           id="yearFilter"
//           value={selectedYear}
//           onChange={(e) => setSelectedYear(e.target.value)}
//           className="p-1 rounded-sm border-[0.3px] border-white/80 bg-black1 text-white text-[12px]"
//         >
//           {years.map((year) => (
//             <option key={year} value={year}>
//               {year === "all" ? "All Years" : year}
//             </option>
//           ))}
//         </select>
//       </div>
//       <Chart options={options} series={series} type="line" height={450} />

//     </div>
//   );
// };

// export default UraniumPriceChart;

// btns filter chart ========================================================================================================
import React, { useState, useMemo } from "react";
import Chart from "react-apexcharts";
import { uranium_price } from "../uranium_price2";

const UraniumPriceChart = () => {
  const [selectedRange, setSelectedRange] = useState("all");

  // Function to filter data based on selected range
  const filteredData = useMemo(() => {
    const allSpotData = uranium_price.spotPrices.flatMap((yearData) => {
      return yearData.prices.map((monthData) => ({
        year: yearData.year,
        date: new Date(`${yearData.year}-${monthData.month}`),
        price: monthData.price,
      }));
    });

    const allLongTermData = uranium_price.longTermPrices.flatMap((yearData) => {
      return yearData.prices.map((monthData) => ({
        year: yearData.year,
        date: new Date(`${yearData.year}-${monthData.month}`),
        price: monthData.price,
      }));
    });

    // Find the latest date in the dataset
    const latestDate = new Date(Math.max(...allSpotData.map((data) => data.date)));

    const rangeFilters = {
      "1y": (date) =>
        date >= new Date(latestDate.getFullYear() - 1, latestDate.getMonth()),
      "2y": (date) =>
        date >= new Date(latestDate.getFullYear() - 2, latestDate.getMonth()),
      "3y": (date) =>
        date >= new Date(latestDate.getFullYear() - 3, latestDate.getMonth()),
      "4y": (date) =>
        date >= new Date(latestDate.getFullYear() - 4, latestDate.getMonth()),
      "5y": (date) =>
        date >= new Date(latestDate.getFullYear() - 5, latestDate.getMonth()),
      all: () => true,
    };

    // Filter the spot and long-term data based on the selected range
    const filteredSpotData = allSpotData.filter((data) => rangeFilters[selectedRange](data.date));
    const filteredLongTermData = allLongTermData.filter((data) => rangeFilters[selectedRange](data.date));

    return { filteredSpotData, filteredLongTermData };
  }, [selectedRange]);

  // Prepare chart data (dates and prices)
  const spotChartData = filteredData.filteredSpotData.map((data) => ({
    x: data.date.getTime(), // Using timestamp for datetime format
    y: data.price,
  }));

  const longTermChartData = filteredData.filteredLongTermData.map((data) => ({
    x: data.date.getTime(), // Using timestamp for datetime format
    y: data.price,
  }));

  const options = {
    chart: {
      type: "line",
      height: 460,
      toolbar: { show: false },
      zoom: { enabled: false },
    },
    legend:{
      show: false
    },
    grid: { borderColor: "#3333339f" },
    title: {
      align: "center",
      style: { fontSize: "18px" },
    },
    xaxis: {
      type: "datetime", // Using datetime for proper date scaling
      labels: {
        style: { colors: "#9ca3afa2", fontSize: 11.5 },
        format: selectedRange === "all" ? "yyyy" : "MMM yyyy",
        datetimeFormatter: {
          year: "yyyy",
          month: "MMM 'yy",
          day: "dd MMM",
        },
      },
      axisBorder: { show: true, color: "#9ca3afa2" },
      axisTicks: { show: true, color: "#9ca3afa2" },
    },
    yaxis: {
      labels: { style: { colors: "#9ca3afa2" } },
    },
    stroke: { curve: "smooth", width: 2 },
    tooltip: {
      theme: "dark",
      x: { format: "MMMM yyyy" }, // Show full date in tooltip
      y: { formatter: (value) => `$${value}` },
    },
    markers: { size: 0 },
    colors: ["#04a676", "#cef7ea"], // Different colors for the two lines
  };

  const series = [
    { name: "Spot Prices", data: spotChartData },
    { name: "Long-Term Prices", data: longTermChartData },
  ];

  return (
    <div className="w-full p-1 py-3 md:p-4 bg-zinc-800/20 rounded-md">
      <a href="/uranium-spot-price">
        <h1 className="font-medium text-white text-lg lg:text-xl px-4">
          Uranium Spot Prices
        </h1>
        <p className="text-gray-400 text-sm mt-2 px-4">
          A long-term time series of the uranium price.
        </p>
        <p className="mt-2 font-light text-white/70 text-sm px-4">
          source:{" "}
          <a
            target="_blank"
            className="text-white/50 hover:text-lime2 transition-all duration-200"
            href="https://www.cameco.com/invest/markets/uranium-price"
          >
            cameco.com
          </a>
        </p>
      </a>
      <div className="mt-10 mb-4 text-white/80 flex gap-2 ml-0 md:ml-4">
        {/* Filter buttons for time ranges */}
        {[
          { label: "All", value: "all" },
          { label: "1Y", value: "1y" },
          { label: "2Y", value: "2y" },
          { label: "3Y", value: "3y" },
          { label: "4Y", value: "4y" },
          { label: "5Y", value: "5y" },
        ].map((range) => (
          <button
            key={range.value}
            onClick={() => setSelectedRange(range.value)}
            className={`text-[12px] px-[6px] py-[5px] ${
              selectedRange === range.value
                ? "bg-lime2 font-bold text-black1"
                : "bg-zinc-800"
            }`}
          >
            {range.label}
          </button>
        ))}
      </div>
      <Chart options={options} series={series} type="line" height={450} />
    </div>
  );
};

export default UraniumPriceChart;
