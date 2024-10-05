import React from "react";
import Chart from "react-apexcharts";

const Data2ODFElectricityDemand = ({ data }) => {
  // Prepare chart data
  const chartData = {
    series: [
      {
        name: "World Electricity Demand (TWh)",
        data: Object.values(data.chart_data).map((value) => {
          // Convert "Slightly higher than 2021" to a number for 2022
          if (
            typeof value === "string" &&
            value.toLowerCase().includes("higher than 2021")
          ) {
            return data.chart_data["2021"] * 1.02; // Assuming 2% higher than 2021
          }
          return parseFloat(value);
        }),
      },
    ],
    options: {
      chart: {
        type: "bar",
        background: "#", // Dark background
        toolbar: {
          show: false, // Disable toolbar for minimalism
        },
      },
      plotOptions: {
        bar: {
          borderRadius: 4,
          horizontal: false,
        },
      },
      dataLabels: {
        enabled: false,
      },
      xaxis: {
        categories: Object.keys(data.chart_data),
        labels: {
          style: {
            colors: "#fff", // Maintain dark theme
          },
        },
        title: {
          text: "Year",
          style: {
            color: "#fff", // Dark theme consistency
            fontWeight: 100,
            fontSize: 10,
          },
        },
      },
      yaxis: {
        title: {
          text: "TWh (Terawatt-hour)",
          style: {
            color: "#fff", // Keep text white for dark theme
            fontWeight: 100,
            fontSize: 10,
          },
        },
        labels: {
          style: {
            colors: "#fff", // Dark theme consistency
          },
        },
      },
      title: {
        // text: data.title,
        align: "left",
        style: {
          color: "#fff", // Maintain white text for title
        },
      },
      tooltip: {
        theme: "dark", // Ensure tooltip fits dark theme
      },
      colors: ["rgba(54, 162, 235, 0.6)"], // Preserve the original color scheme
      grid: {
        borderColor: "#4444449b", // Subtle grid lines to match dark theme
      },
      legend: {
        labels: {
          colors: "#fff", // Keep legend white
        },
      },
    },
  };

  return (
    <div className="border border-[#373535] rounded-lg shadow-md p-7 px-7">
      <h1 className="font-bold text-white text-lg mt-3">1. {data.title}</h1>
      <p className="text-white/35 text-[14px] mt-2">{data.headline}</p>

      {/* Chart container */}
      <div className="py-1 mt-12 w-full" style={{ width: "100%" }}>
        <Chart
          options={chartData.options}
          series={chartData.series}
          type="bar"
          height={300}
        />
      </div>
    </div>
  );
};

export default Data2ODFElectricityDemand;
