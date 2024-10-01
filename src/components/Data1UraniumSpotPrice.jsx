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

const Data1UraniumSpotPrice = ({ data }) => {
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
    maintainAspectRatio: false, // Ensure the aspect ratio is maintained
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
    <div>
      <div className="bg-black1  rounded-sm">
        {/* Chart */}
        <div className="py-6 mt-3 h-[300px]">
          {" "}
          {/* Set a height for the chart */}
          <Line data={chartData} options={chartOptions} />
        </div>

        <h1 className="font-bold text-white text-xl">Uranium Spot Prices</h1>
        <p className="font-medium text-white/35 lato mt-2 text-[14px]">
          A long-term time series of the gold price in a range of currencies
          from 1978. <br />
          <span className="text-[13px]">
            {data.x_axis.date_range.start_date} -{" "}
            {data.x_axis.date_range.end_date}
          </span>
        </p>
      </div>
    </div>
  );
};

export default Data1UraniumSpotPrice;
