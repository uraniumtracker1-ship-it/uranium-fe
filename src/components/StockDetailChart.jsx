import React, { useState, useMemo } from "react";
import ApexCharts from "react-apexcharts";

const StockDetailChart = ({ data }) => {
  const [selectedPeriod, setSelectedPeriod] = useState("All");
  const dailyData = data?.stock_chart?.stock_data?.daily_trading_data || [];

  const timeFilters = [
    { label: "1D", days: 1 },
    { label: "5D", days: 5 },
    { label: "1M", days: 30 },
    { label: "6M", days: 180 },
    { label: "1Y", days: 365 },
    { label: "All", days: null },
  ];

  const filterData = (data, days) => {
    if (!data.length) return { dates: [], prices: [] };

    // If days is null (All filter), return all data
    if (days === null) {
      return {
        dates: data.map((entry) => entry.date),
        prices: data.map((entry) => entry.close),
      };
    }

    // Sort data by date in ascending order
    const sortedData = [...data].sort(
      (a, b) => new Date(a.date) - new Date(b.date)
    );

    // Get the latest date from the data
    const latestDate = new Date(sortedData[sortedData.length - 1].date);

    // Calculate the cutoff date based on the selected period
    const cutoffDate = new Date(latestDate);
    cutoffDate.setDate(cutoffDate.getDate() - days);

    // Filter the data
    const filteredData = sortedData.filter((entry) => {
      const entryDate = new Date(entry.date);
      return entryDate >= cutoffDate;
    });

    return {
      dates: filteredData.map((entry) => entry.date),
      prices: filteredData.map((entry) => entry.close),
    };
  };

  const { dates, prices } = useMemo(() => {
    const selectedFilter = timeFilters.find(
      (filter) => filter.label === selectedPeriod
    );
    return filterData(dailyData, selectedFilter.days);
  }, [dailyData, selectedPeriod]);

  if (!dailyData.length) {
    return <p>No data available for the chart.</p>;
  }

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
      type: "datetime",
      labels: {
        style: { colors: "#ffffffa0", fontSize: 10 },
        datetimeFormatter: {
          year: "yyyy",
          month: "MMM 'yy",
          day: "dd MMM",
        },
        formatter: function (value, timestamp, index) {
          // Show fewer labels for better readability
          const totalPoints = dates.length;
          const interval = Math.ceil(totalPoints / 8); // Show roughly 8 labels
          return index % interval === 0 ? value : "";
        },
      },
      axisBorder: { show: true, color: "#494949a1" },
      axisTicks: { show: true, color: "#494949a1" },
    },
    yaxis: {
      labels: {
        style: { colors: "#494949a1" },
        formatter: (value) => value.toFixed(2), // Format price with 2 decimal places
      },
    },
    tooltip: {
      shared: true,
      intersect: false,
      x: {
        show: true,
        formatter: (value) => {
          // Format the date in the tooltip
          const date = new Date(value);
          return date.toLocaleDateString("en-US", {
            year: "numeric",
            month: "short",
            day: "numeric",
          });
        },
      },
      y: {
        formatter: (value) => `$${value.toFixed(2)}`,
      },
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
        name: "Price ($)",
        data: prices,
      },
    ],
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex gap-2 justify-end">
        {timeFilters.map((filter) => (
          <button
            key={filter.label}
            onClick={() => setSelectedPeriod(filter.label)}
            className={`px-3 py-1 rounded-md text-sm font-medium transition-colors
              ${
                selectedPeriod === filter.label
                  ? "bg-green text-white"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
          >
            {filter.label}
          </button>
        ))}
      </div>
      <div style={{ height: "400px", width: "100%" }}>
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
