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

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

const Data2ODFAiChart1 = ({ data }) => {
  // Prepare the data for the chart
  const years = [];
  const consumptionValues = [];
  const labels = [];
  const scenarios = [];

  data.dataCenterElectricityConsumption.data.forEach((item) => {
    if (item.year) {
      years.push(item.year);
      consumptionValues.push(item.consumption);
      labels.push(`${item.year} (${item.consumption} TWh)`);
    } else if (item.scenarios) {
      item.scenarios.forEach((scenario) => {
        years.push(item.year);
        consumptionValues.push(scenario.consumption);
        labels.push(`${scenario.name} (${scenario.consumption} TWh)`);
      });
    }
  });

  const chartData = {
    labels: labels,
    datasets: [
      {
        label: "Data Center Electricity Consumption (TWh)",
        data: consumptionValues,
        borderColor: "rgba(75, 192, 192, 1)",
        backgroundColor: "rgba(75, 192, 192, 0.2)",
        fill: true,
        tension: 0.3,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: "top",
      },
      title: {
        display: true,
        text: data.dataCenterElectricityConsumption.report,
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        title: {
          display: true,
          text: "Electricity Consumption (TWh)",
        },
      },
    },
  };

  return (
    <div>
      <p className="text-white/35 text-[14px] mt-2">
        {/* {data.dataCenterElectricityConsumption.report} */}
      </p>
      {/* chart  */}
      <div className="py-3 mt-10 w-full" style={{ width: "100%" }}>
        <Line data={chartData} options={options} />
      </div>
    </div>
  );
};

export default Data2ODFAiChart1;
