import React, { useState, useMemo } from "react";
import Chart from "react-apexcharts";
import { uranium_price } from "../uranium_price2";

const HomeLUraniumSpotPrice = ({
  fontSize = 1,
  legend = false,
  height = 265,
}) => {
  const [selectedRange, setSelectedRange] = useState("1y"); // Default to 1Y

  // Prepare chart data with explicit date parsing
  const chartData = useMemo(() => {
    const spotData = uranium_price.spotPrices.flatMap((yearData) =>
      yearData.prices.map((monthData, index) => ({
        x: new Date(yearData.year, index, 1).getTime(),
        y: monthData.price,
      }))
    );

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

  // ApexCharts options with dynamic font size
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
        {/* <p className="text-lightgray text-sm mt-2 px-4">
          A long-term time series of the uranium price.
        </p> */}
        <p className="mt-1 font-medium text-date text-sm px-4">
          Source:{" "}
          <a
            target="_blank"
            className="text-date hover:text-green transition-all duration-200"
            href="https://www.cameco.com/invest/markets/uranium-price"
          >
            cameco.com
          </a>
          <p className="mt-1.5 text-black1/70 text-sm">
            The uranium spot price has experienced significant movement over the
            past year, reflecting growing interest in nuclear energy...
          </p>
        </p>
      </a>
    </div>
  );
};

export default HomeLUraniumSpotPrice;
