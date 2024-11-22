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
  const displayedData = filteredByAllCriteria.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  );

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
