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
    const latestDate = new Date(
      Math.max(...allSpotData.map((data) => data.date))
    );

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
    const filteredSpotData = allSpotData.filter((data) =>
      rangeFilters[selectedRange](data.date)
    );
    const filteredLongTermData = allLongTermData.filter((data) =>
      rangeFilters[selectedRange](data.date)
    );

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
    legend: {
      show: false,
    },
    grid: { borderColor: "#3333333e" },
    title: {
      align: "center",
      style: { fontSize: "18px" },
    },
    xaxis: {
      type: "datetime", // Using datetime for proper date scaling
      labels: {
        style: { colors: "#494949a1", fontSize: 11.5 },
        format: selectedRange === "all" ? "yyyy" : "MMM yyyy",
        datetimeFormatter: {
          year: "yyyy",
          month: "MMM 'yy",
          day: "dd MMM",
        },
      },
      axisBorder: { show: true, color: "#494949a1" },
      axisTicks: { show: true, color: "#494949a1" },
    },
    yaxis: {
      labels: { style: { colors: "#494949a1" } },
    },
    stroke: { curve: "smooth", width: 2 },
    tooltip: {
      theme: "light",
      x: { format: "MMMM yyyy" }, // Show full date in tooltip
      y: { formatter: (value) => `$${value}` },
    },
    markers: { size: 0 },
    colors: ["#04a676", "#046647"], // Different colors for the two lines
  };

  const series = [
    { name: "Spot Prices", data: spotChartData },
    { name: "Long-Term Prices", data: longTermChartData },
  ];

  return (
    <div className="w-full p-1 py-3 md:p-4 bg-green/10 border border-date/20 rounded-md">
      <a href="/uranium-spot-price">
        <h1 className="font-medium text-black1/90 text-lg lg:text-xl px-4">
          Uranium Spot Prices
        </h1>
        <p className="text-lightgray text-sm mt-2 px-4">
          A long-term time series of the uranium price.
        </p>
        <p className="mt-2 font-medium text-date text-sm px-4">
          source:{" "}
          <a
            target="_blank"
            className="text-date hover:text-lime2 transition-all duration-200"
            href="https://www.cameco.com/invest/markets/uranium-price"
          >
            cameco.com
          </a>
        </p>
      </a>
      <div className="mt-10 mb-4 text-white flex gap-2 ml-0 md:ml-4">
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
