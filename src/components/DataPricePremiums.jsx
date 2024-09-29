import React from "react";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

// Register the chart components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

const DataPricePremiums = ({ data }) => {
  // Extract the required data
  const years = Object.keys(data.data_points_summary); // ["2021", "2022", "2023", "2024"]
  const startPrices = years.map(
    (year) => data.data_points_summary[year].start_price
  );
  const endPrices = years.map(
    (year) => data.data_points_summary[year].end_price
  );
  const peakPrices = years.map(
    (year) => data.data_points_summary[year].peak_price || null
  );

  // Create a dataset for the chart
  const chartData = {
    labels: years, // X-axis labels (Years)
    datasets: [
      {
        label: "Start Price",
        data: startPrices, // Y-axis data for start prices
        fill: false,
        borderColor: "#4ade80", // Green color for start prices
        tension: 0.4, // Create a wave-like curve
      },
      {
        label: "End Price",
        data: endPrices, // Y-axis data for end prices
        fill: false,
        borderColor: "#f87171", // Red color for end prices
        tension: 0.4, // Create a wave-like curve
      },
      {
        label: "Peak Price",
        data: peakPrices, // Y-axis data for peak prices
        fill: false,
        borderColor: "#60a5fa", // Blue color for peak prices
        tension: 0.4, // Create a wave-like curve
        pointBackgroundColor: "#60a5fa",
        pointBorderColor: "#60a5fa",
        showLine: false, // Only show points for peaks
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    scales: {
      y: {
        title: {
          display: true,
          text: data.y_axis.label + " (" + data.y_axis.unit + ")",
        },
        min: data.y_axis.min_value,
        max: data.y_axis.max_value,
      },
      x: {
        title: {
          display: true,
          text: data.x_axis.label,
        },
      },
    },
    plugins: {
      legend: {
        position: "top",
      },
      title: {
        display: true,
        text: data.chart_title,
      },
    },
  };

  return (
    <div className="bg-zinc-800/30 p-8 mt-5 mb-8 rounded-md">
      <h2 className="flex items-center text-[1rem] md:text-[1.4rem] ml-[-7px] frank mb-6 lg:mb-12 font-medium text-white capitalize">
        <i className="ri-menu-4-fill text-lime1 text-bold text-xl mr-2"></i>
        Price and Premiums
      </h2>

      {/* charts */}
      <div className="grid grid-cols-1 sm:grid-cols-2">
        <div className="bg-black1 p-6 px-8 rounded-sm">
          <h1 className="font-bold text-white frank"> Uranium Spot Prices</h1>
          <p className="font-medium text-white/35 lato mt-2 text-[14px]">
            {" "}
            A long-term time series of the gold price in a range of currencies
            from 1978. <br />{" "}
            <span className="text-[13px]">
              {data.x_axis.date_range.start_date} -{" "}
              {data.x_axis.date_range.end_date}
            </span>
          </p>

          {/* Chart */}
          <div className="py-6 mt-3">
            <Line data={chartData} options={chartOptions} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default DataPricePremiums;
