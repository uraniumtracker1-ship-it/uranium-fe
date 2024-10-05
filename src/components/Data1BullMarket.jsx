import React from "react";
import ReactApexChart from "react-apexcharts";

const Data1BullMarket = ({ data }) => {
  // Extracting data for the chart
  const years = Object.keys(data.uranium_prices);
  const prices = Object.values(data.uranium_prices).map(
    (price) => parseFloat(price.slice(1)) // Removing the dollar sign and converting to number
  );

  // ApexCharts options and series
  const options = {
    chart: {
      type: "line",
      height: 350,
      background: "#", // Dark background (tailwind black-900)
      toolbar: {
        show: false, // Remove hamburger menu
      },
      zoom: {
        enabled: false, // Disable zooming when scrolling
      },
    },
    title: {
      // text: "Uranium Prices Over the Years",
      align: "center",
      style: {
        color: "#F9FAFB", // Light text for contrast
      },
    },
    xaxis: {
      categories: years, // X-axis labels (Years)
      title: {
        text: "Year",
        style: {
          color: "#D1D5DB", // Light text for X-axis title
        },
      },
      labels: {
        style: {
          colors: "#D1D5DB", // Light labels for X-axis
        },
      },
    },
    yaxis: {
      title: {
        text: "Price in USD",
        style: {
          color: "#D1D5DB", // Light text for Y-axis title
        },
      },
      labels: {
        style: {
          colors: "#D1D5DB", // Light labels for Y-axis
        },
      },
    },
    stroke: {
      curve: "smooth", // Smooth curve for the line
    },
    grid: {
      borderColor: "#374151", // Subtle dark grid lines
    },
    animations: {
      enabled: false, // Disable animations that might cause interference
    },
    fill: {
      type: "solid", // Changed from gradient to solid
    },
    tooltip: {
      theme: "dark", // Dark-themed tooltips
      x: {
        format: "yyyy", // Format for x-axis tooltip
      },
      style: {
        fontSize: "12px",
        color: "#F9FAFB",
      },
    },
    colors: ["#4ade80"], // Solid green line color
  };

  const series = [
    {
      name: "Uranium Prices (USD)",
      data: prices, // Y-axis data (Uranium prices)
    },
  ];

  return (
    <div className="bg-zinc-800/4 border border-[#373535] rounded-lg shadow-md p-5 px-7">
      <div className="">
        {" "}
        {/* Dark background container */}
        {/* ApexCharts component */}
        <div className="py-3 mt- h-[300px] sm:h-[325px]">
          <ReactApexChart
            options={options}
            series={series}
            type="line"
            height={360}
          />
        </div>
        <h1 className="font-bold text-white text-lg lg:text-xl mt-[5.5rem]">
          New Uranium Bull Market is Underway, Potentially with Room to Run
        </h1>
        <p className="font-medium text-gray-400 mt-2 text-[14px]">
          {/* Add description or additional content here */}
        </p>
      </div>
    </div>
  );
};

export default Data1BullMarket;
