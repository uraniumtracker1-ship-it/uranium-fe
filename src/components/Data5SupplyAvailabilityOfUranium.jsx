import React from "react";
import { Doughnut } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
import availabilityOfUranium from "../availability_of_uranium"; // Import your JSON data

ChartJS.register(ArcElement, Tooltip, Legend);

const Data5SupplyAvailabilityOfUranium = () => {
  // Extract country names and percentages from the JSON data
  const countries = Object.keys(availabilityOfUranium).filter(
    (country) => country !== "World total"
  );
  const percentages = countries.map(
    (country) => availabilityOfUranium[country]["percentage of world"]
  );

  // Define the chart data for the Doughnut chart with improved color palette
  const chartData = {
    labels: countries,
    datasets: [
      {
        data: percentages,
        backgroundColor: [
          "#1abc9c",  // Soft turquoise
          "#e74c3c",  // Bright red
          "#f39c12",  // Vibrant orange
          "#8e44ad",  // Deep purple
          "#3498db",  // Bright blue
          "#2ecc71",  // Neon green
          "#e67e22",  // Warm orange
          "#9b59b6",  // Light purple
        ],
        hoverBackgroundColor: [
          "#16a085",  // Hover turquoise
          "#c0392b",  // Hover red
          "#d35400",  // Hover orange
          "#7d3c98",  // Hover purple
          "#2980b9",  // Hover blue
          "#27ae60",  // Hover green
          "#d35400",  // Hover orange
          "#8e44ad",  // Hover light purple
        ],
        borderColor: "rgba(0, 0, 0, 0.2)",
        hoverBorderColor: "rgba(255, 255, 255, 0.8)",
        borderWidth: 1,
        hoverOffset: 8, // Adds a nice hover effect
      },
    ],
  };

  // Chart options for enhanced visuals
  const chartOptions = {
    plugins: {
      legend: {
        position: "bottom",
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
        displayColors: false,
      },
    },
    maintainAspectRatio: false,
    responsive: true,
    cutout: '50%', // Hollow center for Doughnut chart
  };

  return (
    <div className="w-full">
      {/* Heading */}
      <h1 className="font-bold text-black1 text-start text-xl mt-3 bg-gradient-to-r from-lime2 via-lime2/80 to-transparent py-1 pl-4 pr-14 w-fit mb-4">
        Availability Of Uranium
      </h1>

      {/* Flex container for chart and table */}
      <div className="flex flex-col lg:flex-row items-start lg:space-x-8 space-y-8 lg:space-y-0 w-full mt-7">
        {/* Table Section with Similar Styling */}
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
                  <td className="text-start border-b border-white/5 px-4 py-2 text-[13px] text-white/40 font-light">
                    {country}
                  </td>
                  <td className="text-start border-b border-white/5 px-4 py-2 text-[13px] text-white/40 font-light">
                    {percentages[index]}%
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Doughnut Chart Section */}
        <div className="w-full lg:w-1/2 flex justify-center">
          <div className="w-[95%] lg:w-[100%]">
            {/* Centering the chart */}
            <div className="mt-5 flex justify-center">
              <Doughnut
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
