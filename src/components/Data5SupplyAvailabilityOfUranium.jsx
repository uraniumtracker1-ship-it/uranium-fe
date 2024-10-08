import React from "react";
import { Radar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend,
} from "chart.js";
import availabilityOfUranium from "../availability_of_uranium"; // Import your JSON data

ChartJS.register(
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend
);

const Data5SupplyAvailabilityOfUranium = () => {
  // Extract country names and percentages from the JSON data
  const countries = Object.keys(availabilityOfUranium).filter(
    (country) => country !== "World total"
  );
  const percentages = countries.map(
    (country) => availabilityOfUranium[country]["percentage of world"]
  );

  // Define the chart data for the Radar chart
  const chartData = {
    labels: countries,
    datasets: [
      {
        label: "Uranium Availability (%)",
        data: percentages,
        backgroundColor: "rgba(46, 204, 113, 0.4)", // Green with transparency for dark mode
        borderColor: "#2ecc71", // Green border
        pointBackgroundColor: "#27ae60", // Dark green points
        pointBorderColor: "#fff", // White borders for points
        pointHoverBackgroundColor: "#1abc9c", // Lighter green on hover
        pointHoverBorderColor: "#fff", // White border on hover
        borderWidth: 2,
        tension: 0.2, // Adds slight curvature to lines
      },
    ],
  };

  // Chart options for enhanced visuals
  const chartOptions = {
    plugins: {
      legend: {
        position: "top",
        labels: {
          color: "#fff", // Text color for dark mode
          font: {
            size: 14,
            weight: "500",
          },
        },
      },
      tooltip: {
        backgroundColor: "#1f2937", // Dark tooltip background
        titleColor: "#fff", // Tooltip title color
        bodyColor: "#fff", // Tooltip body text color
        padding: 12,
      },
    },
    maintainAspectRatio: false,
    responsive: true,
    scales: {
      r: {
        angleLines: {
          color: "#fff", // White angle lines
        },
        grid: {
          color: "#444", // Dark grid lines
        },
        ticks: {
          color: "#fff", // White numbers on axes
          backdropColor: "transparent", // Transparent backdrop
        },
        pointLabels: {
          color: "#fff", // White labels for each country
        },
      },
    },
  };

  return (
    <div className="w-full pb-20 px-1 md:px-20">
      {/* Heading */}
      <h1 className="font-semibold frank text-white text-start text-[16px] md:text-[24px] mt- py-1 w-fit">
        Availability Of Uranium
      </h1>

      {/* Flex container for chart and table */}
      <div className="flex flex-col lg:flex-row items-start lg:space-x-8 space-y-8 lg:space-y-0 w-full mt-5">
        {/* Table Section */}
        <div className="overflow-x-auto bg-zinc-800/2 border border-[#373535] p-6 rounded-lg w-full lg:w-1/2">
          <h2 className="text-md font-semibold mb-4">Top Uranium Producers</h2>
          <table className="min-w-full border-collapse text-start border-b border-white/5">
            <thead>
              <tr>
                <th className="text-start border-b border-white/5 px-4 py-2 uppercase text-[13px]">
                  Country
                </th>
                <th className="text-start border-b border-white/5 px-4 py-2 uppercase text-[13px]">
                  % of World Supply
                </th>
              </tr>
            </thead>
            <tbody>
              {countries.map((country, index) => (
                <tr key={index} className="text-start border-b border-white/5">
                  <td className="text-start border-b border-white/5 px-4 py-2 text-[13px] text-white/60 font-light">
                    {country}
                  </td>
                  <td className="text-start border-b border-white/5 px-4 py-2 text-[13px] text-white/60 font-light">
                    {percentages[index]}%
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Radar Chart Section */}
        <div className="w-full lg:w-1/2 flex justify-center">
          <div className="w-[95%] lg:w-[100%]">
            {/* Centering the chart */}
            <div className="mt-5 flex justify-center">
              <Radar
                data={chartData}
                options={chartOptions}
                width={500} // Adjusted width
                height={500} // Adjusted height
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Data5SupplyAvailabilityOfUranium;
