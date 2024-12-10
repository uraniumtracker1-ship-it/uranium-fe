// import React from "react";
// import { flags } from "../flagsData";

// const InvestmentsStocksTable = ({ displayedData, getColorClass }) => {
//   const getCountryFlag = (countryName) => {
//     const country = flags.countries.find(
//       (flag) => flag.name.toLowerCase() === countryName.toLowerCase()
//     );
//     return country ? country.svg : countryName;
//   };

//   const formatMarketCap = (value) => {
//     const numericValue = parseFloat(value);
//     if (!isNaN(numericValue)) {
//       if (numericValue >= 1e9) {
//         return `${(numericValue / 1e9).toFixed(2)}B`;
//       } else if (numericValue >= 1e6) {
//         return `${(numericValue / 1e6).toFixed(2)}M`;
//       } else if (numericValue >= 5e5) {
//         // For values between 500,000 and 1,000,000, show as X.XM
//         return `${(numericValue / 1e6).toFixed(1)}M`;
//       } else {
//         // For values below 500,000, show with commas
//         return numericValue.toLocaleString(undefined, {
//           maximumFractionDigits: 0,
//         });
//       }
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

//   return (
//     <div className="overflow-x-auto">
//       <table className="w-full min-w-[600px] bg-white border rounded-md">
//         <thead className=" text-date/50 font-bold border-b border-date/10">
//           <tr>
//             {[
//               "STOCK TYPE",
//               "TICKER",
//               "Exchange",
//               "Domiciled",
//               "Mine Location",
//               "Market Cap",

//               "INTRADAY %",
//               "VOLUME",

//               "YTD %",
//               "WEEK 52 LOW",
//               "WEEK 52 HIGH",
//               "URNM",
//               "URNJ",
//               "URA",
//               "GEIGER",
//             ].map((header) => (
//               <th
//                 key={header}
//                 className="bg-green/0 px-4 py-[15px] text-left text-[11px] font-semibold uppercase tracking-wider"
//               >
//                 {header}
//               </th>
//             ))}
//           </tr>
//         </thead>
//         <tbody className="bg-bg text-lightgray">
//           {Array.isArray(displayedData) && displayedData.length > 0 ? (
//             displayedData.map((stock, index) => (
//               <tr
//                 key={index}
//                 className="hover:bg-green/10 border-b border-date/10 text-[13px]"
//               >
//                 {/* <td className="px-4 py-[16px]">{stock.stock_type}</td> */}
//                 {/* <td className="px-4 py-[18px] whitespace-nowrap truncate">
//                   {stock.stock_type}
//                 </td> */}
//                 <td className="px-4 py-[18px] whitespace-nowrap truncate">
//                   {stock.stock_type === "Junior/Exploration Companies"
//                     ? "Jr Explo"
//                     : stock.stock_type}
//                 </td>

//                 <td className="px-4 py-[18px] font-semibold">{stock.ticker}</td>
//                 <td className="px-4 py-[18px]">{stock.stock_exchange}</td>
//                 <td className="px-4 py-[18px]">{stock.domiciled}</td>
//                 <td className="px-4 py-[18px]">{stock.mine_location}</td>
//                 <td className="px-4 py-[18px]">
//                   {formatMarketCap(stock.marketcap)}
//                 </td>
//                 {/* <td className="px-4 py-[18px]">{stock.stock_open}</td>
//                 <td className="px-4 py-[18px]">{stock.stock_close}</td> */}
//                 {/* <td
//                   className={`px-4 py-[18px] ${getColorClass(
//                     stock.intra_day_change
//                   )}`}
//                 >
//                   {stock.intra_day_change
//                     ? `${stock.intra_day_change.toFixed(2)}%`
//                     : "N/A"}
//                 </td> */}
//                 <td
//                   className={`px-4 py-[18px] ${getColorClass(
//                     stock.intraday_percentage
//                   )}`}
//                 >
//                   {stock.intraday_percentage
//                     ? `${stock.intraday_percentage.toFixed(2)}%`
//                     : "N/A"}
//                 </td>
//                 <td className="px-4 py-[18px]">
//                   {stock.volume ? stock.volume.toLocaleString() : "N/A"}
//                 </td>

//                 {/* <td className="px-4 py-[18px]">
//                   {stock.days_30 ? `${stock.days_30.toFixed(2)}` : "N/A"}
//                 </td> */}
//                 <td className={`px-4 py-[18px] ${getColorClass(stock.ytd)}`}>
//                   {stock.ytd ? `${stock.ytd.toFixed(2)}%` : "N/A"}
//                 </td>
//                 <td className="px-4 py-[18px]">{stock.week_52_low}</td>
//                 <td className="px-4 py-[18px]">{stock.week_52_high}</td>
//                 <td className="px-4 py-[18px]">{formatField(stock.urnm)}</td>
//                 <td className="px-4 py-[18px]">{formatField(stock.urnj)}</td>
//                 <td className="px-4 py-[18px]">{formatField(stock.ura)}</td>
//                 <td className="px-4 py-[18px]">{formatField(stock.geiger)}</td>
//               </tr>
//             ))
//           ) : (
//             <tr>
//               <td colSpan="19" className="text-center text-gray-300 py-[18px]">
//                 No data available.
//               </td>
//             </tr>
//           )}
//         </tbody>
//       </table>
//     </div>
//   );
// };

// export default InvestmentsStocksTable;
//

// import React from "react";
// import { flags } from "../flagsData";
// import { useNavigate } from "react-router-dom";
// import useAxiosPrivate from "../hooks/useAxiosPrivate";

// const InvestmentsStocksTable = ({
//   displayedData,
//   getColorClass,
//   followedStocks,
//   handleFollowToggle,
// }) => {
//   const navigate = useNavigate();
//   const axiosPrivate = useAxiosPrivate();

//   const getCountryFlag = (countryName) => {
//     const country = flags.countries.find(
//       (flag) => flag.name.toLowerCase() === countryName.toLowerCase()
//     );
//     return country ? country.svg : countryName;
//   };

//   const formatMarketCap = (value) => {
//     const numericValue = parseFloat(value);
//     if (!isNaN(numericValue)) {
//       if (numericValue >= 1e9) {
//         return `${(numericValue / 1e9).toFixed(2)}B`;
//       } else if (numericValue >= 1e6) {
//         return `${(numericValue / 1e6).toFixed(2)}M`;
//       } else if (numericValue >= 5e5) {
//         return `${(numericValue / 1e6).toFixed(1)}M`;
//       } else {
//         return numericValue.toLocaleString(undefined, {
//           maximumFractionDigits: 0,
//         });
//       }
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

//   const handleFollowClick = async (e, ticker) => {
//     e.stopPropagation(); // Prevent row click event

//     try {
//       const response = await axiosPrivate.get(
//         "https://web-production-d96b.up.railway.app/api/followed-stocks/"
//       );
//       const isCurrentlyFollowed = response.data.some(
//         (stock) => stock.stock_ticker === ticker
//       );
//       const followedStock = response.data.find(
//         (stock) => stock.stock_ticker === ticker
//       );

//       if (!response.data) {
//         navigate("/login");
//         return;
//       }

//       if (isCurrentlyFollowed) {
//         // Unfollow
//         await axiosPrivate.delete(
//           `https://web-production-d96b.up.railway.app/api/followed-stocks/${followedStock.id}/`
//         );
//       } else {
//         // Follow
//         await axiosPrivate.post(
//           "https://web-production-d96b.up.railway.app/api/followed-stocks/",
//           {
//             stock_ticker: ticker,
//           }
//         );
//       }

//       handleFollowToggle(ticker);
//     } catch (err) {
//       if (err?.response?.status === 401) {
//         navigate("/login");
//       }
//       console.error("Error toggling follow status:", err);
//     }
//   };

//   const handleRowClick = (ticker) => {
//     navigate(`/stock-details/${ticker}`); // Redirect to stock details page
//   };

//   return (
//     <div className="overflow-x-auto">
//       <table className="w-full min-w-[600px] bg-white border rounded-md">
//         <thead className="text-date/50 font-bold border-b border-date/10">
//           <tr>
//             {[
//               "STOCK TYPE",
//               "TICKER",
//               "Exchange",
//               "Domiciled",
//               "Mine Location",
//               "Market Cap",
//               "INTRADAY %",
//               "VOLUME",
//               "YTD %",
//               "WEEK 52 LOW",
//               "WEEK 52 HIGH",
//               "URNM",
//               "URNJ",
//               "URA",
//               "GEIGER",
//               "ACTION",
//             ].map((header) => (
//               <th
//                 key={header}
//                 className="bg-green/0 px-4 py-[15px] text-left text-[11px] font-semibold uppercase tracking-wider"
//               >
//                 {header}
//               </th>
//             ))}
//           </tr>
//         </thead>
//         <tbody className="bg-bg text-lightgray">
//           {Array.isArray(displayedData) && displayedData.length > 0 ? (
//             displayedData.map((stock, index) => (
//               <tr
//                 key={index}
//                 onClick={() => handleRowClick(stock.ticker)} // Add row click handler
//                 className="hover:bg-green/10 border-b border-date/10 text-[13px] cursor-pointer"
//               >
//                 <td className="px-4 py-[18px] whitespace-nowrap truncate">
//                   {stock.stock_type === "Junior/Exploration Companies"
//                     ? "Jr Explo"
//                     : stock.stock_type}
//                 </td>
//                 <td className="px-4 py-[18px] font-semibold">{stock.ticker}</td>
//                 <td className="px-4 py-[18px]">{stock.stock_exchange}</td>
//                 <td className="px-4 py-[18px]">{stock.domiciled}</td>
//                 <td className="px-4 py-[18px]">{stock.mine_location}</td>
//                 <td className="px-4 py-[18px]">
//                   {formatMarketCap(stock.marketcap)}
//                 </td>
//                 <td
//                   className={`px-4 py-[18px] ${getColorClass(
//                     stock.intraday_percentage
//                   )}`}
//                 >
//                   {stock.intraday_percentage
//                     ? `${stock.intraday_percentage.toFixed(2)}%`
//                     : "N/A"}
//                 </td>
//                 <td className="px-4 py-[18px]">
//                   {stock.volume ? stock.volume.toLocaleString() : "N/A"}
//                 </td>
//                 <td className={`px-4 py-[18px] ${getColorClass(stock.ytd)}`}>
//                   {stock.ytd ? `${stock.ytd.toFixed(2)}%` : "N/A"}
//                 </td>
//                 <td className="px-4 py-[18px]">{stock.week_52_low}</td>
//                 <td className="px-4 py-[18px]">{stock.week_52_high}</td>
//                 <td className="px-4 py-[18px]">{formatField(stock.urnm)}</td>
//                 <td className="px-4 py-[18px]">{formatField(stock.urnj)}</td>
//                 <td className="px-4 py-[18px]">{formatField(stock.ura)}</td>
//                 <td className="px-4 py-[18px]">{formatField(stock.geiger)}</td>
//                 <td className="px-4 py-[18px]">
//                   <button
//                     onClick={(e) => handleFollowClick(e, stock.ticker)}
//                     className={`px-3 py-1 rounded-md text-sm font-medium ${
//                       followedStocks?.some(
//                         (s) => s.stock_ticker === stock.ticker
//                       )
//                         ? "bg-green hover:bg-green2 text-white"
//                         : "bg-gray-200 hover:bg-gray-300 text-gray-700"
//                     }`}
//                   >
//                     {followedStocks?.some(
//                       (s) => s.stock_ticker === stock.ticker
//                     )
//                       ? "Following"
//                       : "Follow"}
//                   </button>
//                 </td>
//               </tr>
//             ))
//           ) : (
//             <tr>
//               <td colSpan="16" className="text-center text-gray-300 py-[18px]">
//                 No data available.
//               </td>
//             </tr>
//           )}
//         </tbody>
//       </table>
//     </div>
//   );
// };

// export default InvestmentsStocksTable;

// import React, { useState, useEffect } from "react";
// import { useNavigate } from "react-router-dom";
// import useAxiosPrivate from "../hooks/useAxiosPrivate";

// const InvestmentsStocksTable = ({
//   displayedData,
//   getColorClass,
//   followedStocks: initialFollowedStocks,
//   handleFollowToggle,
// }) => {
//   const navigate = useNavigate();
//   const axiosPrivate = useAxiosPrivate();
//   // Local state to track followed stocks
//   const [localFollowedStocks, setLocalFollowedStocks] = useState(
//     initialFollowedStocks || []
//   );

//   // Update local state when prop changes
//   useEffect(() => {
//     setLocalFollowedStocks(initialFollowedStocks || []);
//   }, [initialFollowedStocks]);

//   const formatMarketCap = (value) => {
//     // Check if value is null, undefined, or an empty string, and if so, return '0.00'
//     if (value == null || value === "") {
//       return "0.00";
//     }

//     const numericValue = parseFloat(value);
//     if (!isNaN(numericValue)) {
//       if (numericValue >= 1e9) {
//         return `${(numericValue / 1e9).toFixed(2)}B`;
//       } else if (numericValue >= 1e6) {
//         return `${(numericValue / 1e6).toFixed(2)}M`;
//       } else if (numericValue >= 5e5) {
//         return `${(numericValue / 1e6).toFixed(1)}M`;
//       }
//       return numericValue.toLocaleString(undefined, {
//         maximumFractionDigits: 2, // Optional: can format with 2 decimal places
//       });
//     }
//     return "0.00"; // Return '0.00' if the value is invalid
//   };

//   // Utility function to format volume
//   const formatVolume = (volume) => {
//     if (volume >= 1_000_000_000) {
//       return `${(volume / 1_000_000_000).toFixed(1)}B`;
//     } else if (volume >= 1_000_000) {
//       return `${(volume / 1_000_000).toFixed(1)}M`;
//     } else if (volume >= 1_000) {
//       return `${(volume / 1_000).toFixed(1)}K`;
//     }
//     return volume.toString();
//   };

//   // const formatField = (value) => {
//   //   if (value === "X") return "Y";
//   //   if (value === "") return "N";
//   //   return value;
//   // };

//   const handleFollowClick = async (e, ticker) => {
//     e.stopPropagation();

//     try {
//       const response = await axiosPrivate.get(
//         "https://web-production-d96b.up.railway.app/api/followed-stocks/"
//       );

//       if (!response.data) {
//         navigate("/login");
//         return;
//       }

//       const isCurrentlyFollowed = response.data.some(
//         (stock) => stock.stock_ticker === ticker
//       );
//       const followedStock = response.data.find(
//         (stock) => stock.stock_ticker === ticker
//       );

//       if (isCurrentlyFollowed) {
//         // Unfollow
//         await axiosPrivate.delete(
//           `https://web-production-d96b.up.railway.app/api/followed-stocks/${followedStock.id}/`
//         );
//         // Update local state immediately
//         setLocalFollowedStocks((prev) =>
//           prev.filter((stock) => stock.stock_ticker !== ticker)
//         );
//       } else {
//         // Follow
//         const followResponse = await axiosPrivate.post(
//           "https://web-production-d96b.up.railway.app/api/followed-stocks/",
//           { stock_ticker: ticker }
//         );
//         // Update local state immediately with the new followed stock
//         setLocalFollowedStocks((prev) => [
//           ...prev,
//           { stock_ticker: ticker, id: followResponse.data.id },
//         ]);
//       }

//       // Call the parent handler
//       handleFollowToggle(ticker);
//     } catch (err) {
//       if (err?.response?.status === 401) {
//         navigate("/login");
//       }
//       console.error("Error toggling follow status:", err);
//     }
//   };

//   const handleRowClick = (ticker) => {
//     navigate(`/stock-details/${ticker}`);
//   };

//   return (
//     <div className="overflow-x-auto">
//       <table className="w-full min-w-[600px] bg-white border rounded-md">
//         <thead className="text-date/50 font-bold border-b border-date/10">
//           <tr>
//             {[
//               "STOCK TYPE",
//               "COMPANY NAME",
//               "TICKER",
//               "Exchange",
//               "Domiciled",
//               "Mine Location",
//               "Market Cap",
//               "LAST PRICE",
//               "INTRADAY %",
//               "VOLUME",
//               "YTD %",
//               "WEEK 52 LOW",
//               "WEEK 52 HIGH",
//               "ACTION",
//             ].map((header) => (
//               <th
//                 key={header}
//                 className="bg-green/0 px-4 py-[15px] text-left text-[11px] font-semibold uppercase tracking-wider"
//               >
//                 {header}
//               </th>
//             ))}
//           </tr>
//         </thead>
//         <tbody className="bg-bg text-lightgray">
//           {Array.isArray(displayedData) && displayedData.length > 0 ? (
//             displayedData.map((stock, index) => (
//               <tr
//                 key={index}
//                 onClick={() => handleRowClick(stock.ticker)}
//                 className="hover:bg-green/10 border-b border-date/10 text-[13px] cursor-pointer"
//               >
//                 <td className="px-4 py-[18px] whitespace-nowrap truncate">
//                   {stock.stock_type === "Junior/Exploration Companies"
//                     ? "Jr Explo"
//                     : stock.stock_type}
//                 </td>
//                 <td className="px-4 py-[18px] ">{stock.company_name}</td>
//                 <td className="px-4 py-[18px] font-semibold">{stock.ticker}</td>
//                 <td className="px-4 py-[18px]">{stock.stock_exchange}</td>
//                 <td className="px-4 py-[18px]">{stock.domiciled}</td>
//                 <td className="px-4 py-[18px]">{stock.mine_location}</td>
//                 <td className="px-4 py-[18px]">
//                   {formatMarketCap(stock.marketcap)}
//                 </td>
//                 <td className="px-4 py-[18px]">
//                   {stock.stock_close == null || stock.stock_close === ""
//                     ? "0.00"
//                     : stock.stock_close.toFixed(2)}
//                 </td>

//                 <td
//                   className={`px-4 py-[18px] ${getColorClass(
//                     stock.intraday_percentage
//                   )}`}
//                 >
//                   {stock.intraday_percentage != null &&
//                   stock.intraday_percentage !== ""
//                     ? `${stock.intraday_percentage.toFixed(2)}%`
//                     : "0.00%"}
//                 </td>

//                 <td className="px-4 py-[18px]">
//                   {stock.volume != null && stock.volume !== ""
//                     ? formatVolume(stock.volume)
//                     : "0.00"}
//                 </td>

//                 <td className={`px-4 py-[18px] ${getColorClass(stock.ytd)}`}>
//                   {stock.ytd != null && stock.ytd !== ""
//                     ? `${stock.ytd.toFixed(2)}%`
//                     : "0.00%"}
//                 </td>

//                 <td className="px-4 py-[18px]">
//                   {stock.week_52_low != null && stock.week_52_low !== ""
//                     ? stock.week_52_low.toFixed(2)
//                     : "0.00"}
//                 </td>

//                 <td className="px-4 py-[18px]">
//                   {stock.week_52_high != null && stock.week_52_high !== ""
//                     ? stock.week_52_high.toFixed(2)
//                     : "0.00"}
//                 </td>
//                 <td className="px-4 py-[18px]">
//                   <button
//                     onClick={(e) => handleFollowClick(e, stock.ticker)}
//                     className={`px-3 py-1 rounded-md text-sm font-medium ${
//                       localFollowedStocks?.some(
//                         (s) => s.stock_ticker === stock.ticker
//                       )
//                         ? "bg-green hover:bg-green2 text-white"
//                         : "bg-gray-200 hover:bg-gray-300 text-gray-700"
//                     }`}
//                   >
//                     {localFollowedStocks?.some(
//                       (s) => s.stock_ticker === stock.ticker
//                     )
//                       ? "Following"
//                       : "Follow"}
//                   </button>
//                 </td>
//               </tr>
//             ))
//           ) : (
//             <tr>
//               <td colSpan="16" className="text-center text-gray-300 py-[18px]">
//                 No data available.
//               </td>
//             </tr>
//           )}
//         </tbody>
//       </table>
//     </div>
//   );
// };

// export default InvestmentsStocksTable;

import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import useAxiosPrivate from "../hooks/useAxiosPrivate";

const InvestmentsStocksTable = ({
  displayedData,
  getColorClass,
  followedStocks: initialFollowedStocks,
  handleFollowToggle,
  // New props for sorting
  sortColumn,
  sortDirection,
  onSort,
}) => {
  const navigate = useNavigate();
  const axiosPrivate = useAxiosPrivate();
  const [localFollowedStocks, setLocalFollowedStocks] = useState(
    initialFollowedStocks || []
  );

  useEffect(() => {
    setLocalFollowedStocks(initialFollowedStocks || []);
  }, [initialFollowedStocks]);

  const formatMarketCap = (value) => {
    if (value == null || value === "") {
      return "0.00";
    }

    const numericValue = parseFloat(value);
    if (!isNaN(numericValue)) {
      if (numericValue >= 1e9) {
        return `${(numericValue / 1e9).toFixed(2)}B`;
      } else if (numericValue >= 1e6) {
        return `${(numericValue / 1e6).toFixed(2)}M`;
      } else if (numericValue >= 5e5) {
        return `${(numericValue / 1e6).toFixed(1)}M`;
      }
      return numericValue.toLocaleString(undefined, {
        maximumFractionDigits: 2,
      });
    }
    return "0.00";
  };

  const formatVolume = (volume) => {
    if (volume >= 1_000_000_000) {
      return `${(volume / 1_000_000_000).toFixed(1)}B`;
    } else if (volume >= 1_000_000) {
      return `${(volume / 1_000_000).toFixed(1)}M`;
    } else if (volume >= 1_000) {
      return `${(volume / 1_000).toFixed(1)}K`;
    }
    return volume.toString();
  };

  // Define sortable columns
  const sortableColumns = [
    "Market Cap",
    "LAST PRICE",
    "INTRADAY %",
    "VOLUME",
    "YTD %",
    "WEEK 52 LOW",
    "WEEK 52 HIGH",
  ];

  const handleFollowClick = async (e, ticker) => {
    e.stopPropagation();

    try {
      const response = await axiosPrivate.get(
        "https://web-production-d96b.up.railway.app/api/followed-stocks/"
      );

      if (!response.data) {
        navigate("/login");
        return;
      }

      const isCurrentlyFollowed = response.data.some(
        (stock) => stock.stock_ticker === ticker
      );
      const followedStock = response.data.find(
        (stock) => stock.stock_ticker === ticker
      );

      if (isCurrentlyFollowed) {
        await axiosPrivate.delete(
          `https://web-production-d96b.up.railway.app/api/followed-stocks/${followedStock.id}/`
        );
        setLocalFollowedStocks((prev) =>
          prev.filter((stock) => stock.stock_ticker !== ticker)
        );
      } else {
        const followResponse = await axiosPrivate.post(
          "https://web-production-d96b.up.railway.app/api/followed-stocks/",
          { stock_ticker: ticker }
        );
        setLocalFollowedStocks((prev) => [
          ...prev,
          { stock_ticker: ticker, id: followResponse.data.id },
        ]);
      }

      handleFollowToggle(ticker);
    } catch (err) {
      if (err?.response?.status === 401) {
        navigate("/login");
      }
      console.error("Error toggling follow status:", err);
    }
  };

  const handleRowClick = (ticker) => {
    navigate(`/stock-details/${ticker}`);
  };

  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[600px] bg-white border rounded-md">
        <thead className="text-date/50 font-bold border-b border-date/10">
          <tr>
            {[
              "STOCK TYPE",
              "COMPANY NAME",
              "TICKER",
              "Exchange",
              "Domiciled",
              "Mine Location",
              "Market Cap",
              "LAST PRICE",
              "INTRADAY %",
              "VOLUME",
              "YTD %",
              "WEEK 52 LOW",
              "WEEK 52 HIGH",
              "ACTION",
            ].map((header) => (
              <th
                key={header}
                className={`bg-green/0 px-4 py-[15px] text-left text-[11px] font-semibold uppercase tracking-wider ${
                  sortableColumns.includes(header)
                    ? "cursor-pointer hover:bg-gray-100"
                    : ""
                }`}
                onClick={() =>
                  sortableColumns.includes(header) &&
                  onSort(header.replace(/\s+/g, "_").toLowerCase())
                }
              >
                {header}
                {sortableColumns.includes(header) && (
                  <span className="ml-2">
                    <span className="text-lightgray text-xs">
                      {sortColumn === header.replace(/\s+/g, "_").toLowerCase()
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
        <tbody className="bg-bg text-lightgray">
          {/* Rest of the existing table body code remains the same */}
          {Array.isArray(displayedData) && displayedData.length > 0 ? (
            displayedData.map((stock, index) => (
              <tr
                key={index}
                onClick={() => handleRowClick(stock.ticker)}
                className="hover:bg-green/10 border-b border-date/10 text-[13px] cursor-pointer"
              >
                {/* <td className="px-4 py-[18px] whitespace-nowrap truncate">
                  {stock.stock_type === "Junior/Exploration Companies"
                    ? "Jr Explo"
                    : stock.stock_type}
                </td> */}
                <td className="px-4 py-[10px] ">
                  {stock.stock_type === "Junior/Exploration Companies"
                    ? "Jr Explo"
                    : stock.stock_type === "Uranium Supply Chain"
                    ? "U Supply Chain"
                    : stock.stock_type === "Uranium Royalty Company"
                    ? "U Royalty Company"
                    : stock.stock_type}
                </td>

                <td className="px-4 py-[10px] whitespace-nowrap truncate">
                  {stock.company_name}
                </td>
                <td className="px-4 py-[10px] font-semibold">{stock.ticker}</td>
                <td className="px-4 py-[10px]">{stock.stock_exchange}</td>
                <td className="px-4 py-[10px]">{stock.domiciled}</td>
                <td className="px-4 py-[10px]">{stock.mine_location}</td>
                <td className="px-4 py-[10px]">
                  {formatMarketCap(stock.marketcap)}
                </td>
                <td className="px-4 py-[10px]">
                  {stock.stock_close == null || stock.stock_close === ""
                    ? "0.00"
                    : stock.stock_close.toFixed(2)}
                </td>

                <td
                  className={`px-4 py-[10px] ${getColorClass(
                    stock.intraday_percentage
                  )}`}
                >
                  {stock.intraday_percentage != null &&
                  stock.intraday_percentage !== ""
                    ? `${stock.intraday_percentage.toFixed(2)}%`
                    : "0.00%"}
                </td>

                <td className="px-4 py-[10px]">
                  {stock.volume != null && stock.volume !== ""
                    ? formatVolume(stock.volume)
                    : "0.00"}
                </td>

                <td className={`px-4 py-[10px] ${getColorClass(stock.ytd)}`}>
                  {stock.ytd != null && stock.ytd !== ""
                    ? `${stock.ytd.toFixed(2)}%`
                    : "0.00%"}
                </td>

                <td className="px-4 py-[10px]">
                  {stock.week_52_low != null && stock.week_52_low !== ""
                    ? stock.week_52_low.toFixed(2)
                    : "0.00"}
                </td>

                <td className="px-4 py-[10px]">
                  {stock.week_52_high != null && stock.week_52_high !== ""
                    ? stock.week_52_high.toFixed(2)
                    : "0.00"}
                </td>
                <td className="px-4 py-[10px]">
                  <button
                    onClick={(e) => handleFollowClick(e, stock.ticker)}
                    className={`px-3 py-1 rounded-md text-sm font-medium ${
                      localFollowedStocks?.some(
                        (s) => s.stock_ticker === stock.ticker
                      )
                        ? "bg-green hover:bg-green2 text-white"
                        : "bg-gray-200 hover:bg-gray-300 text-gray-700"
                    }`}
                  >
                    {localFollowedStocks?.some(
                      (s) => s.stock_ticker === stock.ticker
                    )
                      ? "Following"
                      : "Follow"}
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="16" className="text-center text-gray-300 py-[10px]">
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

// import React, { useState, useEffect } from "react";
// import { useNavigate } from "react-router-dom";
// import useAxiosPrivate from "../hooks/useAxiosPrivate";

// const InvestmentsStocksTable = ({
//   displayedData,
//   getColorClass,
//   followedStocks: initialFollowedStocks,
//   handleFollowToggle,
//   // New props for sorting
//   sortColumn,
//   sortDirection,
//   onSort,
// }) => {
//   const navigate = useNavigate();
//   const axiosPrivate = useAxiosPrivate();
//   const [localFollowedStocks, setLocalFollowedStocks] = useState(
//     initialFollowedStocks || []
//   );

//   useEffect(() => {
//     setLocalFollowedStocks(initialFollowedStocks || []);
//   }, [initialFollowedStocks]);

//   const formatMarketCap = (value) => {
//     if (value == null || value === "") {
//       return "0.00";
//     }

//     const numericValue = parseFloat(value);
//     if (!isNaN(numericValue)) {
//       if (numericValue >= 1e9) {
//         return `${(numericValue / 1e9).toFixed(2)}B`;
//       } else if (numericValue >= 1e6) {
//         return `${(numericValue / 1e6).toFixed(2)}M`;
//       } else if (numericValue >= 5e5) {
//         return `${(numericValue / 1e6).toFixed(1)}M`;
//       }
//       return numericValue.toLocaleString(undefined, {
//         maximumFractionDigits: 2,
//       });
//     }
//     return "0.00";
//   };

//   const formatVolume = (volume) => {
//     if (volume >= 1_000_000_000) {
//       return `${(volume / 1_000_000_000).toFixed(1)}B`;
//     } else if (volume >= 1_000_000) {
//       return `${(volume / 1_000_000).toFixed(1)}M`;
//     } else if (volume >= 1_000) {
//       return `${(volume / 1_000).toFixed(1)}K`;
//     }
//     return volume.toString();
//   };

//   // Define sortable columns
//   const sortableColumns = [
//     "Market Cap",
//     "LAST PRICE",
//     "INTRADAY %",
//     "VOLUME",
//     "YTD %",
//     "WEEK 52 LOW",
//     "WEEK 52 HIGH",
//   ];

//   const handleFollowClick = async (e, ticker) => {
//     e.stopPropagation();

//     try {
//       const response = await axiosPrivate.get(
//         "https://web-production-d96b.up.railway.app/api/followed-stocks/"
//       );

//       if (!response.data) {
//         navigate("/login");
//         return;
//       }

//       const isCurrentlyFollowed = response.data.some(
//         (stock) => stock.stock_ticker === ticker
//       );
//       const followedStock = response.data.find(
//         (stock) => stock.stock_ticker === ticker
//       );

//       if (isCurrentlyFollowed) {
//         await axiosPrivate.delete(
//           `https://web-production-d96b.up.railway.app/api/followed-stocks/${followedStock.id}/`
//         );
//         setLocalFollowedStocks((prev) =>
//           prev.filter((stock) => stock.stock_ticker !== ticker)
//         );
//       } else {
//         const followResponse = await axiosPrivate.post(
//           "https://web-production-d96b.up.railway.app/api/followed-stocks/",
//           { stock_ticker: ticker }
//         );
//         setLocalFollowedStocks((prev) => [
//           ...prev,
//           { stock_ticker: ticker, id: followResponse.data.id },
//         ]);
//       }

//       handleFollowToggle(ticker);
//     } catch (err) {
//       if (err?.response?.status === 401) {
//         navigate("/login");
//       }
//       console.error("Error toggling follow status:", err);
//     }
//   };

//   const handleRowClick = (ticker) => {
//     navigate(`/stock-details/${ticker}`);
//   };

//   return (
//     <div className="overflow-x-auto">
//       <table className="w-full min-w-[600px] bg-white border rounded-md">
//         <thead className="text-date/50 font-bold border-b border-date/10">
//           <tr>
//             {[
//               "STOCK TYPE",
//               "COMPANY NAME",
//               "TICKER",
//               "Exchange",
//               "Domiciled",
//               "Mine Location",
//               "Market Cap",
//               "LAST PRICE",
//               "INTRADAY %",
//               "VOLUME",
//               "YTD %",
//               "WEEK 52 LOW",
//               "WEEK 52 HIGH",
//               "ACTION",
//             ].map((header) => (
//               <th
//                 key={header}
//                 className={`bg-green/0 px-4 py-[15px] text-left text-[11px] font-semibold uppercase tracking-wider whitespace-nowrap overflow-hidden text-ellipsis max-w-[150px] ${
//                   sortableColumns.includes(header)
//                     ? "cursor-pointer hover:bg-gray-100"
//                     : ""
//                 }`}
//                 onClick={() =>
//                   sortableColumns.includes(header) &&
//                   onSort(header.replace(/\s+/g, "_").toLowerCase())
//                 }
//               >
//                 <span className="inline-block max-w-full truncate">
//                   {header}
//                   {sortableColumns.includes(header) && (
//                     <span className="ml-2 text-lightgray text-xs">
//                       {sortColumn === header.replace(/\s+/g, "_").toLowerCase()
//                         ? sortDirection === "asc"
//                           ? "▲"
//                           : "▼"
//                         : "↕"}
//                     </span>
//                   )}
//                 </span>
//               </th>
//             ))}
//           </tr>
//         </thead>
//         <tbody className="bg-bg text-lightgray">
//           {/* Rest of the existing table body code remains the same */}
//           {Array.isArray(displayedData) && displayedData.length > 0 ? (
//             displayedData.map((stock, index) => (
//               <tr
//                 key={index}
//                 onClick={() => handleRowClick(stock.ticker)}
//                 className="hover:bg-green/10 border-b border-date/10 text-[13px] cursor-pointer"
//               >
//                 <td className="px-4 py-[18px] whitespace-nowrap truncate">
//                   {stock.stock_type === "Junior/Exploration Companies"
//                     ? "Jr Explo"
//                     : stock.stock_type}
//                 </td>
//                 <td className="px-4 py-[18px] ">{stock.company_name}</td>
//                 <td className="px-4 py-[18px] font-semibold">{stock.ticker}</td>
//                 <td className="px-4 py-[18px]">{stock.stock_exchange}</td>
//                 <td className="px-4 py-[18px]">{stock.domiciled}</td>
//                 <td className="px-4 py-[18px]">{stock.mine_location}</td>
//                 <td className="px-4 py-[18px]">
//                   {formatMarketCap(stock.marketcap)}
//                 </td>
//                 <td className="px-4 py-[18px]">
//                   {stock.stock_close == null || stock.stock_close === ""
//                     ? "0.00"
//                     : stock.stock_close.toFixed(2)}
//                 </td>

//                 <td
//                   className={`px-4 py-[18px] ${getColorClass(
//                     stock.intraday_percentage
//                   )}`}
//                 >
//                   {stock.intraday_percentage != null &&
//                   stock.intraday_percentage !== ""
//                     ? `${stock.intraday_percentage.toFixed(2)}%`
//                     : "0.00%"}
//                 </td>

//                 <td className="px-4 py-[18px]">
//                   {stock.volume != null && stock.volume !== ""
//                     ? formatVolume(stock.volume)
//                     : "0.00"}
//                 </td>

//                 <td className={`px-4 py-[18px] ${getColorClass(stock.ytd)}`}>
//                   {stock.ytd != null && stock.ytd !== ""
//                     ? `${stock.ytd.toFixed(2)}%`
//                     : "0.00%"}
//                 </td>

//                 <td className="px-4 py-[18px]">
//                   {stock.week_52_low != null && stock.week_52_low !== ""
//                     ? stock.week_52_low.toFixed(2)
//                     : "0.00"}
//                 </td>

//                 <td className="px-4 py-[18px]">
//                   {stock.week_52_high != null && stock.week_52_high !== ""
//                     ? stock.week_52_high.toFixed(2)
//                     : "0.00"}
//                 </td>
//                 <td className="px-4 py-[18px]">
//                   <button
//                     onClick={(e) => handleFollowClick(e, stock.ticker)}
//                     className={`px-3 py-1 rounded-md text-sm font-medium ${
//                       localFollowedStocks?.some(
//                         (s) => s.stock_ticker === stock.ticker
//                       )
//                         ? "bg-green hover:bg-green2 text-white"
//                         : "bg-gray-200 hover:bg-gray-300 text-gray-700"
//                     }`}
//                   >
//                     {localFollowedStocks?.some(
//                       (s) => s.stock_ticker === stock.ticker
//                     )
//                       ? "Following"
//                       : "Follow"}
//                   </button>
//                 </td>
//               </tr>
//             ))
//           ) : (
//             <tr>
//               <td colSpan="16" className="text-center text-gray-300 py-[18px]">
//                 No data available.
//               </td>
//             </tr>
//           )}
//         </tbody>
//       </table>
//     </div>
//   );
// };

// export default InvestmentsStocksTable;
