import { useState, useEffect } from "react";
import Loader from "./Loader";
import { LIVE_URANIUM_PRICES } from "../api/uraniumAPI";

const UraniumLiveSpotPrice = () => {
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

  const getColorClass = (value) =>
    value >= 0 ? "text-green-500" : "text-red-500";

  if (loading) {
    return (
      <div className="flex justify-center items-center ">
        <Loader />
        {/* <p>Loading</p> */}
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
    <div className="bg-white w-full mx-auto mt-24 px-3 lg:px-12">
      <div className="flex flex-col sm:flex-row items-center justify-end gap-x-4">
        <h3 className="text-sm md:text-sm font-bold text-black1/90 mb-2 sm:mb-0">
          Uranium Spot Price:
        </h3>
        <div className="flex flex-wrap items-center gap-4 text-sm md:text-sm font-semibold">
          {uraniumPrice && uraniumPrice.length > 0 ? (
            <div className="flex flex-wrap items-center justify-center gap-x-4 sm:space-y-0">
              <div className="flex gap-x-2 items-center px-2 rounded-md">
                <span className="text-gray-600">Last:</span>
                <p className="text-gray-800">
                  ${uraniumPrice[0]?.last_price || ""}
                </p>
              </div>
              <div
                className={`flex gap-x-2 items-center px-2 rounded-md ${
                  getColorClass(uraniumPrice[0]?.percentage_change) || ""
                }`}
              >
                <span className="text-gray-600">% Change:</span>
                <p>{uraniumPrice[0]?.percentage_change || ""}</p>
              </div>
            </div>
          ) : (
            <p>No Data</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default UraniumLiveSpotPrice;
