// import React, { useState, useCallback } from "react";
// import { useNavigate } from "react-router-dom";

// const WishlistTable = ({
//   followedStocks,
//   displayedData,
//   wishlistLoading,
//   handleFollowToggle,
// }) => {
//   const navigate = useNavigate();
//   const [searchTerm, setSearchTerm] = useState("");

//   const formatMarketCap = (value) => {
//     const numericValue = parseFloat(value);
//     if (!isNaN(numericValue)) {
//       if (numericValue >= 1e9) return `${(numericValue / 1e9).toFixed(2)}B`;
//       if (numericValue >= 1e6) return `${(numericValue / 1e6).toFixed(2)}M`;
//       if (numericValue >= 5e5) return `${(numericValue / 1e6).toFixed(2)}M`;
//       return numericValue.toLocaleString(undefined, {
//         maximumFractionDigits: 0,
//       });
//     }
//     return "N/A";
//   };

//   const formatVolume = (volume) => {
//     if (volume >= 1_000_000_000) {
//       return `${(volume / 1_000_000_000).toFixed(2)}B`;
//     } else if (volume >= 1_000_000) {
//       return `${(volume / 1_000_000).toFixed(2)}M`;
//     } else if (volume >= 1_000) {
//       return `${(volume / 1_000).toFixed(2)}K`;
//     }
//     return volume.toString();
//   };

//   const handleRowClick = useCallback(
//     (stockTicker) => {
//       navigate(`/stock-details/${stockTicker}`);
//     },
//     [navigate]
//   );

//   const handleRemoveStock = useCallback(
//     (e, stockTicker) => {
//       e.stopPropagation(); // Prevent row click event
//       handleFollowToggle(stockTicker);
//     },
//     [handleFollowToggle]
//   );

//   const filteredStocks = followedStocks.filter((stock) => {
//     const stockData =
//       displayedData.find((s) => s.symbols === stock.stock_ticker) || {};
//     return (
//       stock.stock_ticker.toLowerCase().includes(searchTerm.toLowerCase()) ||
//       (stockData.name &&
//         stockData.name.toLowerCase().includes(searchTerm.toLowerCase())) ||
//       (stockData.country_name &&
//         stockData.country_name.toLowerCase().includes(searchTerm.toLowerCase()))
//     );
//   });

//   return (
//     <div className="overflow-x-auto">
//       {/* Search Bar */}
//       <div className="mb-4">
//         <input
//           type="text"
//           placeholder="Search by Symbol, Name, or Country"
//           value={searchTerm}
//           onChange={(e) => setSearchTerm(e.target.value)}
//           className="w-full sm:w-80 md:w-96 px-3 py-2 sm:py-1 border rounded-sm focus:outline-none placeholder:text-date/50 placeholder:text-sm"
//         />
//       </div>

//       <table className="w-full min-w-[600px] bg-white border rounded-md">
//         <thead className="text-date/50 font-bold border-b border-date/10">
//           <tr>
//             <th className="bg-green/0 px-4 py-[15px] text-left text-[11px] font-semibold uppercase tracking-wider">
//               SYMBOL
//             </th>
//             <th className="bg-green/0 px-4 py-[15px] text-left text-[11px] font-semibold uppercase tracking-wider">
//               COUNTRY
//             </th>
//             <th className="bg-green/0 px-4 py-[15px] text-left text-[11px] font-semibold uppercase tracking-wider">
//               NAME
//             </th>
//             <th className="bg-green/0 px-4 py-[15px] text-left text-[11px] font-semibold uppercase tracking-wider">
//               CURRENT PRICE
//             </th>
//             <th className="bg-green/0 px-4 py-[15px] text-left text-[11px] font-semibold uppercase tracking-wider">
//               LAST PRICE
//             </th>
//             <th className="bg-green/0 px-4 py-[15px] text-left text-[11px] font-semibold uppercase tracking-wider">
//               VOLUME
//             </th>
//             <th className="bg-green/0 px-4 py-[15px] text-left text-[11px] font-semibold uppercase tracking-wider">
//               MARKET CAP
//             </th>
//             <th className="bg-green/0 px-4 py-[15px] text-left text-[11px] font-semibold uppercase tracking-wider">
//               1D RETURN
//             </th>

//             <th className="bg-green/0 px-4 py-[15px] text-left text-[11px] font-semibold uppercase tracking-wider">
//               ACTIONS
//             </th>
//           </tr>
//         </thead>
//         <tbody className="bg-bg text-lightgray">
//           {wishlistLoading ? (
//             <tr>
//               <td colSpan="8" className="text-center py-4">
//                 Loading watchlist...
//               </td>
//             </tr>
//           ) : filteredStocks.length > 0 ? (
//             filteredStocks.map((stock, index) => {
//               const stockData =
//                 displayedData.find((s) => s.symbols === stock.stock_ticker) ||
//                 {};
//               return (
//                 <tr
//                   key={index}
//                   onClick={() => handleRowClick(stock.stock_ticker)}
//                   className="hover:bg-green/10 border-b border-date/10 text-[13px] cursor-pointer"
//                 >
//                   <td className="px-4 py-[18px] font-semibold">
//                     {stock.stock_ticker}
//                   </td>
//                   <td className="px-4 py-[18px]">
//                     {stockData.country_name || "N/A"}
//                   </td>
//                   <td className="px-4 py-[18px]">{stockData.name || "N/A"}</td>
//                   <td className="px-4 py-[18px]">
//                     {stockData.current_price || "N/A"}
//                   </td>
//                   <td className="px-4 py-[18px]">
//                     {stockData.last_price || "N/A"}
//                   </td>
//                   <td className="px-4 py-[18px]">
//                     {stockData.volume ? formatVolume(stockData.volume) : "N/A"}
//                   </td>

//                   <td className="px-4 py-[18px]">
//                     {stockData.marketcap
//                       ? formatMarketCap(stockData.marketcap)
//                       : "N/A"}
//                   </td>
//                   <td className="px-4 py-[18px]">
//                     {stockData.change_1d ? stockData.change_1d : "0.00"}
//                   </td>

//                   <td className="px-4 py-[18px]">
//                     <button
//                       onClick={(e) => handleRemoveStock(e, stock.stock_ticker)}
//                       className="px-3 py-1 rounded-md text-sm font-medium bg-red-500 text-white hover:bg-red-600 cursor-pointer"
//                     >
//                       Remove
//                     </button>
//                   </td>
//                 </tr>
//               );
//             })
//           ) : (
//             <tr>
//               <td colSpan="8" className="text-center py-4">
//                 No stocks in your watchlist
//               </td>
//             </tr>
//           )}
//         </tbody>
//       </table>
//     </div>
//   );
// };

// export default WishlistTable;

import React, { useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";

const WishlistTable = ({
  followedStocks,
  displayedData,
  wishlistLoading,
  handleFollowToggle,
}) => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");

  // const formatMarketCap = (value) => {
  //   const numericValue = parseFloat(value);
  //   if (!isNaN(numericValue)) {
  //     if (numericValue >= 1e9) return `${(numericValue / 1e9).toFixed(2)}B`;
  //     if (numericValue >= 1e6) return `${(numericValue / 1e6).toFixed(2)}M`;
  //     if (numericValue >= 5e5) return `${(numericValue / 1e6).toFixed(2)}M`;
  //     return numericValue.toLocaleString(undefined, {
  //       maximumFractionDigits: 0,
  //     });
  //   }
  //   return "N/A";
  // };

  // const formatVolume = (volume) => {
  //   if (volume >= 1_000_000_000) {
  //     return `${(volume / 1_000_000_000).toFixed(2)}B`;
  //   } else if (volume >= 1_000_000) {
  //     return `${(volume / 1_000_000).toFixed(2)}M`;
  //   } else if (volume >= 1_000) {
  //     return `${(volume / 1_000).toFixed(2)}K`;
  //   }
  //   return volume.toString();
  // };

  const formatLargeNumber = (value) => {
    const valueStr = value || "";
    const hasDollarSign = valueStr.includes("$");
    const num = parseFloat(valueStr.replace(/[^\d.-]/g, ""));
    if (isNaN(num)) return value;

    const absNum = Math.abs(num);
    let result;
    if (absNum >= 1000000000) {
      result = (num / 1000000000).toFixed(2) + "B"; // Keep 'B' abbreviation
    } else if (absNum >= 1000000) {
      result = (num / 1000000).toFixed(2) + "M"; // Keep 'M' abbreviation
    } else if (absNum >= 1000) {
      result = num.toLocaleString(); // Convert 'K' values to full numbers (e.g., 200K → 200,000)
    } else {
      result = num.toFixed(2); // Keep normal numbers unchanged
    }

    return hasDollarSign ? `$${result}` : result;
  };

  const getChangeColor = (change) => {
    const numericChange = parseFloat(change);
    if (isNaN(numericChange)) return "text-lightgray"; // Default color for invalid values
    return numericChange < 0 ? "text-red-500" : "text-green2";
  };

  const handleRowClick = useCallback(
    (stockTicker) => {
      navigate(`/stock-details/${stockTicker}`);
    },
    [navigate]
  );

  const handleRemoveStock = useCallback(
    (e, stockTicker) => {
      e.stopPropagation(); // Prevent row click event
      handleFollowToggle(stockTicker);
    },
    [handleFollowToggle]
  );

  const filteredStocks = followedStocks.filter((stock) => {
    const stockData =
      displayedData.find((s) => s.symbols === stock.stock_ticker) || {};
    return (
      stock.stock_ticker.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (stockData.name &&
        stockData.name.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (stockData.country_name &&
        stockData.country_name.toLowerCase().includes(searchTerm.toLowerCase()))
    );
  });

  return (
    <div className="overflow-x-auto">
      {/* Search Bar */}
      <div className="mb-4">
        <input
          type="text"
          placeholder="Search by Symbol, Name, or Country"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full sm:w-80 md:w-96 px-3 py-2 sm:py-1 border rounded-sm focus:outline-none placeholder:text-date/50 placeholder:text-sm"
        />
      </div>

      <table className="w-full min-w-[600px] bg-white border rounded-md">
        <thead className="text-date/50 font-bold border-b border-date/10">
          <tr>
            <th className="bg-green/0 px-4 py-[15px] text-left text-[11px] font-semibold uppercase tracking-wider">
              SYMBOL
            </th>
            <th className="bg-green/0 px-4 py-[15px] text-left text-[11px] font-semibold uppercase tracking-wider">
              COUNTRY
            </th>
            <th className="bg-green/0 px-4 py-[15px] text-left text-[11px] font-semibold uppercase tracking-wider">
              NAME
            </th>
            <th className="bg-green/0 px-4 py-[15px] text-left text-[11px] font-semibold uppercase tracking-wider">
              CURRENT PRICE
            </th>
            <th className="bg-green/0 px-4 py-[15px] text-left text-[11px] font-semibold uppercase tracking-wider">
              LAST PRICE
            </th>
            <th className="bg-green/0 px-4 py-[15px] text-left text-[11px] font-semibold uppercase tracking-wider">
              VOLUME
            </th>
            <th className="bg-green/0 px-4 py-[15px] text-left text-[11px] font-semibold uppercase tracking-wider">
              MARKET CAP
            </th>
            <th className="bg-green/0 px-4 py-[15px] text-left text-[11px] font-semibold uppercase tracking-wider">
              DAILY RETURN
            </th>
            <th className="bg-green/0 px-4 py-[15px] text-left text-[11px] font-semibold uppercase tracking-wider">
              YTD %
            </th>

            <th className="bg-green/0 px-4 py-[15px] text-left text-[11px] font-semibold uppercase tracking-wider">
              ACTIONS
            </th>
          </tr>
        </thead>
        <tbody className="bg-bg text-lightgray">
          {wishlistLoading ? (
            <tr>
              <td colSpan="8" className="text-center py-4">
                Loading watchlist...
              </td>
            </tr>
          ) : filteredStocks.length > 0 ? (
            filteredStocks.map((stock, index) => {
              const stockData =
                displayedData.find((s) => s.symbols === stock.stock_ticker) ||
                {};
              return (
                <tr
                  key={index}
                  onClick={() => handleRowClick(stock.stock_ticker)}
                  className="hover:bg-green/10 border-b border-date/10 text-[13px] cursor-pointer"
                >
                  <td className="px-4 py-[18px] font-semibold">
                    {stock.stock_ticker}
                  </td>
                  <td className="px-4 py-[18px]">
                    {stockData.country_name || "N/A"}
                  </td>
                  <td className="px-4 py-[18px]">{stockData.name || "N/A"}</td>
                  <td className="px-4 py-[18px]">
                    {stockData.current_price || "N/A"}
                  </td>
                  <td className="px-4 py-[18px]">
                    {stockData.last_price || "N/A"}
                  </td>
                  <td className="px-4 py-[18px]">
                    {stockData.volume
                      ? formatLargeNumber(stockData.volume)
                      : "N/A"}
                  </td>

                  <td className="px-4 py-[18px]">
                    {stockData.marketcap
                      ? formatLargeNumber(stockData.marketcap)
                      : "N/A"}
                  </td>
                  <td
                    className={`px-4 py-[18px] ${getChangeColor(
                      stockData.change_1d
                    )}`}
                  >
                    {stockData.change_1d || "0.00"}
                  </td>
                  <td
                    className={`px-4 py-[18px] ${getChangeColor(
                      stockData.change_1y
                    )}`}
                  >
                    {stockData.change_1y || "0.00"}%
                  </td>

                  <td className="px-4 py-[18px]">
                    <button
                      onClick={(e) => handleRemoveStock(e, stock.stock_ticker)}
                      className="px-3 py-1 rounded-md text-sm font-medium bg-red-500 text-white hover:bg-red-600 cursor-pointer"
                    >
                      Remove
                    </button>
                  </td>
                </tr>
              );
            })
          ) : (
            <tr>
              <td colSpan="8" className="text-center py-4">
                No stocks in your watchlist
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default WishlistTable;
