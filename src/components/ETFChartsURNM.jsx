import React from "react";
import ReactApexChart from "react-apexcharts";

const ETFChartsURNM = ({ data }) => {
  // Extracting the URNM return data
  if (!data || !data[0]?.three_year_returns?.URNM) {
    return <p className="text-white">No data available for URNM.</p>;
  }

  const urnmData = data[0].three_year_returns.URNM;

  // console.log(urnmData);

  // Format data for candlestick chart
  const chartData = urnmData.map((item) => {
    const open = item.return;
    const close = open + (Math.random() * 5 - 2.5); // Example calculation for close
    const high = Math.max(open, close) + Math.random() * 2; // Example high
    const low = Math.min(open, close) - Math.random() * 2; // Example low
    return {
      x: new Date(item.date),
      y: [open, high, low, close],
    };
  });

  const series = [
    {
      name: "URNM Returns",
      data: chartData,
    },
  ];

  const options = {
    chart: {
      type: "candlestick",
      height: 350,
      background: "#", // Dark theme background
      toolbar: {
        show: false,
      },
      zoom: {
        enabled: false,
      },
    },
    grid: {
      borderColor: "#ffffff10", // Grid lines color
      strokeDashArray: 0, // Optional: adds dashed grid lines for style
    },
    xaxis: {
      type: "datetime",
      labels: {
        style: {
          colors: "#ffffff", // White color for dark theme
          fontSize: 9,
        },
      },
    },
    yaxis: {
      tooltip: {
        enabled: true,
      },
      labels: {
        style: {
          colors: "#ffffff", // White color for dark theme
          fontSize: 9,
        },
      },
    },
    theme: {
      mode: "dark", // Dark theme
    },
    plotOptions: {
      candlestick: {
        colors: {
          upward: "#00C176", // Green for upward
          downward: "#FF4560", // Red for downward
        },
      },
    },
    tooltip: {
      theme: "dark", // Dark tooltip
    },
  };
  return (
    <div className="border border-[#373535] rounded-lg shadow-md p-5 px-7">
      <ReactApexChart
        options={options}
        series={series}
        type="candlestick"
        height={350}
      />
      <p className="mt-6 text-white text-center text-lg">URNM</p>
    </div>
  );
};

export default ETFChartsURNM;
