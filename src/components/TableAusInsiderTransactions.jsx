// import React, { useState } from "react";
// import { flags } from "../flagsData";

// const AusInsiderTransactions = ({ homeData, rows }) => {
//   const [currentPage, setCurrentPage] = useState(1);

//   // Number of rows per page
//   const rowsPerPage = rows || 10;

//   // Function to get the flag SVG based on country name
//   const getCountryFlag = () => {
//     const country = flags.countries.find(
//       (flag) => flag.name.toLowerCase() === "australia"
//     );
//     return country ? country.svg : "Australia";
//   };

//   // Helper function to format large numbers
//   const formatLargeNumber = (value) => {
//     // Check if the value contains a dollar sign
//     const hasDollarSign = value.includes("$");

//     // Parse the numeric value from the input
//     const num = parseFloat(value.replace(/[^\d.-]/g, ""));
//     if (isNaN(num)) return value; // Return the original value if invalid

//     // Format with suffixes and two decimal points
//     let result;
//     const absNum = Math.abs(num);
//     if (absNum >= 1000000000) {
//       result = (num / 1000000000).toFixed(2) + "B";
//     } else if (absNum >= 1000000) {
//       result = (num / 1000000).toFixed(2) + "M";
//     } else if (absNum >= 1000) {
//       result = (num / 1000).toFixed(2) + "K";
//     } else {
//       result = num.toFixed(2); // Ensure two decimal points for small numbers
//     }

//     // Prepend the dollar sign if the original value had it
//     return hasDollarSign ? `$${result}` : result;
//   };

//   // Check if homeData is null, undefined, or empty
//   if (!homeData || !Array.isArray(homeData) || homeData.length === 0) {
//     return <p className="text-black1">No data available</p>;
//   }

//   return (
//     <div className="w-full mb-10 lg:mb-0" id="australia-insider-table-section">
//       <div id="australia-insider-compo" className="overflow-x-auto bg-white">
//         <table className="w-full australia-insider-stocks-table min-w-[600px] mb-8">
//           <thead className="bg-bg text-date/50 font-semibold border-b border-date/10">
//             <tr>
//               {[
//                 "Country",
//                 "Ticker",
//                 "Company Name",
//                 "Director",
//                 "Trade Type",
//                 "Amount",
//                 "Transaction Date",
//                 "Direction",
//               ].map((heading) => (
//                 <th
//                   key={heading}
//                   className="px-2 py-2 md:px-4 md:py-[16px] text-left text-[10px] md:text-[11px] font-semibold uppercase tracking-wider"
//                 >
//                   {heading}
//                 </th>
//               ))}
//             </tr>
//           </thead>
//           <tbody className="bg-bg text-black1/90">
//             {homeData.map((data) => (
//               <tr
//                 key={data.id}
//                 className="hover:bg-green/10 py-2 border-b border-date/10 text-[13px] text-start"
//               >
//                 <td
//                   className="px-4 py-[10px] scale-90"
//                   dangerouslySetInnerHTML={{
//                     __html: getCountryFlag(),
//                   }}
//                 />
//                 <td className="px-5 py-[10px] font-semibold">
//                   {data.ticker || "N/A"}
//                 </td>
//                 <td className="px-4 py-[10px]">{data.company_name || "N/A"}</td>
//                 <td className="px-5 py-[10px] text-[14px]">
//                   {data.director || "N/A"}
//                 </td>
//                 <td className="px-5 py-[10px] text-[14px]">
//                   {data.trade_type || "N/A"}
//                 </td>
//                 <td
//                   className={`px-5 py-[10px] ${
//                     data.direction === "Up"
//                       ? "text-green"
//                       : data.direction === "Down"
//                       ? "text-red-500"
//                       : ""
//                   }`}
//                 >
//                   {formatLargeNumber(data.value || "0.00")}
//                 </td>
//                 <td className="px-4 py-[10px]">{data.date || "N/A"}</td>
//                 <td className="px-4 py-[10px]">
//                   {data.direction === "Up" ? (
//                     <span className="text-green">▲</span>
//                   ) : data.direction === "Down" ? (
//                     <span className="text-red-500">▼</span>
//                   ) : (
//                     "N/A"
//                   )}
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// };

// export default AusInsiderTransactions;

// import React, { useState } from "react";
// import { flags } from "../flagsData";

// const AusInsiderTransactions = ({ homeData, rows }) => {
//   const [sortColumn, setSortColumn] = useState(null);
//   const [sortDirection, setSortDirection] = useState(null);

//   // Function to get the flag SVG based on country name
//   const getCountryFlag = () => {
//     const country = flags.countries.find(
//       (flag) => flag.name.toLowerCase() === "australia"
//     );
//     return country ? country.svg : "Australia";
//   };

//   // Helper function to format large numbers
//   const formatLargeNumber = (value) => {
//     // Check if the value contains a dollar sign
//     const hasDollarSign = value.includes("$");

//     // Parse the numeric value from the input
//     const num = parseFloat(value.replace(/[^\d.-]/g, ""));
//     if (isNaN(num)) return value; // Return the original value if invalid

//     // Format with suffixes and two decimal points
//     let result;
//     const absNum = Math.abs(num);
//     if (absNum >= 1000000000) {
//       result = (num / 1000000000).toFixed(2) + "B";
//     } else if (absNum >= 1000000) {
//       result = (num / 1000000).toFixed(2) + "M";
//     } else if (absNum >= 1000) {
//       result = (num / 1000).toFixed(2) + "K";
//     } else {
//       result = num.toFixed(2); // Ensure two decimal points for small numbers
//     }

//     // Prepend the dollar sign if the original value had it
//     return hasDollarSign ? `$${result}` : result;
//   };

//   // Sorting function
//   const handleSort = (column) => {
//     // If the same column is clicked, toggle the sort direction
//     if (sortColumn === column) {
//       setSortDirection(sortDirection === "asc" ? "desc" : "asc");
//     } else {
//       // If a new column is clicked, set it as the sort column and default to ascending
//       setSortColumn(column);
//       setSortDirection("asc");
//     }
//   };

//   // Apply sorting to the data
//   // Apply sorting to the entire dataset before pagination
//   const sortedData = useMemo(() => {
//     // Create a copy of the data to avoid mutating the original array
//     const dataToSort = [...homeData];

//     if (sortColumn) {
//       dataToSort.sort((a, b) => {
//         // Parse numeric values for comparison
//         const valueA = parseFloat(a.value.replace(/[^\d.-]/g, "")) || 0;
//         const valueB = parseFloat(b.value.replace(/[^\d.-]/g, "")) || 0;

//         if (sortColumn === "amount") {
//           return sortDirection === "asc" ? valueA - valueB : valueB - valueA;
//         }

//         return 0;
//       });
//     }

//     return dataToSort;
//   }, [homeData, sortColumn, sortDirection]);

//   // Check if homeData is null, undefined, or empty
//   if (!homeData || !Array.isArray(homeData) || homeData.length === 0) {
//     return <p className="text-black1">No data available</p>;
//   }

//   return (
//     <div className="w-full mb-10 lg:mb-0" id="australia-insider-table-section">
//       <div id="australia-insider-compo" className="overflow-x-auto bg-white">
//         <table className="w-full australia-insider-stocks-table min-w-[600px] mb-8">
//           <thead className="bg-bg text-date/50 font-semibold border-b border-date/10">
//             <tr>
//               {[
//                 "Country",
//                 "Ticker",
//                 "Company Name",
//                 "Director",
//                 "Trade Type",
//                 "Amount",
//                 "Transaction Date",
//                 "Direction",
//               ].map((heading, index) => (
//                 <th
//                   key={heading}
//                   className={`px-2 py-2 md:px-4 md:py-[16px] text-left text-[10px] md:text-[11px] font-semibold uppercase tracking-wider ${
//                     heading === "Amount"
//                       ? "cursor-pointer hover:bg-gray-100"
//                       : ""
//                   }`}
//                   onClick={() => heading === "Amount" && handleSort("amount")}
//                 >
//                   {heading}
//                   {heading === "Amount" && (
//                     <span className="ml-2">
//                       {sortColumn === "amount" &&
//                         (sortDirection === "asc" ? "▲" : "▼")}
//                     </span>
//                   )}
//                 </th>
//               ))}
//             </tr>
//           </thead>
//           <tbody className="bg-bg text-black1/90">
//             {sortedData.map((data) => (
//               <tr
//                 key={data.id}
//                 className="hover:bg-green/10 py-2 border-b border-date/10 text-[13px] text-start"
//               >
//                 <td
//                   className="px-4 py-[10px] scale-90"
//                   dangerouslySetInnerHTML={{
//                     __html: getCountryFlag(),
//                   }}
//                 />
//                 <td className="px-5 py-[10px] font-semibold">
//                   {data.ticker || "N/A"}
//                 </td>
//                 <td className="px-4 py-[10px]">{data.company_name || "N/A"}</td>
//                 <td className="px-5 py-[10px] text-[14px]">
//                   {data.director || "N/A"}
//                 </td>
//                 <td className="px-5 py-[10px] text-[14px]">
//                   {data.trade_type || "N/A"}
//                 </td>
//                 <td
//                   className={`px-5 py-[10px] ${
//                     data.direction === "Up"
//                       ? "text-green"
//                       : data.direction === "Down"
//                       ? "text-red-500"
//                       : ""
//                   }`}
//                 >
//                   {formatLargeNumber(data.value || "0.00")}
//                 </td>
//                 <td className="px-4 py-[10px]">{data.date || "N/A"}</td>
//                 <td className="px-4 py-[10px]">
//                   {data.direction === "Up" ? (
//                     <span className="text-green">▲</span>
//                   ) : data.direction === "Down" ? (
//                     <span className="text-red-500">▼</span>
//                   ) : (
//                     "N/A"
//                   )}
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// };

// export default AusInsiderTransactions;

import React from "react";
import { flags } from "../flagsData";

const AusInsiderTransactions = ({
  homeData,
  rows,
  sortColumn,
  sortDirection,
  onSort,
}) => {
  // Function to get the flag SVG based on country name
  const getCountryFlag = () => {
    const country = flags.countries.find(
      (flag) => flag.name.toLowerCase() === "australia"
    );
    return country ? country.svg : "Australia";
  };

  // Helper function to format large numbers
  const formatLargeNumber = (value) => {
    const hasDollarSign = value.includes("$");
    const num = parseFloat(value.replace(/[^\d.-]/g, ""));
    if (isNaN(num)) return value;

    let result;
    const absNum = Math.abs(num);
    if (absNum >= 1000000000) {
      result = (num / 1000000000).toFixed(2) + "B";
    } else if (absNum >= 1000000) {
      result = (num / 1000000).toFixed(2) + "M";
    } else if (absNum >= 1000) {
      result = (num / 1000).toFixed(2) + "K";
    } else {
      result = num.toFixed(2);
    }

    return hasDollarSign ? `$${result}` : result;
  };

  // Check if homeData is null, undefined, or empty
  if (!homeData || !Array.isArray(homeData) || homeData.length === 0) {
    return <p className="text-black1">No data available</p>;
  }

  return (
    <div className="w-full mb-10 lg:mb-0" id="australia-insider-table-section">
      <div id="australia-insider-compo" className="overflow-x-auto bg-white">
        <table className="w-full australia-insider-stocks-table min-w-[600px] mb-8">
          <thead className="bg-bg text-date/50 font-semibold border-b border-date/10">
            <tr>
              {[
                "Country",
                "Ticker",
                "Company Name",
                "Director",
                "Trade Type",
                "Amount",
                "Transaction Date",
                "Direction",
              ].map((heading) => (
                <th
                  key={heading}
                  className={`px-2 py-2 md:px-4 md:py-[16px] text-left text-[10px] md:text-[11px] font-semibold uppercase tracking-wider ${
                    heading === "Amount"
                      ? "cursor-pointer hover:bg-gray-100"
                      : ""
                  }`}
                  onClick={() => heading === "Amount" && onSort("amount")}
                >
                  {heading}
                  {heading === "Amount" && (
                    <span className="ml-2">
                      <span className="text-lightgray text-xs">
                        {sortColumn === "amount"
                          ? sortDirection === "asc"
                            ? "▲"
                            : "▼"
                          : "↕"}
                      </span>
                    </span>
                  )}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="bg-bg text-black1/90">
            {homeData.map((data) => (
              <tr
                key={data.id}
                className="hover:bg-green/10 py-2 border-b border-date/10 text-[13px] text-start"
              >
                <td
                  className="px-4 py-[10px] scale-90"
                  dangerouslySetInnerHTML={{
                    __html: getCountryFlag(),
                  }}
                />
                <td className="px-5 py-[10px] font-semibold">
                  {data.ticker || "N/A"}
                </td>
                <td className="px-4 py-[10px]">{data.company_name || "N/A"}</td>
                <td className="px-5 py-[10px] text-[14px]">
                  {data.director || "N/A"}
                </td>
                <td className="px-5 py-[10px] text-[14px]">
                  {data.trade_type || "N/A"}
                </td>
                <td
                  className={`px-5 py-[10px] ${
                    data.direction === "Up"
                      ? "text-green"
                      : data.direction === "Down"
                      ? "text-red-500"
                      : ""
                  }`}
                >
                  {formatLargeNumber(data.value || "0.00")}
                </td>
                <td className="px-4 py-[10px]">{data.date || "N/A"}</td>
                <td className="px-4 py-[10px]">
                  {data.direction === "Up" ? (
                    <span className="text-green">▲</span>
                  ) : data.direction === "Down" ? (
                    <span className="text-red-500">▼</span>
                  ) : (
                    "N/A"
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AusInsiderTransactions;
