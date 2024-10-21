// import React, { useState } from "react";
// import { flags } from "../flagsData";

// const InvestmentsStocksTable = ({ displayedData, getColorClass }) => {
//   // State for the filters
//   const [urnmFilter, setUrnmFilter] = useState(""); // 'Y', 'N', or '' (default is no filter)
//   const [urnjFilter, setUrnjFilter] = useState("");
//   const [uraFilter, setUraFilter] = useState("");
//   const [geigerFilter, setGeigerFilter] = useState("");

//   const getCountryFlag = (countryName) => {
//     const country = flags.countries.find(
//       (flag) => flag.name.toLowerCase() === countryName.toLowerCase()
//     );
//     return country ? country.svg : countryName;
//   };

//   // const formatMarketCap = (value) => {
//   //   if (value >= 1e9) {
//   //     return `${(value / 1e9).toFixed(2)}B`;
//   //   } else if (value >= 1e6) {
//   //     return `${(value / 1e6).toFixed(2)}M`;
//   //   }
//   //   return value ? value.toFixed(2) : "N/A";
//   // };

//   const formatMarketCap = (value) => {
//     const numericValue = parseFloat(value);
//     if (!isNaN(numericValue)) {
//       if (numericValue >= 1e9) {
//         return `${(numericValue / 1e9).toFixed(2)}B`;
//       } else if (numericValue >= 1e6) {
//         return `${(numericValue / 1e6).toFixed(2)}M`;
//       }
//       return numericValue.toFixed(2);
//     }
//     return "N/A";
//   };

//   const formatField = (value) => {
//     if (value === "X") {
//       return "Y";
//     }
//     if (value === "") {
//       return "N";
//     }
//     return value;
//   };

//   // Apply filtering logic
//   const filteredData = displayedData.filter((stock) => {
//     const urnm = formatField(stock.urnm);
//     const urnj = formatField(stock.urnj);
//     const ura = formatField(stock.ura);
//     const geiger = formatField(stock.geiger);

//     return (
//       (urnmFilter === "" || urnm === urnmFilter) &&
//       (urnjFilter === "" || urnj === urnjFilter) &&
//       (uraFilter === "" || ura === uraFilter) &&
//       (geigerFilter === "" || geiger === geigerFilter)
//     );
//   });

//   return (
//     <div>
//       {/* Filter section */}
//       <div className="mb-4">
//         <label>
//           URNM Filter:
//           <select
//             value={urnmFilter}
//             onChange={(e) => setUrnmFilter(e.target.value)}
//             className="ml-2 p-1 bg-black text-white"
//           >
//             <option value="">All</option>
//             <option value="Y">Y</option>
//             <option value="N">N</option>
//           </select>
//         </label>

//         <label className="ml-4">
//           URNJ Filter:
//           <select
//             value={urnjFilter}
//             onChange={(e) => setUrnjFilter(e.target.value)}
//             className="ml-2 p-1 bg-black text-white"
//           >
//             <option value="">All</option>
//             <option value="Y">Y</option>
//             <option value="N">N</option>
//           </select>
//         </label>

//         <label className="ml-4">
//           URA Filter:
//           <select
//             value={uraFilter}
//             onChange={(e) => setUraFilter(e.target.value)}
//             className="ml-2 p-1 bg-black text-white"
//           >
//             <option value="">All</option>
//             <option value="Y">Y</option>
//             <option value="N">N</option>
//           </select>
//         </label>

//         <label className="ml-4">
//           Geiger Filter:
//           <select
//             value={geigerFilter}
//             onChange={(e) => setGeigerFilter(e.target.value)}
//             className="ml-2 p-1 bg-black text-white"
//           >
//             <option value="">All</option>
//             <option value="Y">Y</option>
//             <option value="N">N</option>
//           </select>
//         </label>
//       </div>

//       {/* Table section */}
//       <div className="overflow-x-auto">
//         <table className="w-full min-w-[600px] bg-black1">
//           <thead className="bg-bg text-white/30 border-b border-white/10">
//             <tr>
//               {[
//                 "STOCK TYPE",
//                 "TICKER",
//                 "Exchange",
//                 "Domiciled",
//                 "Mine Location",
//                 "Market Cap",
//                 "STOCK OPEN",
//                 "STOCK CLOSE",
//                 "INTRADAY CHANGE",
//                 "INTRADAY PERCENTAGE",
//                 "VOLUME",
//                 "DAYS 30",
//                 "YTD",
//                 "WEEK 52 LOW",
//                 "WEEK 52 HIGH",
//                 "URNM",
//                 "URNJ",
//                 "URA",
//                 "GEIGER",
//               ].map((header) => (
//                 <th
//                   key={header}
//                   className="px-4 py-[30px] text-left text-[11px] font-medium uppercase tracking-wider"
//                 >
//                   {header}
//                 </th>
//               ))}
//             </tr>
//           </thead>
//           <tbody className="bg-bg text-gray-300">
//             {Array.isArray(filteredData) && filteredData.length > 0 ? (
//               filteredData.map((stock, index) => (
//                 <tr
//                   key={index}
//                   className="hover:bg-zinc-800/30 border-b border-white/10 text-[13px]"
//                 >
//                   <td className="px-4 py-[25px]">{stock.stock_type}</td>
//                   <td className="px-4 py-[25px] font-semibold">
//                     {stock.ticker}
//                   </td>
//                   <td className="px-4 py-[25px]">{stock.stock_exchange}</td>
//                   <td className="px-4 py-[25px]">{stock.domiciled}</td>
//                   <td className="px-4 py-[25px]">{stock.mine_location}</td>
//                   <td className="px-4 py-[25px]">
//                     {formatMarketCap(stock.marketcap)}
//                   </td>
//                   <td className="px-4 py-[25px]">{stock.stock_open}</td>
//                   <td className="px-4 py-[25px]">{stock.stock_close}</td>
//                   <td
//                     className={`px-4 py-[25px] ${getColorClass(
//                       stock.intra_day_change
//                     )}`}
//                   >
//                     {stock.intra_day_change
//                       ? `${stock.intra_day_change.toFixed(2)}%`
//                       : "N/A"}
//                   </td>
//                   <td
//                     className={`px-4 py-[25px] ${getColorClass(
//                       stock.intraday_percentage
//                     )}`}
//                   >
//                     {stock.intraday_percentage
//                       ? `${stock.intraday_percentage.toFixed(2)}%`
//                       : "N/A"}
//                   </td>
//                   <td className="px-4 py-[25px]">{stock.volume}</td>
//                   <td className="px-4 py-[25px]">
//                     {stock.days_30 ? `${stock.days_30.toFixed(2)}` : "N/A"}
//                   </td>
//                   <td className={`px-4 py-[25px] ${getColorClass(stock.ytd)}`}>
//                     {stock.ytd ? `${stock.ytd.toFixed(2)}%` : "N/A"}
//                   </td>
//                   <td className="px-4 py-[25px]">{stock.week_52_low}</td>
//                   <td className="px-4 py-[25px]">{stock.week_52_high}</td>
//                   <td className="px-4 py-[25px]">{formatField(stock.urnm)}</td>
//                   <td className="px-4 py-[25px]">{formatField(stock.urnj)}</td>
//                   <td className="px-4 py-[25px]">{formatField(stock.ura)}</td>
//                   <td className="px-4 py-[25px]">
//                     {formatField(stock.geiger)}
//                   </td>
//                 </tr>
//               ))
//             ) : (
//               <tr>
//                 <td
//                   colSpan="19"
//                   className="text-center text-gray-300 py-[25px]"
//                 >
//                   No data available.
//                 </td>
//               </tr>
//             )}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// };

// export default InvestmentsStocksTable;

import React from "react";
import { flags } from "../flagsData";

const InvestmentsStocksTable = ({ displayedData, getColorClass }) => {
  const getCountryFlag = (countryName) => {
    const country = flags.countries.find(
      (flag) => flag.name.toLowerCase() === countryName.toLowerCase()
    );
    return country ? country.svg : countryName;
  };

  const formatMarketCap = (value) => {
    const numericValue = parseFloat(value);
    if (!isNaN(numericValue)) {
      if (numericValue >= 1e9) {
        return `${(numericValue / 1e9).toFixed(2)}B`;
      } else if (numericValue >= 1e6) {
        return `${(numericValue / 1e6).toFixed(2)}M`;
      } else if (numericValue >= 5e5) {
        // For values between 500,000 and 1,000,000, show as X.XM
        return `${(numericValue / 1e6).toFixed(1)}M`;
      } else {
        // For values below 500,000, show with commas
        return numericValue.toLocaleString(undefined, {
          maximumFractionDigits: 0,
        });
      }
    }
    return "N/A";
  };

  const formatField = (value) => {
    if (value === "X") {
      return "Y";
    }
    if (value === "") {
      return "N";
    }
    return value;
  };

  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[600px] bg-black1">
        <thead className="bg-bg text-white/30 border-b border-white/10">
          <tr>
            {[
              "STOCK TYPE",
              "TICKER",
              "Exchange",
              "Domiciled",
              "Mine Location",
              "Market Cap",
              "STOCK OPEN",
              "STOCK CLOSE",
              "INTRADAY CHANGE",
              "INTRADAY %",
              "VOLUME",
              "DAYS 30",
              "YTD",
              "WEEK 52 LOW",
              "WEEK 52 HIGH",
              "URNM",
              "URNJ",
              "URA",
              "GEIGER",
            ].map((header) => (
              <th
                key={header}
                className="px-4 py-[15px] text-left text-[11px] font-medium uppercase tracking-wider"
              >
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="bg-bg text-gray-300">
          {Array.isArray(displayedData) && displayedData.length > 0 ? (
            displayedData.map((stock, index) => (
              <tr
                key={index}
                className="hover:bg-zinc-800/30 border-b border-white/10 text-[13px]"
              >
                {/* <td className="px-4 py-[16px]">{stock.stock_type}</td> */}
                {/* <td className="px-4 py-[18px] whitespace-nowrap truncate">
                  {stock.stock_type}
                </td> */}
                <td className="px-4 py-[18px] whitespace-nowrap truncate">
                  {stock.stock_type === "Junior/Exploration Companies"
                    ? "Jr Explo"
                    : stock.stock_type}
                </td>

                <td className="px-4 py-[18px] font-semibold">{stock.ticker}</td>
                <td className="px-4 py-[18px]">{stock.stock_exchange}</td>
                <td className="px-4 py-[18px]">{stock.domiciled}</td>
                <td className="px-4 py-[18px]">{stock.mine_location}</td>
                <td className="px-4 py-[18px]">
                  {formatMarketCap(stock.marketcap)}
                </td>
                <td className="px-4 py-[18px]">{stock.stock_open}</td>
                <td className="px-4 py-[18px]">{stock.stock_close}</td>
                <td
                  className={`px-4 py-[18px] ${getColorClass(
                    stock.intra_day_change
                  )}`}
                >
                  {stock.intra_day_change
                    ? `${stock.intra_day_change.toFixed(2)}%`
                    : "N/A"}
                </td>
                <td
                  className={`px-4 py-[18px] ${getColorClass(
                    stock.intraday_percentage
                  )}`}
                >
                  {stock.intraday_percentage
                    ? `${stock.intraday_percentage.toFixed(2)}%`
                    : "N/A"}
                </td>
                <td className="px-4 py-[18px]">
                  {stock.volume ? stock.volume.toLocaleString() : "N/A"}
                </td>

                <td className="px-4 py-[18px]">
                  {stock.days_30 ? `${stock.days_30.toFixed(2)}` : "N/A"}
                </td>
                <td className={`px-4 py-[18px] ${getColorClass(stock.ytd)}`}>
                  {stock.ytd ? `${stock.ytd.toFixed(2)}%` : "N/A"}
                </td>
                <td className="px-4 py-[18px]">{stock.week_52_low}</td>
                <td className="px-4 py-[18px]">{stock.week_52_high}</td>
                <td className="px-4 py-[18px]">{formatField(stock.urnm)}</td>
                <td className="px-4 py-[18px]">{formatField(stock.urnj)}</td>
                <td className="px-4 py-[18px]">{formatField(stock.ura)}</td>
                <td className="px-4 py-[18px]">{formatField(stock.geiger)}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="19" className="text-center text-gray-300 py-[18px]">
                No data available.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default InvestmentsStocksTable;
