import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

// Registering components for Chart.js
ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const Data2ReactorNuclear = ({ data }) => {
  // Extract reactor names and Gross MWe values from the data
  const reactors = data.reactors.map((reactor) => reactor.Reactor);
  const grossMWe = data.reactors.map((reactor) =>
    parseInt(reactor["Gross MWe"], 10)
  );

  // Set up data and options for the bar chart
  const chartData = {
    labels: reactors,
    datasets: [
      {
        label: "Gross MWe",
        data: grossMWe,
        backgroundColor: "rgba(75, 192, 192, 0.6)",
        borderColor: "rgba(75, 192, 192, 1)",
        borderWidth: 1,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false, // Ensures the chart resizes dynamically
    plugins: {
      legend: {
        position: "top",
      },
      title: {
        display: true,
        text: data.Table_Title[0],
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        title: {
          display: true,
          text: "Gross MWe",
        },
      },
    },
  };

  return (
    <div className="mt-2 w-full">
      <h1 className="text-white/35 text-[14px]">{data.title}</h1>
      {/* Chart Container */}
      <div className="py-3 mt-10" style={{ height: "400px", width: "100%" }}>
        <Bar data={chartData} options={chartOptions} />
      </div>
    </div>
  );
};

export default Data2ReactorNuclear;
