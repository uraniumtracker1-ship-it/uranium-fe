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
//     <div className="borde border-[#373535] rounded-lg p-4 max-w-full">
//       {/* Filter section */}
//       <div className="flex flex-col md:flex-row md:space-x-7 mb-4 pl-4 items-center">
//         {/* Dropdown for selecting year */}
//         <div className="mb-2 md:mb-0">
//           <label htmlFor="yearFilter" className="text-gray-300 text-sm">
//             Year:
//           </label>
//           <select
//             id="yearFilter"
//             value={selectedYear}
//             onChange={(e) => setSelectedYear(e.target.value)}
//             className="ml-2 p-1 rounded border border-[#373535] bg-black1 text-gray-300 text-[12.2px] w-full md:w-auto"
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
//         <div>
//           <label htmlFor="etfFilter" className="text-gray-300 text-sm">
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
//             className="ml-2 p-1 rounded border border-[#373535] bg-black1 text-gray-300 text-[12.2px] w-full md:w-auto"
//             // multiple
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

  // Get unique years from the data
  const uniqueYears = [
    ...new Set(
      Object.values(data[0].three_year_returns)
        .flat()
        .map((item) => new Date(item.date).getFullYear())
    ),
  ];
  uniqueYears.sort(); // Sort the years

  // State for selected year and selected ETFs
  const [selectedYear, setSelectedYear] = useState("All");
  const [selectedETFs, setSelectedETFs] = useState([
    "URA",
    "URNJ",
    "URNM",
    "HURA.TO",
  ]); // Default to all ETFs

  // Filter chart series based on selected year and selected ETFs
  const filteredSeries = Object.keys(data[0].three_year_returns).reduce(
    (acc, key) => {
      if (selectedETFs.includes(key) || selectedETFs.includes("All")) {
        const filteredData = data[0].three_year_returns[key]
          .filter((item) => {
            const itemYear = new Date(item.date).getFullYear();
            return (
              selectedYear === "All" || itemYear.toString() === selectedYear
            );
          })
          .map((item) => ({
            x: new Date(item.date).getTime(),
            y: item.return,
          }));

        if (filteredData.length > 0) {
          acc.push({ name: `${key} - 3Y`, data: filteredData });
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
    <div className="borde border-[#373535] rounded-lg p-4 max-w-full">
      {/* Filter section */}
      <div className="flex flex-row space-x-4 mb-4 pl-4 items-center flex-nowrap">
        {/* Dropdown for selecting year */}
        <div className="flex items-center space-x-2">
          <label htmlFor="yearFilter" className="text-gray-300 text-sm">
            Year:
          </label>
          <select
            id="yearFilter"
            value={selectedYear}
            onChange={(e) => setSelectedYear(e.target.value)}
            className="p-1 rounded border border-[#373535] bg-black1 text-gray-300 text-[12px] w-[100px]"
          >
            <option value="All">All</option>
            {uniqueYears.map((year) => (
              <option key={year} value={year}>
                {year}
              </option>
            ))}
          </select>
        </div>

        {/* Dropdown for selecting ETFs */}
        <div className="flex items-center space-x-2">
          <label htmlFor="etfFilter" className="text-gray-300 text-sm">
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
            className="p-1 rounded border border-[#373535] bg-black1 text-gray-300 text-[12px] w-[100px]"
          >
            <option value="All">All</option>
            <option value="URA">URA</option>
            <option value="URNJ">URNJ</option>
            <option value="HURA.TO">HURA.TO</option>
            <option value="URNM">URNM</option>
          </select>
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
