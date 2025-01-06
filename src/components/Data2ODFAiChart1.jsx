import React from "react";
import Chart from "react-apexcharts";

const Data2ODFAiChart1 = ({ data, fontSize, legend = false, height = 340 }) => {
  // Data from the uploaded image chart
  const consumptionValues = [74, 126, 320, 335, 390]; // 2020, 2022, 2030 Original, 2030 Min AI, 2030 Max AI
  const labels = [
    "2020 (2.0%)",
    "2022 (2.5%)",
    "2030 Original (6.0%)",
    "2030 w/ Gen AI Min (6.5%)",
    "2030 w/ Gen AI Max (7.5%)",
  ];

  // Chart configuration
  const chartData = {
    series: [
      {
        name: "Data Center Electricity Consumption In The U.S. Is Growing (TWh)",
        data: consumptionValues,
      },
    ],
    options: {
      chart: {
        type: "bar", // Use bar chart as in the image
        background: "#", // Dark theme background
        toolbar: {
          show: false, // Hide toolbar
        },
        zoom: {
          enabled: false,
        },
      },
      plotOptions: {
        bar: {
          horizontal: false,
          columnWidth: "50%", // Adjust column width as needed
          endingShape: "rounded", // Rounded bars for a polished look
        },
      },
      colors: ["#1DBF8D", "#7ed957", "#7ed957", "#7ed957", "#7ed957"], // Colors for bars
      dataLabels: {
        enabled: false, // Disable data labels for a clean look
      },
      stroke: {
        show: true,
        width: 2,
        colors: ["transparent"], // No border on bars
      },
      xaxis: {
        categories: labels,
        title: {
          // text: "Years / Scenarios",
          style: {
            color: "#494949a1", // X-axis title color
            fontSize: fontSize,
            fontWeight: 200,
          },
        },
        labels: {
          style: {
            colors: "#494949a1", // X-axis labels color
            fontSize: fontSize,
          },
          rotateAlways: true,
          rotate: -20,
        },
      },
      yaxis: {
        title: {
          text: "Electricity Consumption (TWh)",
          style: {
            color: "#494949a1", // Y-axis title color
            fontSize: fontSize,
            fontWeight: 200,
          },
        },
        labels: {
          style: {
            colors: "#494949a1", // Y-axis labels color
            fontSize: fontSize,
          },
        },
        min: 0, // Start y-axis at 0
      },
      tooltip: {
        theme: "light", // Tooltip theme
        y: {
          formatter: (value) => `${value} TWh`, // Tooltip format
        },
      },
      grid: {
        borderColor: "#3333333e", // Grid line color
      },
      legend: {
        show: legend, // Disable legend for clarity
      },
    },
  };

  return (
    <div className="bg-transparent rounded-md w-full">
      <p className="text-lightgray text-[14px] mt-2">
        Data Center Electricity Consumption Chart
      </p>
      {/* Chart */}
      <div className="py- w-full">
        <Chart
          options={chartData.options}
          series={chartData.series}
          type="bar" // Bar chart type
          height={height} // Adjust height as needed
        />
      </div>
    </div>
  );
};

export default Data2ODFAiChart1;
