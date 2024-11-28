import React, { useState, useEffect } from "react";
import logo from "../assets/logodark.png";

const HomeLiveUraniumPrice = () => {
  const [uraniumPrice, setUraniumPrice] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchUraniumPrice = async () => {
      try {
        setLoading(true);
        const response = await fetch(
          "https://web-production-d96b.up.railway.app/api/live-uranium-prices/"
        );
        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }
        const data = await response.json();
        console.log("Fetched data:", data); // Log the fetched data to verify the response structure

        // Validate the data
        if (!data || !Array.isArray(data) || data.length === 0) {
          setError("No data available.");
          return;
        }
        setUraniumPrice(data);
      } catch (err) {
        console.error("Error fetching uranium price:", err);
        setError("Unable to load uranium price.");
      } finally {
        setLoading(false);
      }
    };

    fetchUraniumPrice();
  }, []);

  if (loading) {
    return (
      <div className="text-center">
        <p>Loading live uranium price...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center text-red-500">
        <p>{error}</p>
      </div>
    );
  }

  return (
    <div className="text-center">
      <h2 className="flex frank items-center text-[1rem] md:text-[1.1rem] font-bold text-black1/80 capitalize border-b border-black1/20 pb-2 mb-6 lg:mb-4">
        Live Uranium Price
      </h2>

      <div className="bg-black1/90 p-3 py-4 w-full border border-date/20 rounded-md flex justify-between items-center">
        <div className=" h-10 md:h-14">
          <img className="w-auto h-full scale-125" src={logo} alt="Logo" />
        </div>

        <div className="w-[60%] pr-1">
          <ul className="flex items-center gap-x-5 text-xs md:text-sm">
            <li className="w-[33%] text-white/80 font-medium">Last</li>
            <li className="w-[33%] text-white/80 font-medium">Change</li>
            <li className="w-[33%] text-white/80 font-medium">% Change</li>
          </ul>
        </div>
      </div>

      <div className="mt-1 bg-black1/90 p-3 py-4 w-full border border-date/20 rounded-md flex justify-between items-center">
        <div>
          <h3 className="text-xs md:text-sm font-bold text-green">
            Uranium Spot Price
          </h3>
        </div>

        <div className="w-[60%]">
          <ul className="flex items-center gap-x-5 text-xs md:text-sm font-semibold text-green">
            <li className="w-[33%]">
              {uraniumPrice && uraniumPrice.length > 0 ? (
                <p>${uraniumPrice[0].last_price}</p>
              ) : (
                <p>No Data</p>
              )}
            </li>
            <li className="w-[33%]">
              {uraniumPrice && uraniumPrice.length > 0 ? (
                <p>{uraniumPrice[0].price_change}</p>
              ) : (
                <p>No Data</p>
              )}
            </li>
            <li className="w-[33%]">
              {uraniumPrice && uraniumPrice.length > 0 ? (
                <p>{uraniumPrice[0].percentage_change}</p>
              ) : (
                <p>No Data</p>
              )}
            </li>
          </ul>
        </div>
      </div>

      <p className="mt-2 text-start font-medium text-date text-sm">
        source:{" "}
        <a
          target="_blank"
          className="text-date hover:text-green transition-all duration-200"
          href="https://markets.businessinsider.com/commodities/realtime-chart/uranium-price"
        >
          markets.businessinsider.com
        </a>
      </p>
    </div>
  );
};

export default HomeLiveUraniumPrice;
