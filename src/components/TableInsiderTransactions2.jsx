// import React, { useState } from "react";
// import { flags } from "../flagsData";
// import Pagination from "./InvestmentsStockListPagination"; // Adjust the path if needed

// const TableInsiderTransactions2 = ({ homeData, rows }) => {
//   const [currentPage, setCurrentPage] = useState(1);

//   // Number of rows per page
//   const rowsPerPage = rows || 10;

//   // Total pages
//   const totalPages = Math.ceil(homeData.length / rowsPerPage);

//   // Helper function to determine the color based on the value
//   const getColorClass = (value) => {
//     const num = parseFloat(value);
//     return isNaN(num) ? "" : num < 0 ? "text-red-500" : "text-lime1";
//   };

//   // Helper function to format large numbers with suffixes
//   const formatLargeNumber = (value) => {
//     const num = parseFloat(value.replace(/[^\d.-]/g, ""));
//     if (isNaN(num)) return value;

//     const absNum = Math.abs(num);
//     if (absNum >= 1000000000) {
//       return (num / 1000000000).toFixed(1) + "B";
//     } else if (absNum >= 1000000) {
//       return (num / 1000000).toFixed(1) + "M";
//     } else if (absNum >= 1000) {
//       return (num / 1000).toFixed(1) + "K";
//     } else {
//       return num.toFixed(1);
//     }
//   };

//   // Function to get the flag SVG based on country name
//   const getCountryFlag = (countryName) => {
//     // If countryName is null or empty, set it to "US"
//     const name = countryName || "US";
//     const country = flags.countries.find(
//       (flag) => flag.name.toLowerCase() === name.toLowerCase()
//     );
//     return country ? country.svg : name;
//   };

//   // Check if homeData is null, undefined, or empty
//   if (!homeData || !Array.isArray(homeData) || homeData.length === 0) {
//     return <p>No data available</p>;
//   }

//   // Calculate current page data
//   const startIndex = (currentPage - 1) * rowsPerPage;
//   const endIndex = startIndex + rowsPerPage;
//   const dataToShow = homeData.slice(startIndex, endIndex);

//   return (
//     <div className="w-full mb-10 lg:mb-0" id="uranium-table-section">
//       <div id="uranium-compo" className="overflow-x-auto bg-black1">
//         <table className="w-full uranium-stocks-table min-w-[600px] mb-8">
//           <thead className="bg-bg text-white/30 border-b border-white/10">
//             <tr>
//               {[
//                 "Country",
//                 "Symbol",
//                 "Insider Name",
//                 "Title",
//                 "Trade Type",
//                 "Price",
//                 "Quantity",
//                 "Owned",
//                 "Transaction Date",
//               ].map((heading) => (
//                 <th
//                   key={heading}
//                   className="px-2 py-2 md:px-4 md:py-[16px] text-left text-[10px] md:text-[11px] font-medium uppercase tracking-wider"
//                 >
//                   {heading}
//                 </th>
//               ))}
//             </tr>
//           </thead>
//           <tbody className="bg-bg text-gray-300">
//             {dataToShow.map((data) => (
//               <tr
//                 key={data.id}
//                 className="hover:bg-zinc-800/30 py-2 border-b border-white/10 text-[13px] text-start"
//               >
//                 <td
//                   className="px-4 py-[16px]"
//                   dangerouslySetInnerHTML={{
//                     __html: getCountryFlag(data.country),
//                   }}
//                 />
//                 <td className="px-5 py-[16px] font-semibold">
//                   {data.ticker || "N/A"}
//                 </td>
//                 <td className="px-4 py-[16px]">{data.insider_name || "N/A"}</td>
//                 <td className="px-5 py-[16px] text-[14px]">
//                   {data.title || "N/A"}
//                 </td>
//                 <td className="px-5 py-[16px] text-[14px]">
//                   {data.trade_type || "N/A"}
//                 </td>
//                 <td className="px-4 py-[16px]">
//                   {formatLargeNumber(data.price || "0")}
//                 </td>

//                 <td className={`px-4 py-[16px] ${getColorClass(data.qty)}`}>
//                   {formatLargeNumber(data.qty || "0")}
//                 </td>
//                 <td className={`px-4 py-[16px]`}>
//                   {formatLargeNumber(data.owned || "0")}
//                 </td>
//                 <td className="px-4 py-[16px]">
//                   {data.transaction_date || "N/A"}
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>

//         {/* Pagination
//         <Pagination
//           currentPage={currentPage}
//           totalPages={totalPages}
//           onPageChange={setCurrentPage}
//         /> */}
//       </div>
//     </div>
//   );
// };

// export default TableInsiderTransactions2;

import React, { useState } from "react";
import { flags } from "../flagsData";
import Pagination from "./InvestmentsStockListPagination"; // Adjust the path if needed

const TableInsiderTransactions2 = ({ homeData, rows }) => {
  const [currentPage, setCurrentPage] = useState(1);

  // Number of rows per page
  const rowsPerPage = rows || 10;

  // Total pages
  const totalPages = Math.ceil(homeData.length / rowsPerPage);

  // Helper function to determine the color based on the value and trade type
  const getColorClass = (value, tradeType) => {
    const num = parseFloat(value);
    if (isNaN(num)) return "";
    // If trade type is "S - Sale" and quantity is negative, return red color
    return tradeType === "S - Sale" || num < 0 ? "text-red-500" : "text-lime1";
  };

  // Helper function to format large numbers with suffixes and make price/qty negative for sales
  const formatLargeNumber = (value, tradeType) => {
    const num = parseFloat(value.replace(/[^\d.-]/g, ""));
    if (isNaN(num)) return value;

    // Make the price negative if tradeType is "S - Sale"
    const formattedValue = tradeType === "S - Sale" ? -Math.abs(num) : num;

    const absNum = Math.abs(formattedValue);
    if (absNum >= 1000000000) {
      return (formattedValue / 1000000000).toFixed(1) + "B";
    } else if (absNum >= 1000000) {
      return (formattedValue / 1000000).toFixed(1) + "M";
    } else if (absNum >= 1000) {
      return (formattedValue / 1000).toFixed(1) + "K";
    } else {
      return formattedValue.toFixed(1);
    }
  };

  // Function to get the flag SVG based on country name
  const getCountryFlag = (countryName) => {
    // If countryName is null or empty, set it to "US"
    const name = countryName || "US";
    const country = flags.countries.find(
      (flag) => flag.name.toLowerCase() === name.toLowerCase()
    );
    return country ? country.svg : name;
  };

  // Check if homeData is null, undefined, or empty
  if (!homeData || !Array.isArray(homeData) || homeData.length === 0) {
    return <p>No data available</p>;
  }

  // Calculate current page data
  const startIndex = (currentPage - 1) * rowsPerPage;
  const endIndex = startIndex + rowsPerPage;
  const dataToShow = homeData.slice(startIndex, endIndex);

  return (
    <div className="w-full mb-10 lg:mb-0" id="uranium-table-section">
      <div id="uranium-compo" className="overflow-x-auto bg-black1">
        <table className="w-full uranium-stocks-table min-w-[600px] mb-8">
          <thead className="bg-bg text-white/30 border-b border-white/10">
            <tr>
              {[
                "Country",
                "Symbol",
                "Insider Name",
                "Title",
                "Trade Type",
                "Price",
                "Quantity",
                "Owned",
                "Transaction Date",
              ].map((heading) => (
                <th
                  key={heading}
                  className="px-2 py-2 md:px-4 md:py-[16px] text-left text-[10px] md:text-[11px] font-medium uppercase tracking-wider"
                >
                  {heading}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="bg-bg text-gray-300">
            {dataToShow.map((data) => (
              <tr
                key={data.id}
                className="hover:bg-zinc-800/30 py-2 border-b border-white/10 text-[13px] text-start"
              >
                <td
                  className="px-4 py-[16px]"
                  dangerouslySetInnerHTML={{
                    __html: getCountryFlag(data.country),
                  }}
                />
                <td className="px-5 py-[16px] font-semibold">
                  {data.ticker || "N/A"}
                </td>
                <td className="px-4 py-[16px]">{data.insider_name || "N/A"}</td>
                <td className="px-5 py-[16px] text-[14px]">
                  {data.title || "N/A"}
                </td>
                <td className="px-5 py-[16px] text-[14px]">
                  {data.trade_type || "N/A"}
                </td>
                <td
                  className={`px-4 py-[16px] ${
                    data.trade_type === "S - Sale"
                      ? "text-red-500"
                      : "text-lime1"
                  }`}
                >
                  {formatLargeNumber(data.price || "0", data.trade_type)}
                </td>

                <td
                  className={`px-4 py-[16px] ${getColorClass(
                    data.qty,
                    data.trade_type
                  )}`}
                >
                  {formatLargeNumber(data.qty || "0", data.trade_type)}
                </td>
                <td className={`px-4 py-[16px]`}>
                  {formatLargeNumber(data.owned || "0")}
                </td>
                <td className="px-4 py-[16px]">
                  {data.transaction_date || "N/A"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Pagination
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
        /> */}
      </div>
    </div>
  );
};

export default TableInsiderTransactions2;
