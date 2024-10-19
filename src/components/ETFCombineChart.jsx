// import { useState } from "react";
// import Chart from "react-apexcharts";

// const ETFCombineChart = ({ data }) => {
//   if (!data || !data[0] || !data[0].three_year_returns) {
//     return <div className="text-center text-gray-300">Data not available.</div>;
//   }

//   // Get unique years from the data
//   const uniqueYears = [
//     ...new Set(
//       Object.values(data[0].three_year_returns)
//         .flat()
//         .map((item) => new Date(item.date).getFullYear())
//     ),
//   ];
//   uniqueYears.sort(); // Sort the years

//   // State for selected year and selected ETFs
//   const [selectedYear, setSelectedYear] = useState("All");
//   const [selectedETFs, setSelectedETFs] = useState([
//     "URA",
//     "URNJ",
//     "URNM",
//     "HURA.TO",
//   ]); // Default to all ETFs

//   // Filter chart series based on selected year and selected ETFs
//   const filteredSeries = Object.keys(data[0].three_year_returns).reduce(
//     (acc, key) => {
//       if (selectedETFs.includes(key) || selectedETFs.includes("All")) {
//         const filteredData = data[0].three_year_returns[key]
//           .filter((item) => {
//             const itemYear = new Date(item.date).getFullYear();
//             return (
//               selectedYear === "All" || itemYear.toString() === selectedYear
//             );
//           })
//           .map((item) => ({
//             x: new Date(item.date).getTime(),
//             y: item.return,
//           }));

//         if (filteredData.length > 0) {
//           acc.push({ name: `${key} - 3Y`, data: filteredData });
//         }
//       }
//       return acc;
//     },
//     []
//   );

//   const [chartOptions] = useState({
//     chart: {
//       type: "line",
//       background: "#",
//       toolbar: { show: false },
//       zoom: { enabled: false },
//     },
//     colors: ["#00E396", "#0090FF", "#FEB019", "#FF4560"],
//     theme: { mode: "dark" },
//     stroke: { curve: "smooth", width: 2 },
//     xaxis: {
//       type: "datetime",
//       labels: { style: { colors: "#9ca3af87" } },
//       axisBorder: { show: true, color: "#9ca3af46" },
//       axisTicks: { show: true, color: "#9ca3af46" },
//     },
//     yaxis: {
//       labels: {
//         style: { colors: "#9ca3af87" },
//         formatter: (value) => value.toFixed(2),
//       },
//     },
//     grid: { borderColor: "#35353569" },
//     tooltip: {
//       theme: "dark",
//       shared: false,
//       intersect: false,
//       formatter: (series) => {
//         let tooltipContent = `<div style="text-align: left;">`;
//         series.forEach((item) => {
//           tooltipContent += `${item.seriesName}: ${item.dataPoint.y.toFixed(
//             2
//           )}<br>`;
//         });
//         tooltipContent += `</div>`;
//         return tooltipContent;
//       },
//     },
//     legend: {
//       labels: { colors: "#9ca3af87" },
//       offsetY: 10,
//     },
//     dataLabels: { enabled: false },
//   });

//   return (
//     <div className="borde border-[#373535] rounded-lg p-2 md:p-4 max-w-full">
//       {/* Filter section */}
//       <div className="flex flex-row space-x-4 mb-4 pl-1 md:pl-4 items-center flex-nowrap">
//         {/* Dropdown for selecting year */}
//         <div className="flex items-center space-x-2">
//           <label htmlFor="yearFilter" className="text-gray-300 text-[12px] md:text-sm">
//             Year:
//           </label>
//           <select
//             id="yearFilter"
//             value={selectedYear}
//             onChange={(e) => setSelectedYear(e.target.value)}
//             className="p-1 rounded border border-[#373535] bg-black1 text-gray-300 text-[11px] mt-[1px] md:text-[12px] w-[70px] md:w-[100px]"
//           >
//             <option value="All">All</option>
//             {uniqueYears.map((year) => (
//               <option key={year} value={year}>
//                 {year}
//               </option>
//             ))}
//           </select>
//         </div>

//         {/* Dropdown for selecting ETFs */}
//         <div className="flex items-center space-x-2">
//           <label htmlFor="etfFilter" className="text-gray-300 text-[12px] md:text-sm">
//             ETFs:
//           </label>
//           <select
//             id="etfFilter"
//             value={selectedETFs}
//             onChange={(e) => {
//               const options = Array.from(e.target.selectedOptions).map(
//                 (option) => option.value
//               );
//               setSelectedETFs(options.includes("All") ? ["All"] : options);
//             }}
//             className="p-1 rounded border border-[#373535] bg-black1 text-gray-300 text-[11px] mt-[1px] md:text-[12px] w-[70px] md:w-[100px]"
//           >
//             <option value="All">All</option>
//             <option value="URA">URA</option>
//             <option value="URNJ">URNJ</option>
//             <option value="HURA.TO">HURA.TO</option>
//             <option value="URNM">URNM</option>
//           </select>
//         </div>
//       </div>

//       <Chart
//         options={chartOptions}
//         series={filteredSeries}
//         type="line"
//         height={380}
//         width="100%"
//       />
//     </div>
//   );
// };

// export default ETFCombineChart;

import { useState } from "react";
import Chart from "react-apexcharts";

const ETFCombineChart = ({ data }) => {
  if (!data || !data[0] || !data[0].three_year_returns) {
    return <div className="text-center text-gray-300">Data not available.</div>;
  }

  // State for selected time range (default is 3 months) and selected ETFs
  const [selectedRange, setSelectedRange] = useState(1); // Default to 1 months
  const [selectedETFs, setSelectedETFs] = useState([
    "URA",
    "URNJ",
    "URNM",
    "HURA.TO",
  ]); // Default to all ETFs

  // Helper function to calculate the start date based on selected range
  const calculateStartDate = (range) => {
    const currentDate = new Date();
    switch (range) {
      case "1D": // 1 day
        return new Date(currentDate.setDate(currentDate.getDate() - 1));
      case "10D": // 10 days
        return new Date(currentDate.setDate(currentDate.getDate() - 10));
      case 1: // 1 month
        return new Date(currentDate.setMonth(currentDate.getMonth() - 1));
      case 2: // 2 months
        return new Date(currentDate.setMonth(currentDate.getMonth() - 2));
      case 3: // 3 months
        return new Date(currentDate.setMonth(currentDate.getMonth() - 3));
      case 12: // 1 year
        return new Date(currentDate.setFullYear(currentDate.getFullYear() - 1));
      case 24: // 2 years
        return new Date(currentDate.setFullYear(currentDate.getFullYear() - 2));
      case 36: // 3 years
        return new Date(currentDate.setFullYear(currentDate.getFullYear() - 3));
      default:
        return new Date(currentDate.setMonth(currentDate.getMonth() - 3)); // Default to 3 months
    }
  };

  const startDate = calculateStartDate(selectedRange);

  // Filter chart series based on selected range and selected ETFs
  const filteredSeries = Object.keys(data[0].three_year_returns).reduce(
    (acc, key) => {
      if (selectedETFs.includes(key) || selectedETFs.includes("All")) {
        const filteredData = data[0].three_year_returns[key]
          .filter((item) => {
            const itemDate = new Date(item.date);
            return itemDate >= startDate;
          })
          .map((item) => ({
            x: new Date(item.date).getTime(),
            y: item.return,
          }));

        if (filteredData.length > 0) {
          acc.push({ name: `${key} - ${selectedRange}`, data: filteredData });
        }
      }
      return acc;
    },
    []
  );

  const [chartOptions] = useState({
    chart: {
      type: "line",
      background: "#",
      toolbar: { show: false },
      zoom: { enabled: false },
    },
    colors: ["#00E396", "#0090FF", "#FEB019", "#FF4560"],
    theme: { mode: "dark" },
    stroke: { curve: "smooth", width: 2 },
    xaxis: {
      type: "datetime",
      labels: { style: { colors: "#9ca3af87" } },
      axisBorder: { show: true, color: "#9ca3af46" },
      axisTicks: { show: true, color: "#9ca3af46" },
    },
    yaxis: {
      labels: {
        style: { colors: "#9ca3af87" },
        formatter: (value) => value.toFixed(2),
      },
    },
    grid: { borderColor: "#35353569" },
    tooltip: {
      theme: "dark",
      shared: false,
      intersect: false,
      formatter: (series) => {
        let tooltipContent = `<div style="text-align: left;">`;
        series.forEach((item) => {
          tooltipContent += `${item.seriesName}: ${item.dataPoint.y.toFixed(
            2
          )}<br>`;
        });
        tooltipContent += `</div>`;
        return tooltipContent;
      },
    },
    legend: {
      labels: { colors: "#9ca3af87" },
      offsetY: 10,
    },
    dataLabels: { enabled: false },
  });

  return (
    <div className="borde border-[#373535] rounded-lg p-2 md:p-4 max-w-full">
      {/* Filter section */}
      <div className="flex flex-row space-x-4 mb-4 pl-1 md:pl-4 items-center flex-nowrap">
        {/* Dropdown for selecting ETFs */}
        <div className="flex items-center space-x-2">
          <label
            htmlFor="etfFilter"
            className="text-gray-300 text-[12px] md:text-sm"
          >
            ETFs:
          </label>
          <select
            id="etfFilter"
            value={selectedETFs}
            onChange={(e) => {
              const options = Array.from(e.target.selectedOptions).map(
                (option) => option.value
              );
              setSelectedETFs(options.includes("All") ? ["All"] : options);
            }}
            className="p-1 rounded border border-[#373535] bg-black1 text-gray-300 text-[11px] mt-[1px] md:text-[12px] w-[70px]"
          >
            <option value="All">All</option>
            <option value="URA">URA</option>
            <option value="URNJ">URNJ</option>
            <option value="HURA.TO">HURA.TO</option>
            <option value="URNM">URNM</option>
          </select>
        </div>
        {/* Buttons for selecting time ranges */}
        <div className="flex space-x-2">
          {/* <button
            className={`p-1 rounded ${
              selectedRange === "1D" ? "bg-lime2 font-bold text-black1" : "bg-zinc-800"
            } text-[12px] px-[6px]`}
            onClick={() => setSelectedRange("1D")}
          >
            1D
          </button> */}
          {/* <button
            className={`p-1 rounded ${
              selectedRange === "10D" ? "bg-lime2 font-bold text-black1" : "bg-zinc-800"
            } text-[12px] px-[6px]`}
            onClick={() => setSelectedRange("10D")}
          >
            10D
          </button> */}
          <button
            className={`p-1 rounded ${
              selectedRange === 1 ? "bg-lime2 font-bold text-black1" : "bg-zinc-800"
            } text-[12px] px-[6px]`}
            onClick={() => setSelectedRange(1)}
          >
            1M
          </button>
          <button
            className={`p-1 rounded ${
              selectedRange === 2 ? "bg-lime2 font-bold text-black1" : "bg-zinc-800"
            } text-[12px] px-[6px]`}
            onClick={() => setSelectedRange(2)}
          >
            2M
          </button>
          <button
            className={`p-1 rounded ${
              selectedRange === 3 ? "bg-lime2 font-bold text-black1" : "bg-zinc-800"
            } text-[12px] px-[6px]`}
            onClick={() => setSelectedRange(3)}
          >
            3M
          </button>
          <button
            className={`p-1 rounded ${
              selectedRange === 12 ? "bg-lime2 font-bold text-black1" : "bg-zinc-800"
            } text-[12px] px-[6px]`}
            onClick={() => setSelectedRange(12)}
          >
            1Y
          </button>
          <button
            className={`p-1 rounded ${
              selectedRange === 24 ? "bg-lime2 font-bold text-black1" : "bg-zinc-800"
            } text-[12px] px-[6px]`}
            onClick={() => setSelectedRange(24)}
          >
            2Y
          </button>
          <button
            className={`p-1 rounded ${
              selectedRange === 36 ? "bg-lime2 font-bold text-black1" : "bg-zinc-800"
            } text-[12px] px-[6px]`}
            onClick={() => setSelectedRange(36)}
          >
            3Y
          </button>
        </div>
      </div>

      <Chart
        options={chartOptions}
        series={filteredSeries}
        type="line"
        height={380}
        width="100%"
      />
    </div>
  );
};

export default ETFCombineChart;
