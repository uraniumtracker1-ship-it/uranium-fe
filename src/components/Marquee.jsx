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
      <div 
        className="my-0 py-14 sm:py-10 pb-20 lato w-full h-[20px] mt-20 flex justify-center items-center text-black"
        role="status"
        aria-live="polite"
        aria-label="Loading stock market data"
      >
        Loading data...
      </div>
    );
  }

  // Display error message if there's an error
  if (error) {
    return (
      <div 
        className="my-0 py-14 sm:py-10 pb-20 lato w-full h-[35px] mt-20 flex justify-center items-center text-red-600"
        role="alert"
        aria-live="assertive"
      >
        Error: {error}
      </div>
    );
  }

  // Display validation message if no data is available
  if (!homeData || homeData.length === 0) {
    return (
      <div 
        className="my-0 py-14 sm:py-10 pb-20 lato w-full h-[35px] mt-20 flex justify-center items-center text-white"
        role="status"
        aria-live="polite"
      >
        No data available
      </div>
    );
  }

  // Render Marquee with fetched data
  return (
    <section 
      className="bg-white text-black1/90 my-0 py-3 lato w-full font-semibold overflow-hidden mt-[5rem]"
      aria-labelledby="stock-ticker-heading"
      role="region"
    >
      <div className="sr-only">
        <h2 id="stock-ticker-heading">Live Uranium Stock Prices</h2>
      </div>
      
      <Marquee
        pauseOnHover={true}
        speed={70}
        gradient={true}
        gradientColor={"#ffffff"}
        gradientWidth={gradientWidth}
        aria-label="Scrolling ticker of live uranium stock prices"
        role="marquee"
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

          const changeDirection = change >= 0 ? "up" : "down";
          const changeSymbol = change >= 0 ? "▲" : "▼";

          return (
            <span 
              key={index} 
              className="ml-12 font-semibold text-[13px]"
              itemScope
              itemType="https://schema.org/MonetaryAmount"
              data-content-type="stock-price"
              data-ticker={ticker}
              data-price={price}
              data-change={change}
              data-percentage={percentage}
            >
              <span 
                className="font-bold"
                itemProp="name"
                aria-label={`Stock ticker ${ticker || "N/A"}`}
              >
                {ticker || "N/A"}
              </span>{" "}
              <span 
                itemProp="value"
                aria-label={`Current price $${price.toFixed(2)}`}
              >
                ${price.toFixed(2)}
              </span>
              <span
                className={`${intradayChangeColor} ml-2 font-semibold text-[13px]`}
                aria-label={`Price change ${changeDirection} by $${Math.abs(change).toFixed(2)}`}
              >
                {changeSymbol}{Math.abs(change).toFixed(2)}
              </span>
              <span
                className={`${intradayPercentageColor} ml-1 font-semibold text-[13px]`}
                aria-label={`Percentage change ${percentage.toFixed(2)}%`}
              >
                ({percentage.toFixed(2)}%)
              </span>
            </span>
          );
        })}
      </Marquee>
    </section>
  );
};

export default StockMarquee;
