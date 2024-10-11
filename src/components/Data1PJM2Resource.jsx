import { useState } from "react";
import Chart from "react-apexcharts";

const Data1PJM2Resource = () => {
  const [chartData] = useState({
    series: [
      {
        name: "PJM Capacity Market Auction Resource Clearing Price (RTO)",
        type: "column",
        data: [
          41, 112, 102, 174, 110, 16, 28, 126, 136, 59, 120, 165, 100, 77, 140,
          50, 34, 29, 270,
        ], // Updated PJM clearing price data
      },
      {
        name: "U3O8 (RHS)",
        type: "line",
        data: [
          230, 120, 105, 150, 120, 110, 90, 90, 90, 55, 57, 60, 55, 77, 100,
          115, 220, 220, 275,
        ], // Updated U3O8 price data
      },
    ],
    options: {
      chart: {
        background: "#", // Dark theme background
        foreColor: "#9ca3afa2", // White text for dark theme
        toolbar: {
          show: false,
        },
        zoom: {
          enabled: false,
        },
      },
      stroke: {
        width: [0, 2],
      },
      plotOptions: {
        bar: {
          borderRadius: 2,
          columnWidth: "76%",
        },
      },
      dataLabels: {
        enabled: false,
      },
      colors: ["#087d5a", "#5ad8b3"], // Bar and line colors
      xaxis: {
        categories: [
          "2007",
          "2008",
          "2009",
          "2010",
          "2011",
          "2012",
          "2013",
          "2014",
          "2015",
          "2016",
          "2017",
          "2018",
          "2019",
          "2020",
          "2021",
          "2022",
          "2023",
          "2024",
          "2025",
        ], // Updated years
        labels: {
          style: {
            colors: "#9ca3afa2",
            fontSize: 11,
          },
          rotate: -90, // Rotate labels to vertical
          trim: true,
          offsetX: 0,
          offsetY: 3,
        },
        axisBorder: {
          show: true,
          color: "#9ca3afa2", // Change this to the desired color for the X-axis line
        },
        axisTicks: {
          show: true,
          color: "#9ca3afa2", // Change this to the desired color for the tick marks
        },
      },
      yaxis: [
        {
          title: {
            // text: "PJM Clearing Price ($/MWh)",
            style: {
              color: "#9ca3afa2",
              fontSize: 10,
              // fontWeight: 500
            },
          },
          labels: {
            style: {
              colors: "#9ca3afa2", // White Y-axis labels
              fontSize: 10,
            },
          },
        },
        {
          opposite: true,
          title: {
            // text: "$/lb U3O8",
            style: {
              color: "#9ca3afa2",
              fontSize: 10,
            },
          },
          labels: {
            style: {
              colors: "#9ca3afa2", // White labels for right Y-axis
            },
          },
        },
      ],
      legend: {
        show: false,
        labels: {
          colors: "#9ca3afa2", // White legend text
        },
      },
      grid: {
        borderColor: "#2727274b", // Darker grid lines
      },
      tooltip: {
        theme: "dark", // Dark theme tooltip
      },
      title: {
        // text: "PJM resource clearing price versus U3O8",
        style: {
          color: "#9ca3afa2",
        },
      },
    },
  });

  return (
    <div className="bg-zinc-800/4 borde border-[#373535] rounded-lg shadow-md p- px-">
      {/* Chart */}
      <div className="-ml-[16px] pr-2">
        <Chart
          options={chartData.options}
          series={chartData.series}
          type="line"
          height={240}
        />
      </div>
      <h1 className="font-medium text-white text-lg lg:text-xl mt-2">
        PJM resource clearing price versus U3O8*
      </h1>
    </div>
  );
};

export default Data1PJM2Resource;
