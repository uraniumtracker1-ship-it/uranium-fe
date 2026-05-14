import { useEffect, useState } from "react";
import { LIVE_URANIUM_PRICES } from "../api/uraniumAPI";

const HomeLHeroSpotPrice = () => {
  const [uraniumPrice, setUraniumPrice] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchUraniumPrice = async () => {
      try {
        setLoading(true);
        const response = await fetch(LIVE_URANIUM_PRICES);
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
      <div className="text-center my-7 mb-1">
        <div className="py-1 w-full md:w-[65%]">
          <div className="flex flex-wrap gap-x-4 gap-y-2">
            <div className="h-[18px] md:h-[28px] bg-gray-200 animate-pulse rounded w-36" />
            <div className="flex flex-wrap items-center gap-2 gap-x-4">
              <div className="h-[12px] bg-gray-200 animate-pulse rounded w-24" />
              <div className="h-[12px] bg-gray-200 animate-pulse rounded w-24" />
              <div className="h-[14px] bg-gray-200 animate-pulse rounded w-24" />
            </div>
          </div>
        </div>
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
    <div className="">
      <div className=" py-1 w-full md:w-[65%] ">
        <div className="flex flex-wrap gap-x-4 gap-y-2">
          <h3 className="text-sm md:text-lg font-bold text-white">
            Uranium Spot Price :
          </h3>
          <ul className="flex flex-wrap items-center gap-2 gap-x-4 text-xs md:text-sm font-semibold text-lime1">
            <li className="w-fit">
              {uraniumPrice && uraniumPrice.length > 0 ? (
                <div className="flex gap-x-2 items-center text-white  text-[15px] rounded-full w-fit">
                  <span>Last: </span> <p>${uraniumPrice[0].last_price}</p>
                </div>
              ) : (
                <p>No Data</p>
              )}
            </li>
            <li className="w-fit">
              {uraniumPrice && uraniumPrice.length > 0 ? (
                <div className="flex gap-x-2 items-center text-white  text-[15px] rounded-full w-fit">
                  <span>Change: </span> <p>${uraniumPrice[0].price_change}</p>
                </div>
              ) : (
                <p>No Data</p>
              )}
            </li>
            <li className="w-fit">
              {uraniumPrice && uraniumPrice.length > 0 ? (
                <div className="flex gap-x-2 items-center text-white  text-[15px] rounded-full w-fit">
                  <span>
                    <span className="mr-1"></span> Change:{" "}
                  </span>{" "}
                  <p>{uraniumPrice[0].percentage_change}</p>
                </div>
              ) : (
                <p>No Data</p>
              )}
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default HomeLHeroSpotPrice;
