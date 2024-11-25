import React, { useEffect, useState } from "react";

const MostFollowed = () => {
  const [stocks, setStocks] = useState([]); // Change state to an array to handle multiple stocks
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStock = async () => {
      try {
        const response = await fetch(
          "https://web-production-d96b.up.railway.app/api/most-followed-stocks/"
        );
        const data = await response.json();
        // Set the stocks as an array (assumed API returns an array of stock objects)
        setStocks(data);
      } catch (error) {
        console.error("Error fetching most followed stock:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchStock();
  }, []);

  if (loading) {
    return <div>Loading Most Followed Stock...</div>;
  }

  return (
    <div>
      {/* Slice the stocks array to only show the first 8 items */}
      {stocks.slice(0, 11).map((stock) => (
        <div
          key={stock.id} // Using unique stock ID as key
          className="flex items-center justify-between border-b py-1"
        >
          {/* Left Section */}
          <div className="flex flex-col text-xs">
            <span className="font-bold">{stock.ticker || "N/A"}</span>
            <span className="text-xs text-gray-400">{stock.name || "N/A"}</span>
          </div>

          {/* Right Section */}
          <div className="text-right">
            <span className="block font-bold text-xs">
              $
              {stock.current_price !== null
                ? stock.current_price.toFixed(2)
                : "0.0"}
            </span>
            <span
              className={`block text-xs ${
                stock.intraday_percentage >= 0 ? "text-green" : "text-red-500"
              }`}
            >
              {stock.intraday_percentage !== null
                ? `${stock.intraday_percentage.toFixed(2)}%`
                : "0.00%"}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
};

export default MostFollowed;
