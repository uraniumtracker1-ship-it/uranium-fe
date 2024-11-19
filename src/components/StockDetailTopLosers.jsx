import React, { useEffect, useState } from "react";

const TopLosers = () => {
  const [losers, setLosers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchLosers = async () => {
      try {
        const response = await fetch(
          "https://web-production-d96b.up.railway.app/api/gainers-losers/"
        );
        const data = await response.json();
        setLosers(data.top_losers || []);
      } catch (error) {
        console.error("Error fetching losers:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchLosers();
  }, []);

  if (loading) {
    return <div>Loading Top Losers...</div>;
  }

  return (
    <div>
      {losers.map((stock) => (
        <div
          key={stock.id}
          className="flex items-center justify-between border-b py-1" // Adjusted padding to py-1
        >
          {/* Left Section */}
          <div className="flex flex-col text-xs">
            {" "}
            {/* Changed text size to text-xs */}
            <span className="font-bold">{stock.symbols}</span>
            <span className="text-xs text-gray-400">{stock.name}</span>{" "}
            {/* Changed text size to text-xs */}
          </div>

          {/* Right Section */}
          <div className="text-right">
            <span className="block font-bold text-xs">
              ${stock.current_price}
            </span>{" "}
            {/* Changed text size to text-xs */}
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

export default TopLosers;
