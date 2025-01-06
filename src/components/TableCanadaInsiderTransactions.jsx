// import React from "react";
// import { flags } from "../flagsData";

// const AusInsiderTransactions = ({ homeData }) => {
//   // Updated function to get the flag SVG based on country name
//   const getCountryFlag = () => {
//     const country = flags.countries.find(
//       (flag) => flag.name.toLowerCase() === "canada"
//     );
//     return country ? country.svg : "Canada";
//   };

//   // Updated function to format numbers with K, M, B, handling negative values
//   const formatNumber = (number) => {
//     // Handle negative numbers
//     const isNegative = number < 0;
//     const absNumber = Math.abs(number);

//     let formattedNumber;
//     if (absNumber >= 1.0e9) {
//       formattedNumber = (absNumber / 1.0e9).toFixed(2) + "B";
//     } else if (absNumber >= 1.0e6) {
//       formattedNumber = (absNumber / 1.0e6).toFixed(2) + "M";
//     } else if (absNumber >= 1.0e3) {
//       formattedNumber = (absNumber / 1.0e3).toFixed(2) + "K";
//     } else {
//       formattedNumber = absNumber.toLocaleString();
//     }

//     // Add negative sign back if original number was negative
//     return isNegative ? `-${formattedNumber}` : formattedNumber;
//   };

//   // Function to safely get value or default placeholders
//   const safeValue = (value, type = "text") => {
//     if (type === "number") {
//       return value !== undefined && value !== null && value !== ""
//         ? value
//         : "0.00";
//     }
//     return value || "N/A";
//   };

//   // Check if homeData is null, undefined, or empty
//   if (!homeData || !Array.isArray(homeData) || homeData.length === 0) {
//     return <p className="text-black1">No data available</p>;
//   }

//   return (
//     <div className="w-full mb-10 lg:mb-0" id="australia-insider-table-section">
//       <div id="australia-insider-compo" className="overflow-x-auto bg-white">
//         <table className="w-full australia-insider-stocks-table min-w-[800px] mb-8">
//           <thead className="bg-bg text-date/50 font-semibold border-b border-date/10">
//             <tr>
//               {[
//                 "Country",
//                 "Ticker",
//                 "Insider Name",
//                 "Share",
//                 "Change",
//                 "Derivative",
//                 "Transaction Code",
//                 "Transaction Date",
//                 "Transaction Price",
//                 "Filing Date",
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
//             {homeData.map((data, index) => (
//               <tr
//                 key={index}
//                 className="hover:bg-green/10 py-2 border-b border-date/10 text-[13px] text-start"
//               >
//                 {/* Country */}
//                 <td
//                   className="px-4 py-[10px] scale-90"
//                   dangerouslySetInnerHTML={{
//                     __html: getCountryFlag(),
//                   }}
//                 />

//                 {/* Ticker */}
//                 <td className="px-5 py-[10px] font-semibold">
//                   {safeValue(data.ticker)}
//                 </td>

//                 {/* Insider Name */}
//                 <td className="px-4 py-[10px]">
//                   {safeValue(data.insider_name)}
//                 </td>

//                 {/* Share (Formatted in K, M, B) */}
//                 <td className="px-5 py-[10px]">
//                   {data.share
//                     ? formatNumber(data.share)
//                     : safeValue(0, "number")}
//                 </td>

//                 {/* Change (Formatted in K, M, B and color-coded) */}
//                 <td
//                   className={`px-5 py-[10px] ${
//                     data.change > 0 ? "text-green" : "text-red-600"
//                   }`}
//                 >
//                   {data.change
//                     ? formatNumber(data.change)
//                     : safeValue(0, "number")}
//                 </td>

//                 {/* Derivative */}
//                 <td className="px-4 py-[10px]">
//                   {data.is_derivative ? "True" : "False"}
//                 </td>

//                 {/* Transaction Code */}
//                 <td className="px-4 py-[10px]">
//                   {safeValue(data.transaction_code)}
//                 </td>

//                 {/* Transaction Date */}
//                 <td className="px-4 py-[10px]">
//                   {safeValue(data.transaction_date)}
//                 </td>

//                 {/* Transaction Price */}
//                 <td className="px-5 py-[10px]">
//                   ${safeValue(data.transaction_price, "number")}
//                 </td>

//                 {/* Filing Date */}
//                 <td className="px-4 py-[10px]">
//                   {safeValue(data.filing_date)}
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
// // import Pagination from "./InvestmentsStockListPagination";

// const TableCanadaInsiderTransactions = ({
//   homeData,
//   rows,
//   sortColumn,
//   sortDirection,
//   onSort,
// }) => {
//   const [currentPage, setCurrentPage] = useState(1);
//   const rowsPerPage = rows || 10;

//   // Show only US entries by default
//   const filteredData = homeData.filter(
//     (data) => data.country?.toLowerCase() === "Canada"
//   );

//   const totalPages = Math.ceil(filteredData.length / rowsPerPage);

//   const getColorClass = (value) => {
//     const num = parseFloat((value || "").replace(/[^\d.-]/g, ""));
//     if (isNaN(num)) return "";
//     return num < 0 ? "text-red-500" : "text-green";
//   };

//   const formatLargeNumber = (value) => {
//     const valueStr = value || "";
//     const hasDollarSign = valueStr.includes("$");
//     const num = parseFloat(valueStr.replace(/[^\d.-]/g, ""));
//     if (isNaN(num)) return value;

//     const absNum = Math.abs(num);
//     let result;
//     if (absNum >= 1000000000) {
//       result = (num / 1000000000).toFixed(2) + "B";
//     } else if (absNum >= 1000000) {
//       result = (num / 1000000).toFixed(2) + "M";
//     } else if (absNum >= 1000) {
//       result = (num / 1000).toFixed(2) + "K";
//     } else {
//       result = num.toFixed(2);
//     }
//     return hasDollarSign ? `$${result}` : result;
//   };

//   const getCountryFlag = (countryName) => {
//     const name = countryName || "US";
//     const country = flags.countries.find(
//       (flag) => flag.name.toLowerCase() === name.toLowerCase()
//     );
//     return country ? country.svg : name;
//   };

//   if (!filteredData || filteredData.length === 0) {
//     return <p className="text-black1">No US transactions available</p>;
//   }

//   const startIndex = (currentPage - 1) * rowsPerPage;
//   const endIndex = startIndex + rowsPerPage;
//   const dataToShow = filteredData.slice(startIndex, endIndex);

//   const sortableColumns = ["Price", "Quantity", "Amount", "Owned"];

//   return (
//     <div className="w-full mb-10 lg:mb-0" id="uranium-table-section">
//       <div id="uranium-compo" className="overflow-x-auto bg-white">
//         <table className="w-full uranium-stocks-table min-w-[600px] mb-8">
//           <thead className="bg-bg text-date/50 font-semibold border-b border-date/10">
//             <tr>
//               {[
//                 "Country",
//                 "Company Name",
//                 "Ticker",
//                 "Insider Name",
//                 "Title",
//                 "Trade Type",
//                 "Price",
//                 "Quantity",
//                 "Amount",
//                 "Transaction Date",
//               ].map((heading) => (
//                 <th
//                   key={heading}
//                   className={`px-2 py-2 md:px-4 md:py-[16px] text-left text-[10px] md:text-[11px] font-semibold uppercase tracking-wider ${
//                     sortableColumns.includes(heading)
//                       ? "cursor-pointer hover:bg-gray-100"
//                       : ""
//                   }`}
//                   onClick={() =>
//                     sortableColumns.includes(heading) &&
//                     onSort(heading.toLowerCase())
//                   }
//                 >
//                   {heading}
//                   {sortableColumns.includes(heading) && (
//                     <span className="ml-2">
//                       <span className="text-lightgray text-xs">
//                         {sortColumn === heading.toLowerCase()
//                           ? sortDirection === "asc"
//                             ? "▲"
//                             : "▼"
//                           : "↕"}
//                       </span>
//                     </span>
//                   )}
//                 </th>
//               ))}
//             </tr>
//           </thead>
//           <tbody className="bg-bg text-black1/90">
//             {dataToShow.map((data) => (
//               <tr
//                 key={data.id}
//                 className="hover:bg-green/10 py-2 border-b border-date/10 text-[13px] text-start"
//               >
//                 <td
//                   className="px-4 py-[10px] scale-90"
//                   dangerouslySetInnerHTML={{
//                     __html: getCountryFlag(data.country),
//                   }}
//                 />
//                 <td className="px-4 py-[10px] ">
//                   {data.company_name || "N/A"}
//                 </td>
//                 <td className="px-4 py-[10px]">{data.ticker || "N/A"}</td>
//                 <td className="px-4 py-[10px]">{data.insider_name || "N/A"}</td>

//                 <td className="px-5 py-[10px] text-[14px]">
//                   {data.title || "N/A"}
//                 </td>
//                 <td className="px-5 py-[10px] text-[14px]">
//                   {data.trade_type || "N/A"}
//                 </td>
//                 <td className="px-4 py-[10px] text-black">
//                   {formatLargeNumber(data.price || "0.00")}
//                 </td>
//                 <td className={`px-4 py-[10px] ${getColorClass(data.qty)}`}>
//                   {formatLargeNumber(data.qty || "0")}
//                 </td>

//                 <td className={`px-5 py-[10px] ${getColorClass(data.value)}`}>
//                   {formatLargeNumber(data.value || "0.00")}
//                 </td>
//                 <td className="px-4 py-[10px]">
//                   {data.transaction_date || "N/A"}
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// };

// export default TableCanadaInsiderTransactions;

import React, { useState } from "react";
import { flags } from "../flagsData";

const TableCanadaInsiderTransactions = ({
  homeData,
  rows,
  sortColumn,
  sortDirection,
  onSort,
}) => {
  const [currentPage, setCurrentPage] = useState(1);
  const rowsPerPage = rows || 10;

  const totalPages = Math.ceil(homeData.length / rowsPerPage);

  const getColorClass = (value) => {
    const num = parseFloat((value || "").replace(/[^\d.-]/g, ""));
    if (isNaN(num)) return "";
    return num < 0 ? "text-red-500" : "text-green";
  };

  const formatLargeNumber = (value) => {
    const valueStr = value || "";
    const hasDollarSign = valueStr.includes("$");
    const num = parseFloat(valueStr.replace(/[^\d.-]/g, ""));
    if (isNaN(num)) return value;

    const absNum = Math.abs(num);
    let result;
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

  const getCountryFlag = (countryName) => {
    const name = countryName || "Canada";
    const country = flags.countries.find(
      (flag) => flag.name.toLowerCase() === name.toLowerCase()
    );
    return country ? country.svg : name;
  };

  if (!homeData || homeData.length === 0) {
    return <p className="text-black1">No transactions available</p>;
  }

  const startIndex = (currentPage - 1) * rowsPerPage;
  const endIndex = startIndex + rowsPerPage;
  const dataToShow = homeData.slice(startIndex, endIndex);

  const sortableColumns = ["price", "quantity", "amount", "owned"];

  return (
    <div className="w-full mb-10 lg:mb-0" id="canada-table-section">
      <div id="canada-compo" className="overflow-x-auto bg-white">
        <table className="w-full canada-stocks-table min-w-[600px] mb-8">
          <thead className="bg-bg text-date/50 font-semibold border-b border-date/10">
            <tr>
              {[
                "Country",
                "Company Name",
                "Ticker",
                "Insider Name",
                "Title",
                "Trade Type",
                "Price",
                "Quantity",
                "Amount",
                "Transaction Date",
              ].map((heading) => (
                <th
                  key={heading}
                  className={`px-2 py-2 md:px-4 md:py-[16px] text-left text-[10px] md:text-[11px] font-semibold uppercase tracking-wider ${
                    sortableColumns.includes(heading.toLowerCase())
                      ? "cursor-pointer hover:bg-gray-100"
                      : ""
                  }`}
                  onClick={() =>
                    sortableColumns.includes(heading.toLowerCase()) &&
                    onSort(heading.toLowerCase())
                  }
                >
                  {heading}
                  {sortableColumns.includes(heading.toLowerCase()) && (
                    <span className="ml-2">
                      <span className="text-lightgray text-xs">
                        {sortColumn === heading.toLowerCase()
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
            {dataToShow.map((data, index) => (
              <tr
                key={data.id || index}
                className="hover:bg-green/10 py-2 border-b border-date/10 text-[13px] text-start"
              >
                <td
                  className="px-4 py-[10px] scale-90"
                  dangerouslySetInnerHTML={{
                    __html: getCountryFlag(data.country),
                  }}
                />
                <td className="px-4 py-[10px]">{data.company_name || "N/A"}</td>
                <td className="px-4 py-[10px]">{data.ticker || "N/A"}</td>
                <td className="px-4 py-[10px]">{data.insider_name || "N/A"}</td>
                <td className="px-5 py-[10px]">{data.title || "N/A"}</td>
                <td className="px-5 py-[10px]">{data.trade_type || "N/A"}</td>
                <td className="px-4 py-[10px] text-black">
                  {formatLargeNumber(data.price || "0.00")}
                </td>
                <td className={`px-4 py-[10px] ${getColorClass(data.qty)}`}>
                  {formatLargeNumber(data.qty || "0")}
                </td>
                <td className={`px-5 py-[10px] ${getColorClass(data.value)}`}>
                  {formatLargeNumber(data.value || "0.00")}
                </td>
                <td className="px-4 py-[10px]">
                  {data.transaction_date || "N/A"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TableCanadaInsiderTransactions;
