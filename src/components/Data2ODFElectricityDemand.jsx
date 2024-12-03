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
            colors: "#494949a1", // Maintain dark theme
          },
        },
        title: {
          text: "Year",
          style: {
            color: "#494949a1", // Dark theme consistency
            fontWeight: 100,
            fontSize: 10,
          },
        },
      },
      yaxis: {
        title: {
          text: "TWh (Terawatt-hour)",
          style: {
            color: "#494949a1", // Keep text white for dark theme
            fontWeight: 100,
            fontSize: 10,
          },
        },
        labels: {
          style: {
            colors: "#494949a1", // Dark theme consistency
          },
        },
      },
      title: {
        // text: data.title,
        align: "left",
        style: {
          color: "#494949a1", // Maintain white text for title
        },
      },
      tooltip: {
        theme: "light", // Ensure tooltip fits dark theme
      },
      colors: ["#1DBF8D"], // Preserve the original color scheme
      grid: {
        borderColor: "#3333333e", // Subtle grid lines to match dark theme
      },
      legend: {
        labels: {
          colors: "#494949a1", // Keep legend white
        },
      },
    },
  };

  return (
    <div className="border border-date/20 rounded-lg p-7 px-7">
      <h1 className="font-bold text-back1/90 text-lg mt-3">
        1. ⁠Projected Electricity Demand Growth
      </h1>
      <p className="text-lightgray text-[14px] mt-2">{data.headline}</p>
      <p className="mt-1 font-normal text-date text-sm">
        source: IEA World Energy Outlook 2023 Net Zero Emissions Scenario
      </p>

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
