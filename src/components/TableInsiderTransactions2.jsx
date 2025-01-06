// import React, { useState } from "react";
// import { flags } from "../flagsData";
// import Pagination from "./InvestmentsStockListPagination"; // Adjust the path if needed

// const TableInsiderTransactions2 = ({ homeData, rows }) => {
//   const [currentPage, setCurrentPage] = useState(1);

//   // Number of rows per page
//   const rowsPerPage = rows || 10;

//   // Total pages
//   const totalPages = Math.ceil(homeData.length / rowsPerPage);

//   // Helper function to determine the color based on the value and trade type
//   const getColorClass = (value, tradeType) => {
//     const num = parseFloat(value);
//     if (isNaN(num)) return "";
//     // If trade type is "S - Sale" and quantity is negative, return red color
//     return tradeType === "Sale" || num < 0 ? "text-red-500" : "text-green";
//   };

//   // Helper function to format large numbers with suffixes and make price/qty negative for sales
//   const formatLargeNumber = (value, tradeType) => {
//     const num = parseFloat(value.replace(/[^\d.-]/g, ""));
//     if (isNaN(num)) return value;

//     // Make the price negative if tradeType is "S - Sale"
//     const formattedValue = tradeType === "S - Sale" ? -Math.abs(num) : num;

//     const absNum = Math.abs(formattedValue);
//     if (absNum >= 1000000000) {
//       return (formattedValue / 1000000000).toFixed(1) + "B";
//     } else if (absNum >= 1000000) {
//       return (formattedValue / 1000000).toFixed(1) + "M";
//     } else if (absNum >= 1000) {
//       return (formattedValue / 1000).toFixed(1) + "K";
//     } else {
//       return formattedValue.toFixed(1);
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
//     return <p className="text-black1">No data available</p>;
//   }

//   // Calculate current page data
//   const startIndex = (currentPage - 1) * rowsPerPage;
//   const endIndex = startIndex + rowsPerPage;
//   const dataToShow = homeData.slice(startIndex, endIndex);

//   return (
//     <div className="w-full mb-10 lg:mb-0" id="uranium-table-section">
//       <div id="uranium-compo" className="overflow-x-auto bg-white">
//         <table className="w-full uranium-stocks-table min-w-[600px] mb-8">
//           <thead className="bg-bg text-date/50 font-semibold border-b border-date/10">
//             <tr>
//               {[
//                 "Country",
//                 "Company Name",
//                 "Insider Name",
//                 "Title",
//                 "Trade Type",
//                 "Price",
//                 "Amount",
//                 "Quantity",
//                 "Owned",
//                 "Transaction Date",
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
//                 <td className="px-5 py-[10px] font-semibold">
//                   {data.company_name || "N/A"}
//                 </td>
//                 <td className="px-4 py-[10px]">{data.insider_name || "N/A"}</td>
//                 <td className="px-5 py-[10px] text-[14px]">
//                   {data.title || "N/A"}
//                 </td>
//                 <td className="px-5 py-[10px] text-[14px]">
//                   {data.trade_type || "N/A"}
//                 </td>
//                 <td
//                   className={`px-4 py-[10px] ${
//                     data.trade_type === "Sale" ? "text-red-500" : "text-green"
//                   }`}
//                 >
//                   {formatLargeNumber(data.price || "0.00", data.trade_type)}
//                 </td>
//                 <td className="px-5 py-[10px] text-[14px]">
//                   {data.value || "N/A"}
//                 </td>

//                 <td
//                   className={`px-4 py-[10px] ${getColorClass(
//                     data.qty,
//                     data.trade_type
//                   )}`}
//                 >
//                   {formatLargeNumber(data.qty || "0", data.trade_type)}
//                 </td>
//                 <td className={`px-4 py-[10px]`}>
//                   {formatLargeNumber(data.owned || "0")}
//                 </td>
//                 <td className="px-4 py-[10px]">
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

// import React, { useState } from "react";
// import { flags } from "../flagsData";
// import Pagination from "./InvestmentsStockListPagination"; // Adjust the path if needed

// const TableInsiderTransactions2 = ({ homeData, rows }) => {
//   const [currentPage, setCurrentPage] = useState(1);

//   // Number of rows per page
//   const rowsPerPage = rows || 10;

//   // Total pages
//   const totalPages = Math.ceil(homeData.length / rowsPerPage);

//   // Helper function to determine the color based on the value and trade type
//   // const getColorClass = (value) => {
//   //   const num = parseFloat(value);
//   //   if (isNaN(num)) return "";
//   //   return num < 0 ? "text-red-500" : "text-green";
//   // };
//   const getColorClass = (value) => {
//     const num = parseFloat(value.replace(/[^\d.-]/g, "")); // Remove non-numeric characters like $, , etc.
//     if (isNaN(num)) return ""; // If not a valid number, return no class
//     return num < 0 ? "text-red-500" : "text-green";
//   };

//   // Helper function to format large numbers with suffixes and make price/qty negative for sales
//   // const formatLargeNumber = (value, tradeType) => {
//   //   // Parse the numeric value from the input
//   //   const num = parseFloat(value.replace(/[^\d.-]/g, ""));
//   //   if (isNaN(num)) return value; // Return the original value if invalid

//   //   // Make the price negative if tradeType is "S - Sale"
//   //   const formattedValue = tradeType === "S - Sale" ? -Math.abs(num) : num;

//   //   // Get the absolute value for checking size
//   //   const absNum = Math.abs(formattedValue);

//   //   // Format with suffixes and two decimal points
//   //   if (absNum >= 1000000000) {
//   //     return (formattedValue / 1000000000).toFixed(2) + "B";
//   //   } else if (absNum >= 1000000) {
//   //     return (formattedValue / 1000000).toFixed(2) + "M";
//   //   } else if (absNum >= 1000) {
//   //     return (formattedValue / 1000).toFixed(2) + "K";
//   //   } else {
//   //     return formattedValue.toFixed(2); // Ensure two decimal points for small numbers
//   //   }
//   // };

//   const formatLargeNumber = (value, tradeType) => {
//     // Check if the value contains a dollar sign
//     const hasDollarSign = value.includes("$");

//     // Parse the numeric value from the input
//     const num = parseFloat(value.replace(/[^\d.-]/g, ""));
//     if (isNaN(num)) return value; // Return the original value if invalid

//     // Make the price negative if tradeType is "S - Sale"
//     const formattedValue = tradeType === "S - Sale" ? -Math.abs(num) : num;

//     // Get the absolute value for checking size
//     const absNum = Math.abs(formattedValue);

//     // Format with suffixes and two decimal points
//     let result;
//     if (absNum >= 1000000000) {
//       result = (formattedValue / 1000000000).toFixed(2) + "B";
//     } else if (absNum >= 1000000) {
//       result = (formattedValue / 1000000).toFixed(2) + "M";
//     } else if (absNum >= 1000) {
//       result = (formattedValue / 1000).toFixed(2) + "K";
//     } else {
//       result = formattedValue.toFixed(2); // Ensure two decimal points for small numbers
//     }

//     // Prepend the dollar sign if the original value had it
//     return hasDollarSign ? `$${result}` : result;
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
//     return <p className="text-black1">No data available</p>;
//   }

//   // Calculate current page data
//   const startIndex = (currentPage - 1) * rowsPerPage;
//   const endIndex = startIndex + rowsPerPage;
//   const dataToShow = homeData.slice(startIndex, endIndex);

//   return (
//     <div className="w-full mb-10 lg:mb-0" id="uranium-table-section">
//       <div id="uranium-compo" className="overflow-x-auto bg-white">
//         <table className="w-full uranium-stocks-table min-w-[600px] mb-8">
//           <thead className="bg-bg text-date/50 font-semibold border-b border-date/10">
//             <tr>
//               {[
//                 "Country",
//                 "Company Name",
//                 "Insider Name",
//                 "Title",
//                 "Trade Type",
//                 "Price",
//                 "Quantity",
//                 "Amount",
//                 "Owned",
//                 "Transaction Date",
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
//                 <td className="px-5 py-[10px] font-semibold">
//                   {data.company_name || "N/A"}
//                 </td>
//                 <td className="px-4 py-[10px]">{data.insider_name || "N/A"}</td>
//                 <td className="px-5 py-[10px] text-[14px]">
//                   {data.title || "N/A"}
//                 </td>
//                 <td className="px-5 py-[10px] text-[14px]">
//                   {data.trade_type || "N/A"}
//                 </td>
//                 <td
//                   className={`px-4 py-[10px] ${
//                     data.trade_type === "Sale" ? "text-red-500" : "text-green"
//                   }`}
//                 >
//                   {formatLargeNumber(data.price || "0.00", data.trade_type)}
//                 </td>

//                 <td className={`px-4 py-[10px] ${getColorClass(data.qty)}`}>
//                   {formatLargeNumber(data.qty || "0", data.trade_type)}
//                 </td>
//                 <td className={`px-5 py-[10px]  ${getColorClass(data.value)}`}>
//                   {formatLargeNumber(data.value || "0.00")}
//                 </td>
//                 <td className={`px-4 py-[10px]`}>
//                   {formatLargeNumber(data.owned || "0")}
//                 </td>
//                 <td className="px-4 py-[10px]">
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
// import React, { useState } from "react";
// import { flags } from "../flagsData";
// import Pagination from "./InvestmentsStockListPagination"; // Adjust the path if needed

// const TableInsiderTransactions2 = ({ homeData, rows }) => {
//   const [currentPage, setCurrentPage] = useState(1);

//   // Number of rows per page
//   const rowsPerPage = rows || 10;

//   // Total pages
//   const totalPages = Math.ceil(homeData.length / rowsPerPage);

//   // Updated helper function to determine color based on value and trade type
//   const getColorClass = (value, tradeType) => {
//     const num = parseFloat(value.replace(/[^\d.-]/g, "")); // Remove non-numeric characters
//     if (isNaN(num)) return ""; // If not a valid number, return no class

//     // If trade type is sale or value is negative, return red
//     if (tradeType === "S - Sale" || num < 0) {
//       return "text-red-500";
//     }
//     return "text-green";
//   };

//   const formatLargeNumber = (value, tradeType) => {
//     // Check if the value contains a dollar sign
//     const hasDollarSign = value.includes("$");

//     // Parse the numeric value from the input
//     const num = parseFloat(value.replace(/[^\d.-]/g, ""));
//     if (isNaN(num)) return value; // Return the original value if invalid

//     // Make the price negative if tradeType is "S - Sale"
//     const formattedValue = tradeType === "S - Sale" ? -Math.abs(num) : num;

//     // Get the absolute value for checking size
//     const absNum = Math.abs(formattedValue);

//     // Format with suffixes and two decimal points
//     let result;
//     if (absNum >= 1000000000) {
//       result = (formattedValue / 1000000000).toFixed(2) + "B";
//     } else if (absNum >= 1000000) {
//       result = (formattedValue / 1000000).toFixed(2) + "M";
//     } else if (absNum >= 1000) {
//       result = (formattedValue / 1000).toFixed(2) + "K";
//     } else {
//       result = formattedValue.toFixed(2); // Ensure two decimal points for small numbers
//     }

//     // Prepend the dollar sign if the original value had it
//     return hasDollarSign ? `$${result}` : result;
//   };

//   // Function to get the flag SVG based on country name
//   const getCountryFlag = (countryName) => {
//     const name = countryName || "US";
//     const country = flags.countries.find(
//       (flag) => flag.name.toLowerCase() === name.toLowerCase()
//     );
//     return country ? country.svg : name;
//   };

//   // Check if homeData is null, undefined, or empty
//   if (!homeData || !Array.isArray(homeData) || homeData.length === 0) {
//     return <p className="text-black1">No data available</p>;
//   }

//   // Calculate current page data
//   const startIndex = (currentPage - 1) * rowsPerPage;
//   const endIndex = startIndex + rowsPerPage;
//   const dataToShow = homeData.slice(startIndex, endIndex);

//   return (
//     <div className="w-full mb-10 lg:mb-0" id="uranium-table-section">
//       <div id="uranium-compo" className="overflow-x-auto bg-white">
//         <table className="w-full uranium-stocks-table min-w-[600px] mb-8">
//           <thead className="bg-bg text-date/50 font-semibold border-b border-date/10">
//             <tr>
//               {[
//                 "Country",
//                 "Company Name",
//                 "Insider Name",
//                 "Title",
//                 "Trade Type",
//                 "Price",
//                 "Quantity",
//                 "Amount",
//                 "Owned",
//                 "Transaction Date",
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
//             {dataToShow.map((data) => {
//               // Determine if the transaction is a negative/sale transaction
//               const isNegativeTransaction =
//                 data.trade_type === "S - Sale" ||
//                 parseFloat(data.value.replace(/[^\d.-]/g, "")) < 0;

//               return (
//                 <tr
//                   key={data.id}
//                   className="hover:bg-green/10 py-2 border-b border-date/10 text-[13px] text-start"
//                 >
//                   <td
//                     className="px-4 py-[10px] scale-90"
//                     dangerouslySetInnerHTML={{
//                       __html: getCountryFlag(data.country),
//                     }}
//                   />
//                   <td className="px-5 py-[10px] font-semibold">
//                     {data.company_name || "N/A"}
//                   </td>
//                   <td className="px-4 py-[10px]">
//                     {data.insider_name || "N/A"}
//                   </td>
//                   <td className="px-5 py-[10px] text-[14px]">
//                     {data.title || "N/A"}
//                   </td>
//                   <td className="px-5 py-[10px] text-[14px]">
//                     {data.trade_type || "N/A"}
//                   </td>
//                   <td className="px-4 py-[10px] text-black">
//                     {formatLargeNumber(data.price || "0.00", data.trade_type)}
//                   </td>

//                   <td
//                     className={`px-4 py-[10px] ${
//                       isNegativeTransaction
//                         ? "text-red-500"
//                         : getColorClass(data.qty, data.trade_type)
//                     }`}
//                   >
//                     {formatLargeNumber(data.qty || "0", data.trade_type)}
//                   </td>
//                   <td
//                     className={`px-5 py-[10px] ${
//                       isNegativeTransaction
//                         ? "text-red-500"
//                         : getColorClass(data.value)
//                     }`}
//                   >
//                     {formatLargeNumber(data.value || "0.00")}
//                   </td>
//                   <td className={`px-4 py-[10px]`}>
//                     {formatLargeNumber(data.owned || "0")}
//                   </td>
//                   <td className="px-4 py-[10px]">
//                     {data.transaction_date || "N/A"}
//                   </td>
//                 </tr>
//               );
//             })}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// };

// export default TableInsiderTransactions2;
// import React, { useState } from "react";
// import { flags } from "../flagsData";
// import Pagination from "./InvestmentsStockListPagination"; // Adjust the path if needed

// const TableInsiderTransactions2 = ({
//   homeData,
//   rows,
//   sortColumn,
//   sortDirection,
//   onSort,
// }) => {
//   const [currentPage, setCurrentPage] = useState(1);

//   // Number of rows per page
//   const rowsPerPage = rows || 10;

//   // Total pages
//   const totalPages = Math.ceil(homeData.length / rowsPerPage);

//   // Updated helper function to determine color based on value and trade type
//   const getColorClass = (value, tradeType) => {
//     const num = parseFloat(value.replace(/[^\d.-]/g, "")); // Remove non-numeric characters
//     if (isNaN(num)) return ""; // If not a valid number, return no class

//     // If trade type is sale or value is negative, return red
//     if (tradeType === "S - Sale" || num < 0) {
//       return "text-red-500";
//     }
//     return "text-green";
//   };

//   const formatLargeNumber = (value, tradeType) => {
//     // Check if the value contains a dollar sign
//     const hasDollarSign = value.includes("$");

//     // Parse the numeric value from the input
//     const num = parseFloat(value.replace(/[^\d.-]/g, ""));
//     if (isNaN(num)) return value; // Return the original value if invalid

//     // Make the price negative if tradeType is "S - Sale"
//     const formattedValue = tradeType === "S - Sale" ? -Math.abs(num) : num;

//     // Get the absolute value for checking size
//     const absNum = Math.abs(formattedValue);

//     // Format with suffixes and two decimal points
//     let result;
//     if (absNum >= 1000000000) {
//       result = (formattedValue / 1000000000).toFixed(2) + "B";
//     } else if (absNum >= 1000000) {
//       result = (formattedValue / 1000000).toFixed(2) + "M";
//     } else if (absNum >= 1000) {
//       result = (formattedValue / 1000).toFixed(2) + "K";
//     } else {
//       result = formattedValue.toFixed(2); // Ensure two decimal points for small numbers
//     }

//     // Prepend the dollar sign if the original value had it
//     return hasDollarSign ? `$${result}` : result;
//   };

//   // Function to get the flag SVG based on country name
//   const getCountryFlag = (countryName) => {
//     const name = countryName || "US";
//     const country = flags.countries.find(
//       (flag) => flag.name.toLowerCase() === name.toLowerCase()
//     );
//     return country ? country.svg : name;
//   };

//   // Check if homeData is null, undefined, or empty
//   if (!homeData || !Array.isArray(homeData) || homeData.length === 0) {
//     return <p className="text-black1">No data available</p>;
//   }

//   // Calculate current page data
//   const startIndex = (currentPage - 1) * rowsPerPage;
//   const endIndex = startIndex + rowsPerPage;
//   const dataToShow = homeData.slice(startIndex, endIndex);

//   // Define sortable columns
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
//                 "Insider Name",
//                 "Title",
//                 "Trade Type",
//                 "Price",
//                 "Quantity",
//                 "Amount",
//                 "Owned",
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
//             {dataToShow.map((data) => {
//               // Determine if the transaction is a negative/sale transaction
//               const isNegativeTransaction =
//                 data.trade_type === "S - Sale" ||
//                 parseFloat(data.value.replace(/[^\d.-]/g, "")) < 0;

//               return (
//                 <tr
//                   key={data.id}
//                   className="hover:bg-green/10 py-2 border-b border-date/10 text-[13px] text-start"
//                 >
//                   <td
//                     className="px-4 py-[10px] scale-90"
//                     dangerouslySetInnerHTML={{
//                       __html: getCountryFlag(data.country),
//                     }}
//                   />
//                   <td className="px-5 py-[10px] font-semibold">
//                     {data.company_name || "N/A"}
//                   </td>
//                   <td className="px-4 py-[10px]">
//                     {data.insider_name || "N/A"}
//                   </td>
//                   <td className="px-5 py-[10px] text-[14px]">
//                     {data.title || "N/A"}
//                   </td>
//                   <td className="px-5 py-[10px] text-[14px]">
//                     {data.trade_type || "N/A"}
//                   </td>
//                   <td className="px-4 py-[10px] text-black">
//                     {formatLargeNumber(data.price || "0.00", data.trade_type)}
//                   </td>

//                   <td
//                     className={`px-4 py-[10px] ${
//                       isNegativeTransaction
//                         ? "text-red-500"
//                         : getColorClass(data.qty, data.trade_type)
//                     }`}
//                   >
//                     {formatLargeNumber(data.qty || "0", data.trade_type)}
//                   </td>
//                   <td
//                     className={`px-5 py-[10px] ${
//                       isNegativeTransaction
//                         ? "text-red-500"
//                         : getColorClass(data.value)
//                     }`}
//                   >
//                     {formatLargeNumber(data.value || "0.00")}
//                   </td>
//                   <td className={`px-4 py-[10px]`}>
//                     {formatLargeNumber(data.owned || "0")}
//                   </td>
//                   <td className="px-4 py-[10px]">
//                     {data.transaction_date || "N/A"}
//                   </td>
//                 </tr>
//               );
//             })}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// };

// export default TableInsiderTransactions2;

// import React, { useState } from "react";
// import { flags } from "../flagsData";
// import Pagination from "./InvestmentsStockListPagination"; // Adjust the path if needed

// const TableInsiderTransactions2 = ({
//   homeData,
//   rows,
//   sortColumn,
//   sortDirection,
//   onSort,
// }) => {
//   const [currentPage, setCurrentPage] = useState(1);

//   // Number of rows per page
//   const rowsPerPage = rows || 10;

//   // Total pages
//   const totalPages = Math.ceil(homeData.length / rowsPerPage);

//   // Updated helper function to determine color based on value and trade type
//   const getColorClass = (value, tradeType) => {
//     const num = parseFloat((value || "").replace(/[^\d.-]/g, "")); // Provide default empty string
//     if (isNaN(num)) return ""; // If not a valid number, return no class

//     // If trade type is sale or value is negative, return red
//     if (tradeType === "S - Sale" || num < 0) {
//       return "text-red-500";
//     }
//     return "text-green";
//   };

//   const formatLargeNumber = (value, tradeType) => {
//     const valueStr = value || ""; // Provide default empty string
//     const hasDollarSign = valueStr.includes("$");

//     // Parse the numeric value from the input
//     const num = parseFloat(valueStr.replace(/[^\d.-]/g, ""));
//     if (isNaN(num)) return value; // Return the original value if invalid

//     // Make the price negative if tradeType is "S - Sale"
//     const formattedValue = tradeType === "S - Sale" ? -Math.abs(num) : num;

//     // Get the absolute value for checking size
//     const absNum = Math.abs(formattedValue);

//     // Format with suffixes and two decimal points
//     let result;
//     if (absNum >= 1000000000) {
//       result = (formattedValue / 1000000000).toFixed(2) + "B";
//     } else if (absNum >= 1000000) {
//       result = (formattedValue / 1000000).toFixed(2) + "M";
//     } else if (absNum >= 1000) {
//       result = (formattedValue / 1000).toFixed(2) + "K";
//     } else {
//       result = formattedValue.toFixed(2); // Ensure two decimal points for small numbers
//     }

//     // Prepend the dollar sign if the original value had it
//     return hasDollarSign ? `$${result}` : result;
//   };

//   // Function to get the flag SVG based on country name
//   const getCountryFlag = (countryName) => {
//     const name = countryName || "US";
//     const country = flags.countries.find(
//       (flag) => flag.name.toLowerCase() === name.toLowerCase()
//     );
//     return country ? country.svg : name;
//   };

//   // Check if homeData is null, undefined, or empty
//   if (!homeData || !Array.isArray(homeData) || homeData.length === 0) {
//     return <p className="text-black1">No data available</p>;
//   }

//   // Calculate current page data
//   const startIndex = (currentPage - 1) * rowsPerPage;
//   const endIndex = startIndex + rowsPerPage;
//   const dataToShow = homeData.slice(startIndex, endIndex);

//   // Define sortable columns
//   const sortableColumns = ["Price", "Quantity", "Amount", "Owned"];

//   return (
//     <div className="w-full mb-10 lg:mb-0" id="uranium-table-section">
//       <div id="uranium-compo" className="overflow-x-auto bg-white">
//         <table className="w-full uranium-stocks-table min-w-[600px] mb-8">
//           <thead className="bg-bg text-date/50 font-semibold border-b border-date/10">
//             <tr>
//               {[
//                 "Country",
//                 {
//                   /* "Company Name", */
//                 },
//                 "Insider Name",
//                 "Title",
//                 "Trade Type",
//                 "Price",
//                 {
//                   /* "Quantity", */
//                 },
//                 "Amount",
//                 {
//                   /* "Owned", */
//                 },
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
//             {dataToShow.map((data) => {
//               // Determine if the transaction is a negative/sale transaction
//               const isNegativeTransaction =
//                 data.trade_type === "S - Sale" ||
//                 (data.value &&
//                   parseFloat(data.value.replace(/[^\d.-]/g, "")) < 0);

//               return (
//                 <tr
//                   key={data.id}
//                   className="hover:bg-green/10 py-2 border-b border-date/10 text-[13px] text-start"
//                 >
//                   <td
//                     className="px-4 py-[10px] scale-90"
//                     dangerouslySetInnerHTML={{
//                       __html: getCountryFlag(data.country),
//                     }}
//                   />
//                   <td className="px-4 py-[10px]">
//                     {data.insider_name || "N/A"}
//                   </td>
//                   <td className="px-5 py-[10px] text-[14px]">
//                     {data.title || "N/A"}
//                   </td>
//                   <td className="px-5 py-[10px] text-[14px]">
//                     {data.trade_type || "N/A"}
//                   </td>
//                   <td className="px-4 py-[10px] text-black">
//                     {formatLargeNumber(data.price || "0.00", data.trade_type)}
//                   </td>
//                   <td
//                     className={`px-5 py-[10px] ${
//                       isNegativeTransaction
//                         ? "text-red-500"
//                         : getColorClass(data.value, data.trade_type)
//                     }`}
//                   >
//                     {formatLargeNumber(data.value || "0.00", data.trade_type)}
//                   </td>
//                   <td className="px-4 py-[10px]">
//                     {data.transaction_date || "N/A"}
//                   </td>
//                 </tr>
//               );
//             })}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// };

// export default TableInsiderTransactions2;

// import React, { useState } from "react";
// import { flags } from "../flagsData";
// import Pagination from "./InvestmentsStockListPagination"; // Adjust the path if needed

// const TableInsiderTransactions2 = ({
//   homeData,
//   rows,
//   sortColumn,
//   sortDirection,
//   onSort,
// }) => {
//   const [currentPage, setCurrentPage] = useState(1);

//   // Number of rows per page
//   const rowsPerPage = rows || 10;

//   // Total pages
//   const totalPages = Math.ceil(homeData.length / rowsPerPage);

//   // Updated helper function to determine color based on value
//   const getColorClass = (value) => {
//     const num = parseFloat((value || "").replace(/[^\d.-]/g, "")); // Provide default empty string
//     if (isNaN(num)) return ""; // If not a valid number, return no class

//     // Return red for negative values and green for positive values
//     return num < 0 ? "text-red-500" : "text-green";
//   };

//   const formatLargeNumber = (value) => {
//     const valueStr = value || ""; // Provide default empty string
//     const hasDollarSign = valueStr.includes("$");

//     // Parse the numeric value from the input
//     const num = parseFloat(valueStr.replace(/[^\d.-]/g, ""));
//     if (isNaN(num)) return value; // Return the original value if invalid

//     // Get the absolute value for checking size
//     const absNum = Math.abs(num);

//     // Format with suffixes and two decimal points
//     let result;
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

//   // Function to get the flag SVG based on country name
//   const getCountryFlag = (countryName) => {
//     const name = countryName || "US";
//     const country = flags.countries.find(
//       (flag) => flag.name.toLowerCase() === name.toLowerCase()
//     );
//     return country ? country.svg : name;
//   };

//   // Check if homeData is null, undefined, or empty
//   if (!homeData || !Array.isArray(homeData) || homeData.length === 0) {
//     return <p className="text-black1">No data available</p>;
//   }

//   // Calculate current page data
//   const startIndex = (currentPage - 1) * rowsPerPage;
//   const endIndex = startIndex + rowsPerPage;
//   const dataToShow = homeData.slice(startIndex, endIndex);

//   // Define sortable columns
//   const sortableColumns = ["Price", "Quantity", "Amount", "Owned"];

//   return (
//     <div className="w-full mb-10 lg:mb-0" id="uranium-table-section">
//       <div id="uranium-compo" className="overflow-x-auto bg-white">
//         <table className="w-full uranium-stocks-table min-w-[600px] mb-8">
//           <thead className="bg-bg text-date/50 font-semibold border-b border-date/10">
//             <tr>
//               {[
//                 "Country",
//                 "Insider Name",
//                 "Title",
//                 "Trade Type",
//                 "Price",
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
//             {dataToShow.map((data) => {
//               return (
//                 <tr
//                   key={data.id}
//                   className="hover:bg-green/10 py-2 border-b border-date/10 text-[13px] text-start"
//                 >
//                   <td
//                     className="px-4 py-[10px] scale-90"
//                     dangerouslySetInnerHTML={{
//                       __html: getCountryFlag(data.country),
//                     }}
//                   />
//                   <td className="px-4 py-[10px]">
//                     {data.insider_name || "N/A"}
//                   </td>
//                   <td className="px-5 py-[10px] text-[14px]">
//                     {data.title || "N/A"}
//                   </td>
//                   <td className="px-5 py-[10px] text-[14px]">
//                     {data.trade_type || "N/A"}
//                   </td>
//                   <td className="px-4 py-[10px] text-black">
//                     {formatLargeNumber(data.price || "0.00")}
//                   </td>
//                   <td className={`px-5 py-[10px] ${getColorClass(data.value)}`}>
//                     {formatLargeNumber(data.value || "0.00")}
//                   </td>
//                   <td className="px-4 py-[10px]">
//                     {data.transaction_date || "N/A"}
//                   </td>
//                 </tr>
//               );
//             })}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// };

// export default TableInsiderTransactions2;

// import React, { useState } from "react";
// import { flags } from "../flagsData";
// import Pagination from "./InvestmentsStockListPagination"; // Adjust the path if needed

// const TableInsiderTransactions2 = ({
//   homeData,
//   rows,
//   sortColumn,
//   sortDirection,
//   onSort,
// }) => {
//   const [currentPage, setCurrentPage] = useState(1);

//   // Number of rows per page
//   const rowsPerPage = rows || 10;

//   // Filter out Canada entries
//   const filteredData = homeData.filter(
//     (data) => data.country?.toLowerCase() !== "canada"
//   );

//   // Total pages
//   const totalPages = Math.ceil(filteredData.length / rowsPerPage);

//   // Updated helper function to determine color based on value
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
//     return <p className="text-black1">No data available</p>;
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
//                 "Insider Name",
//                 "Title",
//                 "Trade Type",
//                 "Price",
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
//             {dataToShow.map((data) => {
//               return (
//                 <tr
//                   key={data.id}
//                   className="hover:bg-green/10 py-2 border-b border-date/10 text-[13px] text-start"
//                 >
//                   <td
//                     className="px-4 py-[10px] scale-90"
//                     dangerouslySetInnerHTML={{
//                       __html: getCountryFlag(data.country),
//                     }}
//                   />
//                   <td className="px-4 py-[10px]">
//                     {data.insider_name || "N/A"}
//                   </td>
//                   <td className="px-5 py-[10px] text-[14px]">
//                     {data.title || "N/A"}
//                   </td>
//                   <td className="px-5 py-[10px] text-[14px]">
//                     {data.trade_type || "N/A"}
//                   </td>
//                   <td className="px-4 py-[10px] text-black">
//                     {formatLargeNumber(data.price || "0.00")}
//                   </td>
//                   <td className={`px-5 py-[10px] ${getColorClass(data.value)}`}>
//                     {formatLargeNumber(data.value || "0.00")}
//                   </td>
//                   <td className="px-4 py-[10px]">
//                     {data.transaction_date || "N/A"}
//                   </td>
//                 </tr>
//               );
//             })}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// };

// export default TableInsiderTransactions2;

// import React, { useState } from "react";
// import { flags } from "../flagsData";
// import Pagination from "./InvestmentsStockListPagination";

// const TableInsiderTransactions2 = ({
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
//     (data) => data.country?.toLowerCase() === "us"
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

// export default TableInsiderTransactions2;

import React, { useState } from "react";
import { flags } from "../flagsData";
import Pagination from "./InvestmentsStockListPagination";

const TableInsiderTransactions2 = ({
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
    const name = countryName || "US";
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

  const sortableColumns = ["Price", "Quantity", "Amount", "Owned"];

  return (
    <div className="w-full mb-10 lg:mb-0" id="uranium-table-section">
      <div id="uranium-compo" className="overflow-x-auto bg-white">
        <table className="w-full uranium-stocks-table min-w-[600px] mb-8">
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
                    sortableColumns.includes(heading)
                      ? "cursor-pointer hover:bg-gray-100"
                      : ""
                  }`}
                  onClick={() =>
                    sortableColumns.includes(heading) &&
                    onSort(heading.toLowerCase())
                  }
                >
                  {heading}
                  {sortableColumns.includes(heading) && (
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
            {dataToShow.map((data) => (
              <tr
                key={data.id}
                className="hover:bg-green/10 py-2 border-b border-date/10 text-[13px] text-start"
              >
                <td
                  className="px-4 py-[10px] scale-90"
                  dangerouslySetInnerHTML={{
                    __html: getCountryFlag(data.country),
                  }}
                />
                <td className="px-4 py-[10px] ">
                  {data.company_name || "N/A"}
                </td>
                <td className="px-4 py-[10px]">{data.ticker || "N/A"}</td>
                <td className="px-4 py-[10px]">{data.insider_name || "N/A"}</td>
                <td className="px-5 py-[10px] ">{data.title || "N/A"}</td>
                <td className="px-5 py-[10px]">{data.trade_type || "N/A"}</td>
                <td className="px-4 py-[10px]">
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

export default TableInsiderTransactions2;
