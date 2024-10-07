import React from "react";
import Chart from "react-apexcharts";

const Data2ReactorNuclear = ({ data }) => {
  // Extract reactor names and Gross MWe values from the data
  const reactors = data.reactors.map((reactor) => reactor.Reactor);
  const grossMWe = data.reactors.map((reactor) =>
    parseInt(reactor["Gross MWe"], 10)
  );

  // Set up chart data and options
  const chartData = {
    series: [
      {
        name: "Gross MWe",
        data: grossMWe,
      },
    ],
    options: {
      chart: {
        type: "area",
        height: "100%",
        background: "transparent",
        toolbar: {
          show: false, // Remove toolbar for minimalism
        },
        zoom: {
          enabled: false,
        },
      },
      grid: {
        borderColor: "#2727274b", // Soft grid lines for subtlety
        strokeDashArray: 4, // Dashed grid lines for a modern touch
      },
      stroke: {
        curve: "straight", // Create the wave effect
        width: 2,
      },
      dataLabels: {
        enabled: false, // No data labels for a cleaner design
      },
      fill: {
        type: "gradient",
        gradient: {
          shadeIntensity: 0.6,
          opacityFrom: 0.7,
          opacityTo: 0.2,
          stops: [0, 90, 100],
          colorStops: [
            {
              offset: 0,
              color: "#1dbf8c0", // Gradient start
              opacity: 0.6,
            },
            {
              offset: 100,
              color: "rgba(75, 192, 192, 0.301)", // Gradient end
              opacity: 0.1,
            },
          ],
        },
      },
      xaxis: {
        categories: reactors,
        labels: {
          style: {
            colors: "#9ca3afa2", // Light text for dark theme
            fontSize: "7px",
            fontFamily: "Roboto, sans-serif",
            fontWeight: 100,
          },
        },
        axisBorder: {
          show: false, // Hide axis border for minimalism
          color: '#9ca3af7a'

        },
        axisTicks: {
          show: false, // Hide ticks
          color: '#9ca3af7a'
        },
      },
      yaxis: {
        labels: {
          style: {
            colors: "#9ca3afa2", // Light text for dark theme
            fontSize: "10px",
            fontFamily: "Roboto, sans-serif",
          },
        },
        title: {
          // text: "Gross MWe",
          style: {
            color: "#9ca3afa2",
            fontSize: "10px",
            fontFamily: "Roboto, sans-serif",
            fontWeight: "200",
          },
        },
        min: 0,
      },
      tooltip: {
        theme: "dark", // Dark-themed tooltip for consistency
        y: {
          formatter: (value) => `${value} MWe`,
        },
      },
      title: {
        // text: data.Table_Title[0],
        align: "left",
        style: {
          fontSize: "12px",
          color: "#9ca3afa2", // Light title color for dark background
          fontFamily: "Roboto, sans-serif",
          fontWeight: "500",
        },
      },
      legend: {
        show: false, // Remove legend for simplicity
      },
      colors: ["#1DBF8D"], // Same color style
    },
  };

  return (
    <div className="bg-zinc-800/4 shadow-md p-">
      <div className="">
        <Chart
          options={chartData.options}
          series={chartData.series}
          type="area"
          height={400}
        />
      </div>
      {/* <h1 className="text-white/35 text-[14px]">{data.title}</h1> */}
    </div>
  );
};

export default Data2ReactorNuclear;
