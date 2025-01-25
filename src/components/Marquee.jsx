import { useEffect, useState } from "react";
import Marquee from "react-fast-marquee";
import { URANIUM_STOCKS_LINE } from "../api/uraniumAPI";

const StockMarquee = () => {
  const [homeData, setHomeData] = useState(null); // State to store fetched data
  const [gradientWidth, setGradientWidth] = useState(300);
  const [loading, setLoading] = useState(true); // State to handle loading status
  const [error, setError] = useState(null); // State to handle error

  // Fetch data from the API
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true); // Set loading state to true before fetching
      setError(null); // Reset any previous error
      try {
        const response = await fetch(URANIUM_STOCKS_LINE);
        if (!response.ok) {
          throw new Error("Failed to fetch data");
        }
        const data = await response.json();
        if (data && Array.isArray(data)) {
          setHomeData(data);
        } else {
          setHomeData([]); // Set an empty array if the response is not valid
        }
      } catch (error) {
        console.error("Error fetching data:", error);
        setError(error.message); // Set error message in case of an error
        setHomeData([]); // Set an empty array in case of an error
      } finally {
        setLoading(false); // Set loading state to false after fetching
      }
    };

    fetchData();
  }, []);

  // Handle gradient width for resizing
  useEffect(() => {
    const handleResize = () => {
      setGradientWidth(window.innerWidth < 640 ? 80 : 300);
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Display loading message
  if (loading) {
    return (
      <div className="my-0 py-14 sm:py-10 pb-20 lato w-full h-[20px] mt-20 flex justify-center items-center text-black">
        Loading data...
      </div>
    );
  }

  // Display error message if there's an error
  if (error) {
    return (
      <div className="my-0 py-14 sm:py-10 pb-20 lato w-full h-[35px] mt-20 flex justify-center items-center text-red-600">
        Error: {error}
      </div>
    );
  }

  // Display validation message if no data is available
  if (!homeData || homeData.length === 0) {
    return (
      <div className="my-0 py-14 sm:py-10 pb-20 lato w-full h-[35px] mt-20 flex justify-center items-center text-white">
        No data available
      </div>
    );
  }

  // Render Marquee with fetched data
  return (
    <div className="bg-white text-black1/90 my-0 py-3 lato w-full font-semibold overflow-hidden mt-[5rem]">
      <Marquee
        pauseOnHover={true}
        speed={70}
        gradient={true}
        gradientColor={"#ffffff"}
        gradientWidth={gradientWidth}
      >
        {homeData.map((stock, index) => {
          const {
            ticker,
            current_price,
            intraday_change,
            intraday_percentage,
          } = stock;

          const price =
            current_price != null
              ? typeof current_price === "number"
                ? current_price
                : Number(current_price) || 0
              : 0.0;

          const change =
            intraday_change != null
              ? typeof intraday_change === "number"
                ? intraday_change
                : Number(intraday_change) || 0
              : 0.0;

          const percentage =
            intraday_percentage != null
              ? typeof intraday_percentage === "number"
                ? intraday_percentage
                : Number(intraday_percentage) || 0
              : 0.0;

          const intradayChangeColor =
            change >= 0 ? "text-green2" : "text-red-600";

          const intradayPercentageColor =
            percentage >= 0 ? "text-green2" : "text-red-600";

          return (
            <span key={index} className="ml-12 font-semibold text-[13px]">
              {ticker || "N/A"} ${price.toFixed(2)}
              <span
                className={`${intradayChangeColor} ml-2 font-semibold text-[13px]`}
              >
                {change >= 0
                  ? `▲${Math.abs(change).toFixed(2)}`
                  : `▼${Math.abs(change).toFixed(2)}`}
              </span>
              <span
                className={`${intradayPercentageColor} ml-1 font-semibold text-[13px]`}
              >
                ({percentage.toFixed(2)}%)
              </span>
            </span>
          );
        })}
      </Marquee>
    </div>
  );
};

export default StockMarquee;
