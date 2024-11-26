// import React, { useState, useEffect } from "react";
// import DashboardStocksScreenerTableFilters from "./DashboardStocksScreenerTableFilters";
// import Pagination from "./InvestmentsStockListPagination";

// const DashboardStocksScreenerTable = ({
//   followedStocks,
//   handleFollowToggle,
//   onDataLoad,
// }) => {
//   const [displayedData, setDisplayedData] = useState([]);
//   const [filteredData, setFilteredData] = useState([]);
//   const [selectedMarketCap, setSelectedMarketCap] = useState("");
//   const [selectedCountry, setSelectedCountry] = useState("");
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [currentPage, setCurrentPage] = useState(1);
//   const [itemsPerPage] = useState(10);

//   const apiUrl =
//     "https://web-production-d96b.up.railway.app/api/uranium-stocks/latest/";

//   const marketCapOptions = [
//     { label: "All", value: "" },
//     { label: "Below 1M", value: "below1M" },
//     { label: "1M to 10M", value: "1to10M" },
//     { label: "Above 10M", value: "above10M" },
//   ];

//   const countryOptions = [
//     { label: "All", value: "" },
//     { label: "Canada", value: "Canada" },
//     { label: "Australia", value: "Australia" },
//   ];

//   const formatMarketCap = (value) => {
//     const numericValue = parseFloat(value);
//     if (!isNaN(numericValue)) {
//       if (numericValue >= 1e9) return `${(numericValue / 1e9).toFixed(2)}B`;
//       if (numericValue >= 1e6) return `${(numericValue / 1e6).toFixed(2)}M`;
//       if (numericValue >= 5e5) return `${(numericValue / 1e6).toFixed(1)}M`;
//       return numericValue.toLocaleString(undefined, {
//         maximumFractionDigits: 0,
//       });
//     }
//     return "N/A";
//   };

//   // Fetch main stock data
//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         const response = await fetch(apiUrl);
//         if (!response.ok) throw new Error("Failed to fetch data");
//         const data = await response.json();
//         setDisplayedData(data);
//         setFilteredData(data);
//         onDataLoad(data);
//         setLoading(false);
//       } catch (err) {
//         setError(err.message);
//         setLoading(false);
//       }
//     };
//     fetchData();
//   }, [onDataLoad]);

//   useEffect(() => {
//     let filtered = [...displayedData];

//     if (selectedMarketCap) {
//       filtered = filtered.filter((stock) => {
//         const numericCap = parseFloat(stock.marketcap || 0);
//         switch (selectedMarketCap) {
//           case "below1M":
//             return numericCap < 1e6;
//           case "1to10M":
//             return numericCap >= 1e6 && numericCap <= 10e6;
//           case "above10M":
//             return numericCap > 10e6;
//           default:
//             return true;
//         }
//       });
//     }

//     if (selectedCountry) {
//       filtered = filtered.filter(
//         (stock) =>
//           stock.country_name?.toLowerCase() === selectedCountry.toLowerCase()
//       );
//     }

//     setFilteredData(filtered);
//   }, [selectedMarketCap, selectedCountry, displayedData]);

//   if (loading) return <div className="text-center py-4">Loading...</div>;
//   if (error)
//     return <div className="text-center text-red-500 py-4">{error}</div>;

//   const totalPages = Math.ceil(filteredData.length / itemsPerPage);
//   const startIndex = (currentPage - 1) * itemsPerPage;
//   const endIndex = startIndex + itemsPerPage;
//   const pageData = filteredData.slice(startIndex, endIndex);

//   return (
//     <div className="overflow-x-auto ">
//       <table className="w-full min-w-[600px] bg-white border rounded-md">
//         <thead className="text-date/50 font-bold border-b border-date/10">
//           <tr>
//             <th className=" px-4 py-[15px] text-left text-[11px] font-semibold uppercase tracking-wider">
//               SYMBOL
//             </th>
//             <th className=" px-4 py-[15px] text-left text-[11px] font-semibold uppercase tracking-wider">
//               NAME
//             </th>
//             <th className=" px-4 py-[15px] text-left text-[11px] font-semibold uppercase tracking-wider relative">
//               <DashboardStocksScreenerTableFilters
//                 label="Country"
//                 options={countryOptions}
//                 selectedValue={selectedCountry}
//                 onChange={setSelectedCountry}
//               />
//             </th>
//             <th className=" px-4 py-[15px] text-left text-[11px] font-semibold uppercase tracking-wider">
//               CURRENT PRICE
//             </th>
//             <th className=" px-4 py-[15px] text-left text-[11px] font-semibold uppercase tracking-wider">
//               LAST PRICE
//             </th>
//             <th className=" px-4 py-[15px] text-left text-[11px] font-semibold uppercase tracking-wider">
//               VOLUME
//             </th>
//             <th className=" px-4 py-[15px] text-left text-[11px] font-semibold uppercase tracking-wider relative">
//               <DashboardStocksScreenerTableFilters
//                 label="Market Cap"
//                 options={marketCapOptions} // Array of {label, value}
//                 selectedValue={selectedMarketCap}
//                 onChange={setSelectedMarketCap}
//               />
//             </th>
//             <th className=" px-4 py-[15px] text-left text-[11px] font-semibold uppercase tracking-wider">
//               ACTION
//             </th>
//           </tr>
//         </thead>
//         <tbody className="bg-bg text-lightgray">
//           {pageData.map((stock, index) => (
//             <tr
//               key={index}
//               className="hover:bg-green/10 border-b border-date/10 text-[13px]"
//             >
//               <td className="px-4 py-[18px] font-semibold">
//                 {stock.symbols || "N/A"}
//               </td>
//               <td className="px-4 py-[18px]">{stock.name || "N/A"}</td>
//               <td className="px-4 py-[18px]">{stock.country_name || "N/A"}</td>
//               <td className="px-4 py-[18px]">{stock.current_price || "N/A"}</td>
//               <td className="px-4 py-[18px]">{stock.last_price || "N/A"}</td>
//               <td className="px-4 py-[18px]">
//                 {stock.volume
//                   ? parseFloat(stock.volume).toLocaleString()
//                   : "N/A"}
//               </td>
//               <td className="px-4 py-[18px]">
//                 {formatMarketCap(stock.marketcap)}
//               </td>
//               <td className="px-4 py-[18px]">
//                 <button
//                   onClick={() => handleFollowToggle(stock.symbols)}
//                   className={`px-3 py-1 rounded-md text-sm font-medium ${
//                     followedStocks.some((s) => s.stock_ticker === stock.symbols)
//                       ? "bg-green hover:bg-green2"
//                       : "bg-gray-200 hover:bg-gray-300"
//                   }`}
//                 >
//                   <span
//                     className={
//                       followedStocks.some(
//                         (s) => s.stock_ticker === stock.symbols
//                       )
//                         ? "text-white"
//                         : "text-gray-700"
//                     }
//                   >
//                     {followedStocks.some(
//                       (s) => s.stock_ticker === stock.symbols
//                     )
//                       ? "Following"
//                       : "Follow"}
//                   </span>
//                 </button>
//               </td>
//             </tr>
//           ))}
//         </tbody>
//       </table>

//       <Pagination
//         currentPage={currentPage}
//         totalPages={totalPages}
//         onPageChange={setCurrentPage}
//       />
//     </div>
//   );
// };

// export default DashboardStocksScreenerTable;

// import React, { useState, useEffect } from "react";
// import { useNavigate } from "react-router-dom";
// import DashboardStocksScreenerTableFilters from "./DashboardStocksScreenerTableFilters";
// import Pagination from "./InvestmentsStockListPagination";

// const DashboardStocksScreenerTable = ({
//   followedStocks,
//   handleFollowToggle,
//   onDataLoad,
// }) => {
//   const [displayedData, setDisplayedData] = useState([]);
//   const [filteredData, setFilteredData] = useState([]);
//   const [selectedMarketCap, setSelectedMarketCap] = useState("");
//   const [selectedCountry, setSelectedCountry] = useState("");
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [currentPage, setCurrentPage] = useState(1);
//   const [itemsPerPage] = useState(10);
//   const navigate = useNavigate(); // React Router's navigation hook

//   const apiUrl =
//     "https://web-production-d96b.up.railway.app/api/uranium-stocks/latest/";

//   const marketCapOptions = [
//     { label: "All", value: "" },
//     { label: "Below 1M", value: "below1M" },
//     { label: "1M to 10M", value: "1to10M" },
//     { label: "Above 10M", value: "above10M" },
//   ];

//   const countryOptions = [
//     { label: "All", value: "" },
//     { label: "Canada", value: "Canada" },
//     { label: "Australia", value: "Australia" },
//   ];

//   const formatMarketCap = (value) => {
//     const numericValue = parseFloat(value);
//     if (!isNaN(numericValue)) {
//       if (numericValue >= 1e9) return `${(numericValue / 1e9).toFixed(2)}B`;
//       if (numericValue >= 1e6) return `${(numericValue / 1e6).toFixed(2)}M`;
//       if (numericValue >= 5e5) return `${(numericValue / 1e6).toFixed(1)}M`;
//       return numericValue.toLocaleString(undefined, {
//         maximumFractionDigits: 0,
//       });
//     }
//     return "N/A";
//   };

//   // Fetch main stock data
//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         const response = await fetch(apiUrl);
//         if (!response.ok) throw new Error("Failed to fetch data");
//         const data = await response.json();
//         setDisplayedData(data);
//         setFilteredData(data);
//         onDataLoad(data);
//         setLoading(false);
//       } catch (err) {
//         setError(err.message);
//         setLoading(false);
//       }
//     };
//     fetchData();
//   }, [onDataLoad]);

//   useEffect(() => {
//     let filtered = [...displayedData];

//     if (selectedMarketCap) {
//       filtered = filtered.filter((stock) => {
//         const numericCap = parseFloat(stock.marketcap || 0);
//         switch (selectedMarketCap) {
//           case "below1M":
//             return numericCap < 1e6;
//           case "1to10M":
//             return numericCap >= 1e6 && numericCap <= 10e6;
//           case "above10M":
//             return numericCap > 10e6;
//           default:
//             return true;
//         }
//       });
//     }

//     if (selectedCountry) {
//       filtered = filtered.filter(
//         (stock) =>
//           stock.country_name?.toLowerCase() === selectedCountry.toLowerCase()
//       );
//     }

//     setFilteredData(filtered);
//   }, [selectedMarketCap, selectedCountry, displayedData]);

//   if (loading) return <div className="text-center py-4">Loading...</div>;
//   if (error)
//     return <div className="text-center text-red-500 py-4">{error}</div>;

//   const totalPages = Math.ceil(filteredData.length / itemsPerPage);
//   const startIndex = (currentPage - 1) * itemsPerPage;
//   const endIndex = startIndex + itemsPerPage;
//   const pageData = filteredData.slice(startIndex, endIndex);

//   const handleRowClick = (stockTicker) => {
//     navigate(`/stock-details/${stockTicker}`); // Redirect to the stock details page
//   };

//   return (
//     <div className="overflow-x-auto">
//       <table className="w-full min-w-[600px] bg-white border rounded-md">
//         <thead className="text-date/50 font-bold border-b border-date/10">
//           <tr>
//             <th className="px-4 py-[15px] text-left text-[11px] font-semibold uppercase tracking-wider">
//               SYMBOL
//             </th>
//             <th className="px-4 py-[15px] text-left text-[11px] font-semibold uppercase tracking-wider">
//               NAME
//             </th>
//             <th className="px-4 py-[15px] text-left text-[11px] font-semibold uppercase tracking-wider relative">
//               <DashboardStocksScreenerTableFilters
//                 label="Country"
//                 options={countryOptions}
//                 selectedValue={selectedCountry}
//                 onChange={setSelectedCountry}
//               />
//             </th>
//             <th className="px-4 py-[15px] text-left text-[11px] font-semibold uppercase tracking-wider">
//               CURRENT PRICE
//             </th>
//             <th className="px-4 py-[15px] text-left text-[11px] font-semibold uppercase tracking-wider">
//               LAST PRICE
//             </th>
//             <th className="px-4 py-[15px] text-left text-[11px] font-semibold uppercase tracking-wider">
//               VOLUME
//             </th>
//             <th className="px-4 py-[15px] text-left text-[11px] font-semibold uppercase tracking-wider relative">
//               <DashboardStocksScreenerTableFilters
//                 label="Market Cap"
//                 options={marketCapOptions}
//                 selectedValue={selectedMarketCap}
//                 onChange={setSelectedMarketCap}
//               />
//             </th>
//           </tr>
//         </thead>
//         <tbody className="bg-bg text-lightgray">
//           {pageData.map((stock, index) => (
//             <tr
//               key={index}
//               onClick={() => handleRowClick(stock.symbols)}
//               className="hover:bg-green/10 border-b border-date/10 text-[13px] cursor-pointer"
//             >
//               <td className="px-4 py-[18px] font-semibold">
//                 {stock.symbols || "N/A"}
//               </td>
//               <td className="px-4 py-[18px]">{stock.name || "N/A"}</td>
//               <td className="px-4 py-[18px]">{stock.country_name || "N/A"}</td>
//               <td className="px-4 py-[18px]">{stock.current_price || "N/A"}</td>
//               <td className="px-4 py-[18px]">{stock.last_price || "N/A"}</td>
//               <td className="px-4 py-[18px]">
//                 {stock.volume
//                   ? parseFloat(stock.volume).toLocaleString()
//                   : "N/A"}
//               </td>
//               <td className="px-4 py-[18px]">
//                 {formatMarketCap(stock.marketcap)}
//               </td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//       <Pagination
//         currentPage={currentPage}
//         totalPages={totalPages}
//         onPageChange={setCurrentPage}
//       />
//     </div>
//   );
// };

// export default DashboardStocksScreenerTable;

// import React, { useState, useEffect } from "react";
// import { useNavigate } from "react-router-dom";
// import DashboardStocksScreenerTableFilters from "./DashboardStocksScreenerTableFilters";
// import Pagination from "./InvestmentsStockListPagination";

// const DashboardStocksScreenerTable = ({
//   followedStocks,
//   handleFollowToggle,
//   onDataLoad,
// }) => {
//   const [displayedData, setDisplayedData] = useState([]);
//   const [filteredData, setFilteredData] = useState([]);
//   const [selectedMarketCap, setSelectedMarketCap] = useState("");
//   const [selectedCountry, setSelectedCountry] = useState("");
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [currentPage, setCurrentPage] = useState(1);
//   const [itemsPerPage] = useState(10);
//   const navigate = useNavigate(); // React Router's navigation hook

//   const apiUrl =
//     "https://web-production-d96b.up.railway.app/api/uranium-stocks/latest/";

//   const marketCapOptions = [
//     { label: "All", value: "" },
//     { label: "Below 1M", value: "below1M" },
//     { label: "1M to 10M", value: "1to10M" },
//     { label: "Above 10M", value: "above10M" },
//   ];

//   const countryOptions = [
//     { label: "All", value: "" },
//     { label: "Canada", value: "Canada" },
//     { label: "Australia", value: "Australia" },
//   ];

//   const formatMarketCap = (value) => {
//     const numericValue = parseFloat(value);
//     if (!isNaN(numericValue)) {
//       if (numericValue >= 1e9) return `${(numericValue / 1e9).toFixed(2)}B`;
//       if (numericValue >= 1e6) return `${(numericValue / 1e6).toFixed(2)}M`;
//       if (numericValue >= 5e5) return `${(numericValue / 1e6).toFixed(1)}M`;
//       return numericValue.toLocaleString(undefined, {
//         maximumFractionDigits: 0,
//       });
//     }
//     return "N/A";
//   };

//   // Fetch main stock data
//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         const response = await fetch(apiUrl);
//         if (!response.ok) throw new Error("Failed to fetch data");
//         const data = await response.json();
//         setDisplayedData(data);
//         setFilteredData(data);
//         onDataLoad(data);
//         setLoading(false);
//       } catch (err) {
//         setError(err.message);
//         setLoading(false);
//       }
//     };
//     fetchData();
//   }, [onDataLoad]);

//   useEffect(() => {
//     let filtered = [...displayedData];

//     if (selectedMarketCap) {
//       filtered = filtered.filter((stock) => {
//         const numericCap = parseFloat(stock.marketcap || 0);
//         switch (selectedMarketCap) {
//           case "below1M":
//             return numericCap < 1e6;
//           case "1to10M":
//             return numericCap >= 1e6 && numericCap <= 10e6;
//           case "above10M":
//             return numericCap > 10e6;
//           default:
//             return true;
//         }
//       });
//     }

//     if (selectedCountry) {
//       filtered = filtered.filter(
//         (stock) =>
//           stock.country_name?.toLowerCase() === selectedCountry.toLowerCase()
//       );
//     }

//     setFilteredData(filtered);
//   }, [selectedMarketCap, selectedCountry, displayedData]);

//   if (loading) return <div className="text-center py-4">Loading...</div>;
//   if (error)
//     return <div className="text-center text-red-500 py-4">{error}</div>;

//   const totalPages = Math.ceil(filteredData.length / itemsPerPage);
//   const startIndex = (currentPage - 1) * itemsPerPage;
//   const endIndex = startIndex + itemsPerPage;
//   const pageData = filteredData.slice(startIndex, endIndex);

//   const handleRowClick = (stockTicker) => {
//     navigate(`/stock-details/${stockTicker}`); // Redirect to the stock details page
//   };

//   return (
//     <div className="overflow-x-auto">
//       <table className="w-full min-w-[600px] bg-white border rounded-md">
//         <thead className="text-date/50 font-bold border-b border-date/10">
//           <tr>
//             <th className="px-4 py-[15px] text-left text-[11px] font-semibold uppercase tracking-wider">
//               SYMBOL
//             </th>
//             <th className="px-4 py-[15px] text-left text-[11px] font-semibold uppercase tracking-wider">
//               NAME
//             </th>
//             <th className="px-4 py-[15px] text-left text-[11px] font-semibold uppercase tracking-wider relative">
//               <DashboardStocksScreenerTableFilters
//                 label="Country"
//                 options={countryOptions}
//                 selectedValue={selectedCountry}
//                 onChange={setSelectedCountry}
//               />
//             </th>
//             <th className="px-4 py-[15px] text-left text-[11px] font-semibold uppercase tracking-wider">
//               CURRENT PRICE
//             </th>
//             <th className=" px-4 py-[15px] text-left text-[11px] font-semibold uppercase tracking-wider">
//               LAST PRICE
//             </th>
//             <th className=" px-4 py-[15px] text-left text-[11px] font-semibold uppercase tracking-wider">
//               VOLUME
//             </th>
//             <th className=" px-4 py-[15px] text-left text-[11px] font-semibold uppercase tracking-wider relative">
//               <DashboardStocksScreenerTableFilters
//                 label="Market Cap"
//                 options={marketCapOptions} // Array of {label, value}
//                 selectedValue={selectedMarketCap}
//                 onChange={setSelectedMarketCap}
//               />
//             </th>
//             <th className=" px-4 py-[15px] text-left text-[11px] font-semibold uppercase tracking-wider">
//               ACTION
//             </th>
//           </tr>
//         </thead>
//         <tbody className="bg-bg text-lightgray">
//           {pageData.map((stock, index) => (
//             <tr
//               key={index}
//               onClick={() => handleRowClick(stock.symbols)}
//               className="hover:bg-green/10 border-b border-date/10 text-[13px] cursor-pointer"
//             >
//               <td className="px-4 py-[18px] font-semibold">
//                 {stock.symbols || "N/A"}
//               </td>
//               <td className="px-4 py-[18px]">{stock.name || "N/A"}</td>
//               <td className="px-4 py-[18px]">{stock.country_name || "N/A"}</td>
//               <td className="px-4 py-[18px]">{stock.current_price || "N/A"}</td>
//               <td className="px-4 py-[18px]">{stock.last_price || "N/A"}</td>
//               <td className="px-4 py-[18px]">
//                 {stock.volume
//                   ? parseFloat(stock.volume).toLocaleString()
//                   : "N/A"}
//               </td>
//               <td className="px-4 py-[18px]">
//                 {formatMarketCap(stock.marketcap)}
//               </td>
//               <td className="px-4 py-[18px]">
//                 <button
//                   onClick={(e) => {
//                     e.stopPropagation(); // Prevent the row click event from firing
//                     handleFollowToggle(stock.symbols);
//                   }}
//                   className={`px-3 py-1 rounded-md text-sm font-medium ${
//                     followedStocks.some((s) => s.stock_ticker === stock.symbols)
//                       ? "bg-green hover:bg-green2"
//                       : "bg-gray-200 hover:bg-gray-300"
//                   }`}
//                 >
//                   <span
//                     className={
//                       followedStocks.some(
//                         (s) => s.stock_ticker === stock.symbols
//                       )
//                         ? "text-white"
//                         : "text-gray-700"
//                     }
//                   >
//                     {followedStocks.some(
//                       (s) => s.stock_ticker === stock.symbols
//                     )
//                       ? "Following"
//                       : "Follow"}
//                   </span>
//                 </button>
//               </td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//       <Pagination
//         currentPage={currentPage}
//         totalPages={totalPages}
//         onPageChange={setCurrentPage}
//       />
//     </div>
//   );
// };

// export default DashboardStocksScreenerTable;

import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import DashboardStocksScreenerTableFilters from "./DashboardStocksScreenerTableFilters";
import Pagination from "./InvestmentsStockListPagination";

const DashboardStocksScreenerTable = ({
  followedStocks,
  handleFollowToggle,
  onDataLoad,
}) => {
  const [displayedData, setDisplayedData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [selectedMarketCap, setSelectedMarketCap] = useState("");
  const [selectedCountry, setSelectedCountry] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(10);
  const navigate = useNavigate();

  const apiUrl =
    "https://web-production-d96b.up.railway.app/api/uranium-stocks/latest/";

  const marketCapOptions = [
    { label: "All", value: "" },
    { label: "Below 1M", value: "below1M" },
    { label: "1M to 10M", value: "1to10M" },
    { label: "Above 10M", value: "above10M" },
  ];

  const countryOptions = [
    { label: "All", value: "" },
    { label: "Canada", value: "Canada" },
    { label: "Australia", value: "Australia" },
  ];

  const formatMarketCap = (value) => {
    const numericValue = parseFloat(value);
    if (!isNaN(numericValue)) {
      if (numericValue >= 1e9) return `${(numericValue / 1e9).toFixed(2)}B`;
      if (numericValue >= 1e6) return `${(numericValue / 1e6).toFixed(2)}M`;
      if (numericValue >= 5e5) return `${(numericValue / 1e6).toFixed(1)}M`;
      return numericValue.toLocaleString(undefined, {
        maximumFractionDigits: 0,
      });
    }
    return "N/A";
  };
  // Utility function to format volume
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

  // Fetch main stock data
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(apiUrl);
        if (!response.ok) throw new Error("Failed to fetch data");
        const data = await response.json();
        setDisplayedData(data);
        setFilteredData(data);
        onDataLoad(data);
        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };
    fetchData();
  }, [onDataLoad]);

  // Combined filtering and search effect
  useEffect(() => {
    let filtered = [...displayedData];

    // Search filter
    if (searchTerm) {
      const searchTermLower = searchTerm.toLowerCase();
      filtered = filtered.filter(
        (stock) =>
          stock.symbols?.toLowerCase().includes(searchTermLower) ||
          stock.name?.toLowerCase().includes(searchTermLower) ||
          stock.country_name?.toLowerCase().includes(searchTermLower)
      );
    }

    // Market Cap filter
    if (selectedMarketCap) {
      filtered = filtered.filter((stock) => {
        const numericCap = parseFloat(stock.marketcap || 0);
        switch (selectedMarketCap) {
          case "below1M":
            return numericCap < 1e6;
          case "1to10M":
            return numericCap >= 1e6 && numericCap <= 10e6;
          case "above10M":
            return numericCap > 10e6;
          default:
            return true;
        }
      });
    }

    // Country filter
    if (selectedCountry) {
      filtered = filtered.filter(
        (stock) =>
          stock.country_name?.toLowerCase() === selectedCountry.toLowerCase()
      );
    }

    setFilteredData(filtered);
    setCurrentPage(1); // Reset to first page when filters change
  }, [searchTerm, selectedMarketCap, selectedCountry, displayedData]);

  if (loading) return <div className="text-center py-4">Loading...</div>;
  if (error)
    return <div className="text-center text-red-500 py-4">{error}</div>;

  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const pageData = filteredData.slice(startIndex, endIndex);

  const handleRowClick = (stockTicker) => {
    navigate(`/stock-details/${stockTicker}`);
  };

  return (
    <div>
      {/* Search Bar */}
      <div className="mb-4 ">
        <input
          type="text"
          placeholder="Search by Symbol, Name, or Country"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-96 px-3 py-2 border rounded-sm focus:outline-none focus:ring-1 focus:ring-green placeholder:text-date/50 placeholder:text-sm"
        />
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[600px] bg-white border rounded-md">
          <thead className="text-date/50 font-bold border-b border-date/10">
            <tr>
              <th className="px-4 py-[15px] text-left text-[11px] font-semibold uppercase tracking-wider">
                SYMBOL
              </th>
              <th className="px-4 py-[15px] text-left text-[11px] font-semibold uppercase tracking-wider">
                NAME
              </th>
              <th className="px-4 py-[15px] text-left text-[11px] font-semibold uppercase tracking-wider relative">
                <DashboardStocksScreenerTableFilters
                  label="Country"
                  options={countryOptions}
                  selectedValue={selectedCountry}
                  onChange={setSelectedCountry}
                />
              </th>
              <th className="px-4 py-[15px] text-left text-[11px] font-semibold uppercase tracking-wider">
                CURRENT PRICE
              </th>
              <th className=" px-4 py-[15px] text-left text-[11px] font-semibold uppercase tracking-wider">
                LAST PRICE
              </th>
              <th className=" px-4 py-[15px] text-left text-[11px] font-semibold uppercase tracking-wider">
                VOLUME
              </th>
              <th className=" px-4 py-[15px] text-left text-[11px] font-semibold uppercase tracking-wider relative">
                <DashboardStocksScreenerTableFilters
                  label="Market Cap"
                  options={marketCapOptions}
                  selectedValue={selectedMarketCap}
                  onChange={setSelectedMarketCap}
                />
              </th>
              <th className=" px-4 py-[15px] text-left text-[11px] font-semibold uppercase tracking-wider">
                ACTION
              </th>
            </tr>
          </thead>
          <tbody className="bg-bg text-lightgray">
            {pageData.length > 0 ? (
              pageData.map((stock, index) => (
                <tr
                  key={index}
                  onClick={() => handleRowClick(stock.symbols)}
                  className="hover:bg-green/10 border-b border-date/10 text-[13px] cursor-pointer"
                >
                  <td className="px-4 py-[18px] font-semibold">
                    {stock.symbols || "N/A"}
                  </td>
                  <td className="px-4 py-[18px]">{stock.name || "N/A"}</td>
                  <td className="px-4 py-[18px]">
                    {stock.country_name || "N/A"}
                  </td>
                  <td className="px-4 py-[18px]">
                    {stock.current_price || "N/A"}
                  </td>
                  <td className="px-4 py-[18px]">
                    {stock.last_price || "N/A"}
                  </td>
                  <td className="px-4 py-[18px]">
                    {stock.volume ? formatVolume(stock.volume) : "N/A"}
                  </td>

                  <td className="px-4 py-[18px]">
                    {formatMarketCap(stock.marketcap)}
                  </td>
                  <td className="px-4 py-[18px]">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleFollowToggle(stock.symbols);
                      }}
                      className={`px-3 py-1 rounded-md text-sm font-medium ${
                        followedStocks.some(
                          (s) => s.stock_ticker === stock.symbols
                        )
                          ? "bg-green hover:bg-green2"
                          : "bg-gray-200 hover:bg-gray-300"
                      }`}
                    >
                      <span
                        className={
                          followedStocks.some(
                            (s) => s.stock_ticker === stock.symbols
                          )
                            ? "text-white"
                            : "text-gray-700"
                        }
                      >
                        {followedStocks.some(
                          (s) => s.stock_ticker === stock.symbols
                        )
                          ? "Following"
                          : "Follow"}
                      </span>
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="8" className="text-center py-4 text-date/50 ">
                  No stocks found
                </td>
              </tr>
            )}
          </tbody>
        </table>
        {pageData.length > 0 && (
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        )}
      </div>
    </div>
  );
};

export default DashboardStocksScreenerTable;
