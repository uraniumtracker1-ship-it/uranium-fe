import React from "react";
import ApexCharts from "react-apexcharts";

const StockDetailChart = ({ data }) => {
  const dailyData = data?.stock_chart?.stock_data?.daily_trading_data || [];

  console.log("stock chart", data?.stock_chart?.stock_data); // Log to verify data structure

  if (!dailyData.length) {
    return <p>No data available for the chart.</p>;
  }

  const dates = dailyData.map((entry) => entry.date);
  const closingPrices = dailyData.map((entry) => entry.close);

  console.log("dates", dates); // Log to verify date data
  console.log("closingPrices", closingPrices); // Log to verify closing prices

  const chartOptions = {
    chart: {
      type: "line",
      height: 460,
      toolbar: { show: false },
      zoom: { enabled: false },
    },
    stroke: {
      curve: "smooth",
      width: 2,
    },
    fill: {
      opacity: 100,
    },
    xaxis: {
      categories: dates,
      title: {
        // text: "Date",
      },
      labels: {
        style: { colors: "#ffffffa0", fontSize: 1 },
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
      title: {
        // text: "Closing Price ($)",
      },
      labels: { style: { colors: "#494949a1" } },
    },
    tooltip: {
      shared: true,
      intersect: false,
    },
    legend: {
      position: "top",
      horizontalAlign: "center",
    },
    colors: ["#25A66A"],
  };

  const chartData = {
    series: [
      {
        name: "Closing Price ($)",
        data: closingPrices,
      },
    ],
  };

  return (
    <div>
      {/* <h2 className="flex frank items-center text-[1rem] md:text-[1.1rem] font-bold text-black1/90 capitalize border-b border-black1/20 pb-2 mb-5">
        Stock Chart
      </h2> */}
      <div className="" style={{ height: "400px", width: "100%" }}>
        <ApexCharts
          options={chartOptions}
          series={chartData.series}
          type="line"
          height={450}
        />
      </div>
    </div>
  );
};

export default StockDetailChart;
