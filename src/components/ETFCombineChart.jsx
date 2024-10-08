import React, { useState } from "react";
import Chart from "react-apexcharts";

const ETFCombineChart = ({ data }) => {
  if (!data || !data[0] || !data[0].three_year_returns || !data[0].intraday_returns) {
    return <div className="text-center text-gray-300">Data not available.</div>;
  }

  const [chartOptions] = useState({
    chart: {
      type: "line",
      background: "#",
      toolbar: { show: false },
      zoom: { enabled: false },
    },
    colors: ["#00E396", "#0090FF", "#FEB019", "#FF4560"],
    theme: { mode: "dark" },
    stroke: { curve: "smooth", width: 2 },
    xaxis: {
      type: "datetime",
      labels: { style: { colors: "#9ca3af87" } },
      axisBorder: { show: true, color: "#9ca3af46" },
      axisTicks: { show: true, color: "#9ca3af46" },
    },
    yaxis: {
      labels: { style: { colors: "#9ca3af87" }, formatter: (value) => value.toFixed(2) },
    },
    grid: { borderColor: "#35353569" },
    tooltip: {
      theme: "dark",
      shared: true,
      intersect: false,
      formatter: (series) => {
        let tooltipContent = `<div style="text-align: left;">`;
        series.forEach((item) => {
          tooltipContent += `${item.seriesName}: ${item.dataPoint.y.toFixed(2)}<br>`;
        });
        tooltipContent += `</div>`;
        return tooltipContent;
      },
    },
    legend: { labels: { colors: "#9ca3af87" } },
    dataLabels: { enabled: false },
  });

  const chartSeries = [
    // Combine intraday data with 3-year returns to ensure consistent structure
    ...Object.keys(data[0].three_year_returns).map(key => ({
      name: key + " - 3Y",
      data: data[0].three_year_returns[key].map(item => ({
        x: new Date(item.date).getTime(),
        y: item.return,
      })),
    })),
    ...Object.keys(data[0].intraday_returns).map(key => ({
      name: key + " - Intraday",
      data: [
        {
          x: new Date(data[0].intraday_returns[key].date).getTime(),
          y: data[0].intraday_returns[key].return,
        },
      ],
    })),
  ];

  return (
    <div className="borde border-[#373535] rounded-lg shadow-md p-">
      <Chart options={chartOptions} series={chartSeries} type="line" height={370} />
    </div>
  );
};

export default ETFCombineChart;
