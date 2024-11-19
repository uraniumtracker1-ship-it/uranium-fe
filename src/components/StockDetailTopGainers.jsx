import React, { useEffect, useState } from "react";

const TopGainers = () => {
  const [gainers, setGainers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchGainers = async () => {
      try {
        const response = await fetch(
          "https://web-production-d96b.up.railway.app/api/gainers-losers/"
        );
        const data = await response.json();
        setGainers(data.top_gainers || []);
      } catch (error) {
        console.error("Error fetching gainers:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchGainers();
  }, []);

  if (loading) {
    return <div>Loading Top Gainers...</div>;
  }

  return (
    <div>
      {gainers.map((stock) => (
        <div
          key={stock.id}
          className="flex items-center justify-between border-b py-1"
        >
          {/* Left Section */}
          <div className="flex flex-col text-xs">
            <span className="font-bold">{stock.symbols}</span>
            <span className="text-xs text-gray-400">{stock.name}</span>
          </div>

          {/* Right Section */}
          <div className="text-right">
            <span className="block font-bold text-xs">
              ${stock.current_price}
            </span>
            <span
              className={`block text-xs ${
                stock.change_1d >= 0 ? "text-green" : "text-red-500"
              }`}
            >
              {stock.change_1d}%
            </span>
          </div>
        </div>
      ))}
    </div>
  );
};

export default TopGainers;
