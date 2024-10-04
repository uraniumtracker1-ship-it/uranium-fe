// import React from "react";
// import { flags } from "../flagsData";

// const TableInsiderTransactions = ({ homeData, rows }) => {
//   // Helper function to determine the color based on the value
//   const getColorClass = (value) => {
//     const num = parseFloat(value);
//     return isNaN(num) ? "" : num < 0 ? "text-red-500" : "text-green-500";
//   };

//   // Helper function to format large numbers with suffixes
//   const formatLargeNumber = (value) => {
//     const num = parseFloat(value.replace(/[^\d.-]/g, "")); // Remove any non-numeric characters

//     if (isNaN(num)) return value; // Return original value if not a number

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
//     const country = flags.countries.find(
//       (flag) => flag.name.toLowerCase() === countryName.toLowerCase()
//     );
//     return country ? country.svg : countryName; // Return SVG if found, otherwise return the country name
//   };

//   if (!homeData) {
//     return <p>Loading...</p>;
//   }
//   // const rows = 10;

//   return (
//     <div className="w-full mb-10 lg:mb-0" id="uranium-table-section">
//       <div id="uranium-compo" className="overflow-x-auto bg-black1">
//         <div className="component-uranium" id="uranium-stocks">
//           <div className=" overflow-y-auto">
//             <table className="w-full uranium-stocks-table min-w-[600px] mb-8">
//               <thead className="bg-bg text-white/30 border-b border-white/10">
//                 <tr>
//                   <th className="px-2 py-2 md:px-4 md:py-[16px] text-left text-[10px] md:text-[11px] font-medium uppercase tracking-wider">
//                     Country
//                   </th>
//                   <th className="px-2 py-2 md:px-5 md:py-[16px] text-left text-[10px] md:text-[11px] font-medium uppercase tracking-wider">
//                     Symbol
//                   </th>
//                   <th className="px-2 py-2 md:px-5 md:py-[16px] text-left text-[10px] md:text-[11px] font-medium uppercase tracking-wider">
//                     Title
//                   </th>
//                   <th className="px-2 py-2 md:px-5 md:py-[16px] text-left text-[10px] md:text-[11px] font-medium uppercase tracking-wider">
//                     Insider Name
//                   </th>
//                   <th className="px-2 py-2 md:px-4 md:py-[16px] text-left text-[10px] md:text-[11px] font-medium uppercase tracking-wider">
//                     Price
//                   </th>
//                   <th className="px-2 py-2 md:px-4 md:py-[16px] text-left text-[10px] md:text-[11px] font-medium uppercase tracking-wider">
//                     Quantity
//                   </th>
//                   <th className="px-2 py-2 md:px-4 md:py-[16px] text-left text-[10px] md:text-[11px] font-medium uppercase tracking-wider">
//                     Owned
//                   </th>
//                   <th className="px-2 py-2 md:px-4 md:py-[16px] text-left text-[10px] md:text-[11px] font-medium uppercase tracking-wider">
//                     Transaction Date
//                   </th>
//                 </tr>
//               </thead>
//               <tbody className="bg-bg text-gray-300">
//                 {homeData.slice(0, rows).map((data) => (
//                   <tr
//                     key={data.id}
//                     className="hover:bg-zinc-800/30 py-2 border-b border-white/10 text-[13px] text-start"
//                   >
//                     <td
//                       className="px-4 py-[16px]"
//                       dangerouslySetInnerHTML={{
//                         __html: getCountryFlag(data.country),
//                       }}
//                     ></td>
//                     <td className="px-5 py-[16px] font-semibold">
//                       {data.ticker}
//                     </td>
//                     <td className="px-5 py-[16px] text-[14px] w-[40%]">
//                       {data.title}
//                     </td>
//                     <td className="px-4 py-[16px]">{data.insider_name}</td>
//                     <td className="px-4 py-[16px]">
//                       {formatLargeNumber(data.price)}
//                     </td>
//                     <td className={`px-4 py-[16px] ${getColorClass(data.qty)}`}>
//                       {formatLargeNumber(data.qty)}
//                     </td>
//                     <td
//                       className={`px-4 py-[16px] ${getColorClass(data.owned)}`}
//                     >
//                       {formatLargeNumber(data.owned)}
//                     </td>
//                     <td className="px-4 py-[16px]">{data.transaction_date}</td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default TableInsiderTransactions;

import React, { useState } from "react";
import { flags } from "../flagsData";
import Pagination from "./InvestmentsStockListPagination"; // Assuming your Pagination component is in the same folder

const TableInsiderTransactions = ({ homeData, rowsPerPage = 15 }) => {
  const [currentPage, setCurrentPage] = useState(1);

  // Calculate total pages
  const totalPages = Math.ceil(homeData.length / rowsPerPage);

  // Helper function to determine the color based on the value
  const getColorClass = (value) => {
    const num = parseFloat(value);
    return isNaN(num) ? "" : num < 0 ? "text-red-500" : "text-green-500";
  };

  // Helper function to format large numbers with suffixes
  const formatLargeNumber = (value) => {
    const num = parseFloat(value.replace(/[^\d.-]/g, "")); // Remove any non-numeric characters

    if (isNaN(num)) return value; // Return original value if not a number

    const absNum = Math.abs(num);
    if (absNum >= 1000000000) {
      return (num / 1000000000).toFixed(1) + "B";
    } else if (absNum >= 1000000) {
      return (num / 1000000).toFixed(1) + "M";
    } else if (absNum >= 1000) {
      return (num / 1000).toFixed(1) + "K";
    } else {
      return num.toFixed(1);
    }
  };

  // Function to get the flag SVG based on country name
  const getCountryFlag = (countryName) => {
    const country = flags.countries.find(
      (flag) => flag.name.toLowerCase() === countryName.toLowerCase()
    );
    return country ? country.svg : countryName; // Return SVG if found, otherwise return the country name
  };

  if (!homeData) {
    return <p>Loading...</p>;
  }

  // Calculate the starting and ending indices for the current page
  const startIdx = (currentPage - 1) * rowsPerPage;
  const endIdx = startIdx + rowsPerPage;

  // Slice the data for the current page
  const paginatedData = homeData.slice(startIdx, endIdx);

  return (
    <div className="w-full mb-10 lg:mb-0" id="uranium-table-section">
      <div id="uranium-compo" className="overflow-x-auto bg-black1">
        <div className="component-uranium" id="uranium-stocks">
          <div className=" overflow-y-auto">
            <table className="w-full uranium-stocks-table min-w-[600px] mb-8">
              <thead className="bg-bg text-white/30 border-b border-white/10">
                <tr>
                  <th className="px-2 py-2 md:px-4 md:py-[16px] text-left text-[10px] md:text-[11px] font-medium uppercase tracking-wider">
                    Country
                  </th>
                  <th className="px-2 py-2 md:px-5 md:py-[16px] text-left text-[10px] md:text-[11px] font-medium uppercase tracking-wider">
                    Symbol
                  </th>
                  <th className="px-2 py-2 md:px-5 md:py-[16px] text-left text-[10px] md:text-[11px] font-medium uppercase tracking-wider">
                    Title
                  </th>
                  <th className="px-2 py-2 md:px-5 md:py-[16px] text-left text-[10px] md:text-[11px] font-medium uppercase tracking-wider">
                    Insider Name
                  </th>
                  <th className="px-2 py-2 md:px-4 md:py-[16px] text-left text-[10px] md:text-[11px] font-medium uppercase tracking-wider">
                    Price
                  </th>
                  <th className="px-2 py-2 md:px-4 md:py-[16px] text-left text-[10px] md:text-[11px] font-medium uppercase tracking-wider">
                    Quantity
                  </th>
                  <th className="px-2 py-2 md:px-4 md:py-[16px] text-left text-[10px] md:text-[11px] font-medium uppercase tracking-wider">
                    Owned
                  </th>
                  <th className="px-2 py-2 md:px-4 md:py-[16px] text-left text-[10px] md:text-[11px] font-medium uppercase tracking-wider">
                    Transaction Date
                  </th>
                </tr>
              </thead>
              <tbody className="bg-bg text-gray-300">
                {paginatedData.map((data) => (
                  <tr
                    key={data.id}
                    className="hover:bg-zinc-800/30 py-2 border-b border-white/10 text-[13px] text-start"
                  >
                    <td
                      className="px-4 py-[16px]"
                      dangerouslySetInnerHTML={{
                        __html: getCountryFlag(data.country),
                      }}
                    ></td>
                    <td className="px-5 py-[16px] font-semibold">
                      {data.ticker}
                    </td>
                    <td className="px-5 py-[16px] text-[14px] w-[40%]">
                      {data.title}
                    </td>
                    <td className="px-4 py-[16px]">{data.insider_name}</td>
                    <td className="px-4 py-[16px]">
                      {formatLargeNumber(data.price)}
                    </td>
                    <td className={`px-4 py-[16px] ${getColorClass(data.qty)}`}>
                      {formatLargeNumber(data.qty)}
                    </td>
                    <td
                      className={`px-4 py-[16px] ${getColorClass(data.owned)}`}
                    >
                      {formatLargeNumber(data.owned)}
                    </td>
                    <td className="px-4 py-[16px]">{data.transaction_date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
      {/* Pagination Component */}
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
      />
    </div>
  );
};

export default TableInsiderTransactions;
