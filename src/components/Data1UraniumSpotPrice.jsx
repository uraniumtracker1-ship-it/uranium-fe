import React, { useState } from "react";
import ReactApexChart from "react-apexcharts";

const Data1UraniumSpotPrice = ({ data }) => {
  // Extract the relevant data for the chart
  const chartData = data[0];
  const allMonths = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ]; // Include all months
  const years = Object.keys(chartData.spot_price["Jan"]); // Get all available years

  // State to manage selected year
  const [selectedYear, setSelectedYear] = useState("All");

  // Create an array of dates in ascending order for all months
  const dates = years.flatMap((year) =>
    allMonths.map((month) => `${month} ${year}`)
  );

  // Prepare series data for the chart
  const spotPrices = dates.map((date) => {
    const [month, year] = date.split(" ");
    return parseFloat(chartData.spot_price[month][year]) || null;
  });

  const longTermPrices = dates.map((date) => {
    const [month, year] = date.split(" ");
    return parseFloat(chartData.long_term_price[month][year]) || null;
  });

  // Filter data based on selected year
  const filteredSpotPrices =
    selectedYear === "All"
      ? spotPrices
      : dates
          .filter((date) => date.includes(selectedYear))
          .map((date) => {
            const [month, year] = date.split(" ");
            return parseFloat(chartData.spot_price[month][year]) || null;
          });

  const filteredLongTermPrices =
    selectedYear === "All"
      ? longTermPrices
      : dates
          .filter((date) => date.includes(selectedYear))
          .map((date) => {
            const [month, year] = date.split(" ");
            return parseFloat(chartData.long_term_price[month][year]) || null;
          });

  // Configure the chart options
  const chartOptions = {
    chart: {
      type: "line",
      background: "transparent",
      toolbar: { show: false },
      zoom: { enabled: false },
    },
    colors: ["#087d5a", "#5ad8b3"], // Colors for spot and long-term price lines
    xaxis: {
      categories:
        selectedYear === "All"
          ? dates
          : dates.filter((date) => date.includes(selectedYear)),
      // title: { text: "Date" },
      labels: { style: { colors: "#9ca3afa2", fontSize: 10 } },
      axisBorder: {
        show: true,
        color: "#9ca3afa2", // Change this to the desired color for the X-axis line
      },
      axisTicks: {
        show: true,
        color: "#9ca3afa2", // Change this to the desired color for the tick marks
      },
    },
    yaxis: {
      // title: { text: "Price" },
      labels: { style: { colors: "#9ca3afa2", fontSize: 10 } },

      min: 0, // Set minimum value
      max: 125, // Set maximum value
      tickAmount: 5, // Number of ticks (0, 25, 50, 75, 100)
    },
    tooltip: {
      theme: "dark",
      shared: true,
      intersect: false,
    },
    stroke: {
      curve: "smooth",
      width: 2.1,
    },
    grid: {
      borderColor: "#3333339f", // Darker grid lines
    },
    legend: {
      labels: { colors: "#9ca3afa2" },
      show: false,
    },
  };

  // Define the series for the chart
  const series = [
    { name: "Spot Price", data: filteredSpotPrices },
    { name: "Long Term Price", data: filteredLongTermPrices },
  ];

  return (
    <div className="bg-zinc-800/20 borde border-zinc-700 rounded-lg p-4 py-5">
      <div className="flex justify-start items-center mb-5 ml-4">
        <label htmlFor="" className="text-gray-300 text-sm">
          Year
        </label>
        <select
          value={selectedYear}
          onChange={(e) => setSelectedYear(e.target.value)}
          className="ml-2 p-1 rounded border border-[#373535] bg-black1 text-gray-300 text-[12.2px] w-full md:w-auto"
        >
          <option value="All">All</option>
          {years.map((year) => (
            <option key={year} value={year}>
              {year}
            </option>
          ))}
        </select>
      </div>
      <div className="">
        <ReactApexChart
          options={chartOptions}
          series={series}
          type="line"
          height={350}
        />
      </div>
      <a href="/uranium-spot-price" className="">
        <h1 className="font-medium text-white text-lg lg:text-xl px-4">
          Uranium Spot Prices
        </h1>
        <p className="text-gray-400 text-sm mt-2 px-4">
          A long-term time series of the uranium price.
        </p>
      </a>
    </div>
  );
};

export default Data1UraniumSpotPrice;
