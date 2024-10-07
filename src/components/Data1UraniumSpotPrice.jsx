import React from "react";
import ReactApexChart from "react-apexcharts";

const UraniumBarChart = ({ data }) => {
  const years = Object.keys(data.data_points_summary);
  const startPrices = years.map(
    (year) => data.data_points_summary[year].start_price
  );
  const endPrices = years.map(
    (year) => data.data_points_summary[year].end_price
  );

  const options = {
    chart: {
      type: "bar",
      height: 350,
      background: "#", // Dark background
      toolbar: {
        show: false, // Disable the hamburger menu
      },
      zoom: {
        enabled: false, // Disable zooming when scrolling
      },
    },
    legend: {
      show: false, // Hide the legend
    },
    title: {
      // text: "Uranium Prices Comparison",
      align: "center",
      style: {
        fontSize: "12",
        fontWeight: "500",
        color: "#ffffff50", // White title for contrast
      },
    },
    xaxis: {
      categories: years,
      labels: {
        style: {
          colors: "#9ca3af2c", // Light gray for labels
        },
      },
      axisBorder: {
        show: true,
        color: "#9ca3af2c", // Change this to the desired color for the X-axis line
      },
      axisTicks: {
        show: true,
        color: "#9ca3af2c", // Change this to the desired color for the tick marks
      },
    },
    yaxis: {
      title: {
        // text: "Price (USD)",
        style: {
          color: "#9CA3AF",
        },
      },
      labels: {
        style: {
          colors: "#9ca3af2c",
        },
      },
    },
    grid: {
      borderColor: "#2727274b", // Subtle grid lines
    },
    tooltip: {
      theme: "dark", // Dark-themed tooltip
      style: {
        fontSize: "12px", // Adjust the font size if needed
      },
      fillSeriesColor: false, // Avoid the default tooltip color
      onDatasetHover: {
        highlightDataSeries: false, // Disable highlight
      },
      marker: {
        show: true, // Show marker on hover
      },
      background: "#1c1b1b", // Custom background color
      borderColor: "#333333", // Custom border color to match background
      dropShadow: {
        enabled: false, // Remove shadow effect from the tooltip
      },
    },
    plotOptions: {
      bar: {
        horizontal: false,
        borderRadius: 2,
        columnWidth: "52%",
        dataLabels: {
          enabled: false, // Completely disable data labels
          position: 'top'
        },
      },
    },
  };

  const series = [
    {
      name: "Start Price",
      data: startPrices,
      color: "#1DBF8D", // Green for start prices
    },
    {
      name: "End Price",
      data: endPrices,
      color: "#087d5a", // Red for end prices
    },
  ];

  return (
    <div className="bg-zinc-800/4 borde border-[#373535] rounded-lg shadow-md p- px-">
      <div className="rounded-md -ml-[16px] pr-2">
        <ReactApexChart
          options={options}
          series={series}
          type="bar"
          height={240}
        />
      </div>
      <h1 className="font-medium text-white text-lg lg:text-xl mt-2">
        Uranium Spot Prices
      </h1>
      <p className="text-gray-400 text-sm mt-2">
        A long-term time series of the uranium price in various currencies.{" "}
        <br />
        <span className="text-[12px] text-white/50">
          {data.x_axis.date_range.start_date} -{" "}
          {data.x_axis.date_range.end_date}
        </span>
      </p>
    </div>
  );
};

export default UraniumBarChart;
