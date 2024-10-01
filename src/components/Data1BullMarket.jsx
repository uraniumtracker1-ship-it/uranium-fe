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
  Filler,
} from "chart.js";

// Register chart components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler // For the fill under the chart
);

const Data1BullMarket = ({ data }) => {
  // Extracting data for the chart
  const years = Object.keys(data.uranium_prices);
  const prices = Object.values(data.uranium_prices).map((price) =>
    parseFloat(price.slice(1))
  );

  // Chart data setup
  const chartData = {
    labels: years, // X-axis labels (Years)
    datasets: [
      {
        label: "Uranium Prices (USD)",
        data: prices, // Y-axis data (Uranium prices)
        fill: true, // Fill area under the line
        backgroundColor: "rgba(75,192,192,0.2)", // Fill color under the line
        borderColor: "#4ade80", // Line color
        tension: 0.4, // Wave-like curve
      },
    ],
  };

  // Chart options setup
  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false, // Ensure the aspect ratio is maintained
    scales: {
      y: {
        title: {
          display: true,
          text: "Price in USD",
        },
      },
      x: {
        title: {
          display: true,
          text: "Year",
        },
      },
    },
    plugins: {
      legend: {
        position: "top",
      },
      title: {
        display: true,
        text: "Uranium Prices Over the Years",
      },
    },
  };

  return (
    <div>
      <div className="bg-black1  rounded-sm">
        {/* Chart */}
        <div className="py-6 mt-3 h-[300px] sm:h-[325px]">
          {" "}
          {/* Set a specific height for the chart */}
          <Line data={chartData} options={chartOptions} />
        </div>
        <h1 className="font-bold text-white text-xl">
          New Uranium Bull Market is Underway, Potentially with Room to Run
        </h1>
        <p className="font-medium text-white/35 lato mt-2 text-[14px]">
   
        </p>

        {/* Bull Markets Info */}
        {/* <div className="mt-6">
          <h2 className="font-bold text-white">Historical Bull Markets</h2>
          <ul className="text-white/70">
            {data.bull_markets.map((market, index) => (
              <li key={index} className="mt-2">
                <strong>Period:</strong> {market.period}, <strong>Increase:</strong>{" "}
                {market.increase}, <strong>Duration:</strong> {market.duration}
              </li>
            ))}
          </ul>
        </div> */}

        {/* Events Timeline */}
        {/* <div className="mt-6">
          <h2 className="font-bold text-white">Notable Events Timeline</h2>
          <ul className="text-white/70">
            {data.events_timeline.map((event, index) => (
              <li key={index} className="mt-2">
                {event}
              </li>
            ))}
          </ul>
        </div> */}
      </div>
    </div>
  );
};

export default Data1BullMarket;
