// const Data5SupplyAvailabilityOfUranium = () => {
//   return (
//     <div>
//       <h1 className="font-bold text-black1 text-start text-xl mt-3 bg-gradient-to-r from-lime2 via-lime2/80 to-transparent py-1 pl-4 pr-14 w-fit">
//         Availability Of Uranium
//       </h1>

//       {/* chart  */}
//     </div>
//   );
// };

// export default Data5SupplyAvailabilityOfUranium;
import React from "react";
import Chart from "react-apexcharts";
import availabilityOfUranium from "../availability_of_uranium"; // Import your JSON data

const Data5SupplyAvailabilityOfUranium = () => {
  // Extract country names and percentages from the JSON data
  const countries = Object.keys(availabilityOfUranium).filter(
    (country) => country !== "World total"
  );
  const percentages = countries.map(
    (country) => availabilityOfUranium[country]["percentage of world"]
  );

  // ApexChart configuration
  const chartOptions = {
    chart: {
      type: "pie",
      background: "transparent", // Ensure the chart background is transparent
      foreColor: "#fff", // Set the text color for dark mode
    },
    labels: countries,
    theme: {
      mode: "dark", // Dark mode enabled
    },
    legend: {
      position: "bottom", // Move legend below the pie chart
      labels: {
        colors: "#fff", // Legend text color for dark mode
      },
    },
    dataLabels: {
      style: {
        colors: ["#fff"], // Data label color for dark mode
      },
    },
    responsive: [
      {
        breakpoint: 1024, // Adjusts chart size for smaller screens
        options: {
          chart: {
            width: "100%", // Full width on smaller screens
          },
        },
      },
    ],
  };

  const chartSeries = percentages; // Data for the chart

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

        {/* Pie Chart Section */}
        <div className="w-full lg:w-1/2 flex justify-center">
          <div className="w-[95%] lg:w-[100%]">
            {/* Centering the chart */}
            <div className="mt-5 flex justify-center">
              <Chart
                options={chartOptions}
                series={chartSeries}
                type="pie"
                width="500" // Adjusted width
                height="500" // Adjusted height
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Data5SupplyAvailabilityOfUranium;
