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

// Register chart components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

const Data1SWUOver = ({ data }) => {
  // Prepare the data for the chart
  const years = [
    "1994", "1995", "1996", "1997", "1998", "1999", "2000", "2001", "2002", "2003", "2004", "2005", "2006", "2007", "2008",
    "2009", "2010", "2011", "2012", "2013", "2014", "2015", "2016", "2017", "2018", "2019", "2020", "2021", "2022", "2023"
  ];

  const u3o8Prices = [
    20, 20, 20, 20, 20, 20, 20, 20, 20, 20, 40, 60, 80, 140, 80,
    60, 60, 50, 40, 30, 30, 20, 25, 30, 35, 40, 45, 50, 85, 100
  ];

  const swuRatios = [
    40, 42, 43, 45, 48, 50, 55, 60, 65, 70, 75, 80, 90, 100, 80,
    60, 55, 50, 45, 40, 35, 30, 40, 50, 60, 65, 70, 75, 80, 85
  ];

  // Chart data setup
  const chartData = {
    labels: years, // X-axis labels (Years)
    datasets: [
      {
        label: "U3O8 Spot Price ($/lb)",
        data: u3o8Prices, // Y-axis data for U3O8 spot price
        borderColor: "#4ade80",
        backgroundColor: "rgba(74, 222, 128, 0.2)",
        yAxisID: "y",
        tension: 0.4, // For smooth line
      },
      {
        label: "U3O8/SWU Ratio (%)",
        data: swuRatios, // Y-axis data for U3O8/SWU ratio
        borderColor: "#60a5fa",
        backgroundColor: "rgba(96, 165, 250, 0.2)",
        yAxisID: "y1",
        tension: 0.4,
      },
    ],
  };

  // Chart options setup
  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false, // Allow the chart to fill its container
    scales: {
      y: {
        type: "linear",
        position: "left",
        title: {
          display: true,
          text: "U3O8 Spot Price ($/lb)",
        },
      },
      y1: {
        type: "linear",
        position: "right",
        title: {
          display: true,
          text: "U3O8/SWU Ratio (%)",
        },
        grid: {
          drawOnChartArea: false, // Remove grid lines from secondary axis
        },
      },
    },
    plugins: {
      legend: {
        position: "top",
      },
      title: {
        display: true,
        text: data.graphTitle,
      },
    },
  };

  return (
    <div>
      <div className="bg-black1 p-4 sm:p-6 sm:px-8 rounded-sm">
        <h1 className="font-bold text-white frank">{data.graphTitle}</h1>
        <p className="font-medium text-white/35 lato mt-2 text-[14px]">
          {data.dataSource}
        </p>

        {/* Chart */}
        <div className="py-7 mt-4 h-[340px]"> {/* Set a specific height for the chart */}
          <Line data={chartData} options={chartOptions} />
        </div>

        {/* Market Dynamics */}
        {/* <div className="mt-6">
          <h2 className="font-bold text-white">Market Dynamics</h2>
          <ul className="text-white/70">
            {data.marketDynamics.map((dynamic, index) => (
              <li key={index} className="mt-2">
                {dynamic}
              </li>
            ))}
          </ul>
        </div> */}

        {/* Recent Trends */}
        {/* <div className="mt-6">
          <h2 className="font-bold text-white">Recent Trends</h2>
          <ul className="text-white/70">
            {data.recentTrends.map((trend, index) => (
              <li key={index} className="mt-2">
                {trend}
              </li>
            ))}
          </ul>
        </div> */}
      </div>
    </div>
  );
};

export default Data1SWUOver;
