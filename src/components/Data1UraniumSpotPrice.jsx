// import ReactApexChart from "react-apexcharts";
// import { useEffect, useState } from "react";

// const Data1UraniumSpotPrice = ({ data }) => {
//   const [chartOptions, setChartOptions] = useState({});
//   const [chartSeries, setChartSeries] = useState([]);

//   useEffect(() => {
//     if (data && data.length > 0) {
//       const spotPriceData = data[0].spot_price;

//       // Extracting data for the year 2024
//       const months = Object.keys(spotPriceData);
//       const prices2024 = months.map((month) =>
//         spotPriceData[month]["2024"] !== "-"
//           ? parseFloat(spotPriceData[month]["2024"])
//           : null
//       );

//       // Chart options for a single line (2024 spot prices)
//       setChartOptions({
//         chart: {
//           type: "line",
//           background: "transparent",
//           toolbar: { show: false },
//         },
//         legend: {
//           show: false,
//         },
//         xaxis: {
//           categories: months,
//           labels: { style: { colors: "#9ca3af4a" } }, // For dark theme
//           axisBorder: {
//             show: true,
//             color: "#9ca3af4a", // Change this to the desired color for the X-axis line
//           },
//           axisTicks: {
//             show: true,
//             color: "#9ca3af4a", // Change this to the desired color for the tick marks
//           },
//         },
//         yaxis: {
//           labels: { style: { colors: "#9ca3af4a" } },
//         },
//         stroke: {
//           width: 2,
//           curve: "smooth",
//         },
//         tooltip: {
//           theme: "dark",
//         },
//         grid: {
//           borderColor: "#2727274b",
//         },
//         theme: {
//           mode: "dark",
//         },
//       });

//       // Only one series for the year 2024
//       setChartSeries([
//         {
//           name: "2024 Spot Price",
//           data: prices2024,
//         },
//       ]);
//     }
//   }, [data]);

//   return (
//     <div className="bg-zinc-800/4 borde border-[#373535] rounded-lg shadow-md">
//       <div className="-ml-[16px] pr-2">
//         <ReactApexChart
//           options={chartOptions}
//           series={chartSeries}
//           type="line"
//           height={240}
//         />
//       </div>

//       <h1 className="font-medium text-white text-lg lg:text-xl mt-2">
//         Uranium Spot Prices (2024)
//       </h1>
//       <p className="text-gray-400 text-sm mt-2">
//         A long-term time series of the uranium price for the year 2024.
//       </p>
//     </div>
//   );
// };

// export default Data1UraniumSpotPrice;

import ReactApexChart from "react-apexcharts";
import { useEffect, useState } from "react";

const Data1UraniumSpotPrice = ({ data }) => {
  const [chartOptions, setChartOptions] = useState({});
  const [chartSeries, setChartSeries] = useState([]);

  useEffect(() => {
    if (data && data.length > 0) {
      const spotPriceData = data[0].spot_price;

      // Extracting data for the year 2024
      const months = Object.keys(spotPriceData);
      const prices2024 = months.map((month) =>
        spotPriceData[month]["2024"] !== "-"
          ? parseFloat(spotPriceData[month]["2024"])
          : null
      );

      // Filter out null values and the corresponding months
      const validPrices = prices2024.filter((price) => price !== null);
      const validMonths = months.filter(
        (_, index) => prices2024[index] !== null
      );

      // Chart options for a single line (2024 spot prices)
      setChartOptions({
        chart: {
          type: "line",
          background: "transparent",
          toolbar: { show: false },
        },
        legend: {
          show: false,
        },
        xaxis: {
          categories: validMonths, // Use only valid months
          labels: { style: { colors: "#9ca3af4a" } }, // For dark theme
          axisBorder: {
            show: true,
            color: "#9ca3af4a", // Change this to the desired color for the X-axis line
          },
          axisTicks: {
            show: true,
            color: "#9ca3af4a", // Change this to the desired color for the tick marks
          },
        },
        yaxis: {
          labels: { style: { colors: "#9ca3af4a" } },
        },
        stroke: {
          width: 2,
          curve: "smooth",
        },
        tooltip: {
          theme: "dark",
        },
        grid: {
          borderColor: "#2727274b",
        },
        theme: {
          mode: "dark",
        },
      });

      // Only one series for the year 2024
      setChartSeries([
        {
          name: "2024 Spot Price",
          data: validPrices, // Use only valid prices
        },
      ]);
    }
  }, [data]);

  return (
    <div className="bg-zinc-800/4 borde border-[#373535] rounded-lg shadow-md">
      <div className="-ml-[16px] pr-2">
        <ReactApexChart
          options={chartOptions}
          series={chartSeries}
          type="line"
          height={240}
        />
      </div>

      <h1 className="font-medium text-white text-lg lg:text-xl mt-2">
        Uranium Spot Prices (2024)
      </h1>
      <p className="text-gray-400 text-sm mt-2">
        A long-term time series of the uranium price for the year 2024.
      </p>
    </div>
  );
};

export default Data1UraniumSpotPrice;
