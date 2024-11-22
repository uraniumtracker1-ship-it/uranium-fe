import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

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

const HomeLMostActiveByDollarVolume = () => {
  const [stocks, setStocks] = useState([]);
  const [error, setError] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchStocks = async () => {
      try {
        const response = await axios.get(
          "https://web-production-d96b.up.railway.app/api/most-followed-stocks/"
        );

        // Filter, sort by volume in descending order, and select the top 10 stocks
        const stockData = response.data
          .filter(
            (item) => item.stock_type === "most_followed" && item.volume > 0
          )
          .sort((a, b) => b.volume - a.volume) // Sort in descending order of volume
          .slice(0, 10) // Select top 10 stocks
          .map((item) => ({
            symbol: item.ticker,
            volume: item.volume,
          }));

        setStocks(stockData);
      } catch (err) {
        console.error("Error fetching stock data:", err);
        setError("Failed to fetch stock data. Please try again later.");
      }
    };

    fetchStocks();
  }, []);

  // Check if the stock details page exists
  const checkStockExists = async (stockTicker) => {
    try {
      const response = await axios.get(
        `https://web-production-d96b.up.railway.app/api/stock-details/${stockTicker}`
      );
      return response.data.exists ?? true;
    } catch (err) {
      console.error("Error checking stock existence:", err);
      return false;
    }
  };

  // Handle row click
  const handleRowClick = async (stockTicker) => {
    setErrorMessage(""); // Clear previous error
    const exists = await checkStockExists(stockTicker);

    if (exists) {
      navigate(`/stock-details/${stockTicker}`);
    } else {
      setErrorMessage(`No details available for stock: ${stockTicker}`);
      setIsModalOpen(true); // Show modal
    }
  };

  // Close the modal
  const closeModal = () => {
    setIsModalOpen(false);
    setErrorMessage("");
  };

  if (error) {
    return (
      <div className="mt-3 bg-white text-center text-red-500">{error}</div>
    );
  }

  return (
    <div className="mt-3 bg-white">
      {isModalOpen && (
        <div
          className="fixed inset-0 flex items-center justify-center bg-black1/50 z-50 transition-colors"
          onClick={closeModal}
        >
          <div
            className="bg-white p-4 rounded shadow-md w-96"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="text-lg font-bold mb-2">Oops!</h2>
            <p className="text-sm mb-4">{errorMessage}</p>
            <button
              className="px-3 py-1 text-sm bg-red-500 text-white rounded hover:bg-red-600"
              onClick={closeModal}
            >
              Close
            </button>
          </div>
        </div>
      )}

      <div className="border-l-4 border-yellow-500 pl-2 mb-3">
        <div className="font-bold text-gray-800">
          Top 10 Most Active Stocks by Volume
        </div>
        <div className="text-[12px] text-lightgray mt-0.5">
          Stocks with the highest volume.
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2">
        {stocks.map((stock) => (
          <div
            onClick={() => handleRowClick(stock.symbol)}
            key={stock.symbol}
            className="flex items-center justify-between px-2 py-1.5 
              border border-gray-200 rounded
              border-l-[3px] border-l-blue-500 cursor-pointer"
          >
            <span className="text-[13px] font-bold text-gray-900">
              {stock.symbol}
            </span>
            <span className="text-[13px] text-gray-700">
              {formatVolume(stock.volume)}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HomeLMostActiveByDollarVolume;
