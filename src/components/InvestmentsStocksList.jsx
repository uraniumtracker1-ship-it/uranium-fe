// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import Pagination from "./InvestmentsStockListPagination";
// import StockFilters from "./InvestmentsStocksTableFilters";
// import InvestmentsStocksTable from "./InvestmentsStocksTable";
// import useStockFilterHandlers from "./StockFilterHandlers";
// import useAxiosPrivate from "../hooks/useAxiosPrivate"; // Import useAxiosPrivate
// const PAGE_SIZE = 15;

// const followApiUrl =
//   "https://web-production-d96b.up.railway.app/api/followed-stocks/";

// const InvestmentsStocksList = () => {
//   const axiosPrivate = useAxiosPrivate();
//   const [stocksInvestmentsTable, setStocksInvestmentsTable] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [followedStocks, setFollowedStocks] = useState([]);
//   const [wishlistLoading, setWishlistLoading] = useState(true);

//   const {
//     filteredByAllCriteria,
//     currentPage,
//     setCurrentPage,
//     selectedTypes,
//     selectedExchanges,
//     selectedCountries,
//     selectedMineCountries,
//     selectedMarketCap,
//     selectedYTD,
//     urnmFilter,
//     urnjFilter,
//     uraFilter,
//     geigerFilter,
//     handleTypeChange,
//     handleExchangeChange,
//     handleCountryChange,
//     handleMineLocationChange,
//     handleMarketCapChange,
//     handleYTDChange,
//     handleUrnmFilterChange,
//     handleUrnjFilterChange,
//     handleUraFilterChange,
//     handleGeigerFilterChange,
//   } = useStockFilterHandlers(stocksInvestmentsTable);

//   const totalPages = Math.ceil(filteredByAllCriteria.length / PAGE_SIZE);
//   const displayedData = filteredByAllCriteria.slice(
//     (currentPage - 1) * PAGE_SIZE,
//     currentPage * PAGE_SIZE
//   );

//   const getColorClass = (value) => (value < 0 ? "text-red-500" : "text-green");

//   // Fetch stock data from the API
//   const fetchStocksData = async () => {
//     setLoading(true);
//     try {
//       const response = await axios.get(
//         "https://web-production-d96b.up.railway.app/api/investment-uranium-stocks/"
//       ); // Replace with your API URL
//       setStocksInvestmentsTable(response.data); // Assuming the data is in the correct format
//     } catch (err) {
//       setError(err);
//       console.error(
//         "Error fetching stock data: ",
//         err.response ? err.response.data : err.message
//       );
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Fetch followed stocks
//   const fetchFollowedStocks = async () => {
//     try {
//       const response = await axiosPrivate.get(followApiUrl);
//       setFollowedStocks(response.data);
//       setWishlistLoading(false);
//     } catch (err) {
//       console.error("Error fetching followed stocks:", err);
//       setWishlistLoading(false);
//     }
//   };

//   // Handle follow/unfollow
//   const handleFollowToggle = async (stockTicker) => {
//     try {
//       if (followedStocks.some((stock) => stock.stock_ticker === stockTicker)) {
//         // Unfollow
//         const stockToUnfollow = followedStocks.find(
//           (stock) => stock.stock_ticker === stockTicker
//         );
//         await axiosPrivate.delete(`${followApiUrl}${stockToUnfollow.id}/`);
//         setFollowedStocks((prev) =>
//           prev.filter((stock) => stock.stock_ticker !== stockTicker)
//         );
//       } else {
//         // Follow
//         const response = await axiosPrivate.post(followApiUrl, {
//           stock_ticker: stockTicker,
//         });
//         setFollowedStocks((prev) => [...prev, response.data]);
//       }
//     } catch (err) {
//       console.error("Error toggling follow status:", err);
//     }
//   };

//   useEffect(() => {
//     fetchStocksData();
//     fetchFollowedStocks();
//   }, []);

//   if (loading) {
//     return <div className="text-black1">Loading...</div>;
//   }

//   if (error) {
//     return (
//       <div className="text-black1">Error fetching data: {error.message}</div>
//     );
//   }

//   return (
//     <div
//       id="investment"
//       className="w-full bg-green/10 border border-date/20 p-2 py-4 md:p-8 rounded-lg mb-24"
//     >
//       <h2 className="flex items-center text-[1rem] md:text-[1.4rem] frank mb-6 font-semibold text-black1/90 capitalize">
//         Uranium Stock Universe
//       </h2>

//       {stocksInvestmentsTable.length === 0 ? (
//         <p className="text-black1/90">No investment stocks available.</p>
//       ) : (
//         <>
//           <StockFilters
//             selectedTypes={selectedTypes}
//             selectedExchanges={selectedExchanges}
//             selectedCountries={selectedCountries}
//             selectedMineCountries={selectedMineCountries}
//             selectedMarketCap={selectedMarketCap}
//             selectedYTD={selectedYTD}
//             urnmFilter={urnmFilter}
//             urnjFilter={urnjFilter}
//             uraFilter={uraFilter}
//             geigerFilter={geigerFilter}
//             handleTypeChange={handleTypeChange}
//             handleExchangeChange={handleExchangeChange}
//             handleCountryChange={handleCountryChange}
//             handleMineLocationChange={handleMineLocationChange}
//             handleMarketCapChange={handleMarketCapChange}
//             handleYTDChange={handleYTDChange}
//             handleUrnmFilterChange={handleUrnmFilterChange}
//             handleUrnjFilterChange={handleUrnjFilterChange}
//             handleUraFilterChange={handleUraFilterChange}
//             handleGeigerFilterChange={handleGeigerFilterChange}
//           />

//           <InvestmentsStocksTable
//             displayedData={displayedData}
//             getColorClass={getColorClass}
//             followedStocks={followedStocks}
//             handleFollowToggle={handleFollowToggle}
//           />

//           <Pagination
//             currentPage={currentPage}
//             totalPages={totalPages}
//             onPageChange={setCurrentPage}
//           />
//         </>
//       )}
//     </div>
//   );
// };

// export default InvestmentsStocksList;

import React, { useEffect, useState } from "react";
import axios from "axios";
import Pagination from "./InvestmentsStockListPagination";
import StockFilters from "./InvestmentsStocksTableFilters";
import InvestmentsStocksTable from "./InvestmentsStocksTable";
import useStockFilterHandlers from "./StockFilterHandlers";
import useAxiosPrivate from "../hooks/useAxiosPrivate"; // Import useAxiosPrivate
const PAGE_SIZE = 15;

const followApiUrl =
  "https://web-production-d96b.up.railway.app/api/followed-stocks/";

const InvestmentsStocksList = () => {
  const axiosPrivate = useAxiosPrivate();
  const [stocksInvestmentsTable, setStocksInvestmentsTable] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [followedStocks, setFollowedStocks] = useState([]);
  const [wishlistLoading, setWishlistLoading] = useState(true);
  const [sortColumn, setSortColumn] = useState(null);
  const [sortDirection, setSortDirection] = useState(null);

  const {
    filteredByAllCriteria,
    currentPage,
    setCurrentPage,
    selectedTypes,
    selectedExchanges,
    selectedCountries,
    selectedMineCountries,
    selectedMarketCap,
    selectedYTD,
    urnmFilter,
    urnjFilter,
    uraFilter,
    geigerFilter,
    handleTypeChange,
    handleExchangeChange,
    handleCountryChange,
    handleMineLocationChange,
    handleMarketCapChange,
    handleYTDChange,
    handleUrnmFilterChange,
    handleUrnjFilterChange,
    handleUraFilterChange,
    handleGeigerFilterChange,
  } = useStockFilterHandlers(stocksInvestmentsTable);

  const totalPages = Math.ceil(filteredByAllCriteria.length / PAGE_SIZE);
  // const displayedData = filteredByAllCriteria.slice(
  //   (currentPage - 1) * PAGE_SIZE,
  //   currentPage * PAGE_SIZE
  // );

  const getColorClass = (value) => (value < 0 ? "text-red-500" : "text-green");

  // Fetch stock data from the API
  const fetchStocksData = async () => {
    setLoading(true);
    try {
      const response = await axios.get(
        "https://web-production-d96b.up.railway.app/api/investment-uranium-stocks/"
      ); // Replace with your API URL
      setStocksInvestmentsTable(response.data); // Assuming the data is in the correct format
    } catch (err) {
      setError(err);
      console.error(
        "Error fetching stock data: ",
        err.response ? err.response.data : err.message
      );
    } finally {
      setLoading(false);
    }
  };
  // Sorting handler
  const handleSort = (column) => {
    if (sortColumn === column) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortColumn(column);
      setSortDirection("asc");
    }
    setCurrentPage(1); // Reset to first page when sorting
  };

  // Modify the filtering logic to include sorting
  const displayedData = filteredByAllCriteria
    .sort((a, b) => {
      if (!sortColumn) return 0;

      // Helper function to extract numeric value
      const extractValue = (value) => {
        return parseFloat(value) || 0;
      };

      let valueA, valueB;
      switch (sortColumn) {
        case "market_cap":
          valueA = extractValue(a.marketcap);
          valueB = extractValue(b.marketcap);
          break;
        case "last_price":
          valueA = extractValue(a.stock_close);
          valueB = extractValue(b.stock_close);
          break;
        case "intraday_%":
          valueA = extractValue(a.intraday_percentage);
          valueB = extractValue(b.intraday_percentage);
          break;
        case "volume":
          valueA = extractValue(a.volume);
          valueB = extractValue(b.volume);
          break;
        case "ytd_%":
          valueA = extractValue(a.ytd);
          valueB = extractValue(b.ytd);
          break;
        case "week_52_low":
          valueA = extractValue(a.week_52_low);
          valueB = extractValue(b.week_52_low);
          break;
        case "week_52_high":
          valueA = extractValue(a.week_52_high);
          valueB = extractValue(b.week_52_high);
          break;
        default:
          return 0;
      }

      return sortDirection === "asc" ? valueA - valueB : valueB - valueA;
    })
    .slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  // Fetch followed stocks
  const fetchFollowedStocks = async () => {
    try {
      const response = await axiosPrivate.get(followApiUrl);
      setFollowedStocks(response.data);
      setWishlistLoading(false);
    } catch (err) {
      console.error("Error fetching followed stocks:", err);
      setWishlistLoading(false);
    }
  };

  // Handle follow/unfollow
  const handleFollowToggle = async (stockTicker) => {
    try {
      if (followedStocks.some((stock) => stock.stock_ticker === stockTicker)) {
        // Unfollow
        const stockToUnfollow = followedStocks.find(
          (stock) => stock.stock_ticker === stockTicker
        );
        await axiosPrivate.delete(`${followApiUrl}${stockToUnfollow.id}/`);
        setFollowedStocks((prev) =>
          prev.filter((stock) => stock.stock_ticker !== stockTicker)
        );
      } else {
        // Follow
        const response = await axiosPrivate.post(followApiUrl, {
          stock_ticker: stockTicker,
        });
        setFollowedStocks((prev) => [...prev, response.data]);
      }
    } catch (err) {
      console.error("Error toggling follow status:", err);
    }
  };

  useEffect(() => {
    fetchStocksData();
    fetchFollowedStocks();
  }, []);

  if (loading) {
    return <div className="text-black1">Loading...</div>;
  }

  if (error) {
    return (
      <div className="text-black1">Error fetching data: {error.message}</div>
    );
  }

  return (
    <div
      id="investment"
      className="w-full bg-green/10 border border-date/20 p-2 py-4 md:p-8 rounded-lg mb-24"
    >
      <h2 className="flex items-center text-[1rem] md:text-[1.4rem] frank mb-6 font-semibold text-black1/90 capitalize">
        Uranium Stock Universe
      </h2>

      {stocksInvestmentsTable.length === 0 ? (
        <p className="text-black1/90">No investment stocks available.</p>
      ) : (
        <>
          <StockFilters
            selectedTypes={selectedTypes}
            selectedExchanges={selectedExchanges}
            selectedCountries={selectedCountries}
            selectedMineCountries={selectedMineCountries}
            selectedMarketCap={selectedMarketCap}
            selectedYTD={selectedYTD}
            urnmFilter={urnmFilter}
            urnjFilter={urnjFilter}
            uraFilter={uraFilter}
            geigerFilter={geigerFilter}
            handleTypeChange={handleTypeChange}
            handleExchangeChange={handleExchangeChange}
            handleCountryChange={handleCountryChange}
            handleMineLocationChange={handleMineLocationChange}
            handleMarketCapChange={handleMarketCapChange}
            handleYTDChange={handleYTDChange}
            handleUrnmFilterChange={handleUrnmFilterChange}
            handleUrnjFilterChange={handleUrnjFilterChange}
            handleUraFilterChange={handleUraFilterChange}
            handleGeigerFilterChange={handleGeigerFilterChange}
          />

          <InvestmentsStocksTable
            displayedData={displayedData}
            getColorClass={getColorClass}
            followedStocks={followedStocks}
            handleFollowToggle={handleFollowToggle}
            // Add sorting props
            sortColumn={sortColumn}
            sortDirection={sortDirection}
            onSort={handleSort}
          />

          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        </>
      )}
    </div>
  );
};

export default InvestmentsStocksList;
