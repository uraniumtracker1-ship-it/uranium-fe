import { createContext, useState, useEffect } from "react";
import axios from "axios";

// Create the context for the Home page
export const HomeContext = createContext();

// Expiration time in milliseconds (e.g., 1 hour = 3600000ms)
// const EXPIRATION_TIME = 60 * 60 * 1000; // 1 hour
const EXPIRATION_TIME = 30 * 1000; // 30 seconds

// Function to check if cached data has expired
const isDataExpired = (timestamp) => {
  const currentTime = new Date().getTime();
  return currentTime - timestamp > EXPIRATION_TIME;
};

// Create a provider component for Home
export const HomeProvider = ({ children }) => {
  const [pricesData, setPricesData] = useState(
    JSON.parse(localStorage.getItem("pricesData")) || null
  );
  const [gainersLosersData, setGainersLosersData] = useState(
    JSON.parse(localStorage.getItem("gainersLosersData")) || null
  );
  const [latestCompanyNewsData, setLatestCompanyNewsData] = useState(
    JSON.parse(localStorage.getItem("latestCompanyNewsData")) || null
  );
  const [informKZNewsData, setInformKZNewsData] = useState(
    JSON.parse(localStorage.getItem("informKZNewsData")) || null
  );
  const [newsArticlesData, setNewsArticlesData] = useState(
    JSON.parse(localStorage.getItem("newsArticlesData")) || null
  );
  const [uraniumStocksLatestData, setUraniumStocksLatestData] = useState(
    JSON.parse(localStorage.getItem("uraniumStocksLatestData")) || null
  );
  const [marqueeData, setMarqueeData] = useState(
    JSON.parse(localStorage.getItem("marqueeData")) || null
  );
  const [insiderTransactionsData, setInsiderTransactionsData] = useState(
    JSON.parse(localStorage.getItem("insiderTransactionsData")) || null
  );
  const [homeInsiderTransactionsData, setHomeInsiderTransactionsData] =
    useState(
      JSON.parse(localStorage.getItem("homeInsiderTransactionsData")) || null
    );
  const [tweetsData, setTweetsData] = useState(
    JSON.parse(localStorage.getItem("tweetsData")) || null
  );

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const apiUrl = "https://web-production-d96b.up.railway.app/api";

  useEffect(() => {
    const fetchData = async () => {
      const cacheTimestamp = localStorage.getItem("cacheTimestamp");

      if (!cacheTimestamp || isDataExpired(cacheTimestamp)) {
        try {
          setLoading(true);
          setError(null);

          const fetchAPI = async (endpoint, setData, localStorageKey) => {
            try {
              const response = await axios.get(`${apiUrl}/${endpoint}`);
              setData(response.data);
              localStorage.setItem(
                localStorageKey,
                JSON.stringify(response.data)
              );
            } catch (err) {
              console.error(`Error fetching data from ${endpoint}:`, err);
              setError(
                `Failed to load data for ${endpoint}. Please try again later.`
              );
              throw err; // Throw error to stop further execution if needed
            }
          };

          await Promise.all([
            fetchAPI("uranium-prices/", setPricesData, "pricesData"),
            fetchAPI(
              "gainers-losers/",
              setGainersLosersData,
              "gainersLosersData"
            ),
            fetchAPI(
              "news-articles/?limit=4&site_name=MINING.COM",
              setLatestCompanyNewsData,
              "latestCompanyNewsData"
            ),
            fetchAPI(
              "news-articles/?limit=4&site_name=INFORM_KZ",
              setInformKZNewsData,
              "informKZNewsData"
            ),
            fetchAPI("news-articles/", setNewsArticlesData, "newsArticlesData"),
            fetchAPI(
              "uranium-stocks/latest/",
              setUraniumStocksLatestData,
              "uraniumStocksLatestData"
            ),
            fetchAPI("uranium-stocks/latest/", setMarqueeData, "marqueeData"),
            fetchAPI(
              "insider-transactions/",
              setInsiderTransactionsData,
              "insiderTransactionsData"
            ),
            fetchAPI(
              "insider-transactions/",
              setHomeInsiderTransactionsData,
              "homeInsiderTransactionsData"
            ),
            fetchAPI("twitter-data/", setTweetsData, "tweetsData"),
          ]);

          localStorage.setItem("cacheTimestamp", new Date().getTime());
          setLoading(false);
        } catch (err) {
          console.error("Error during data fetching:", err);
          setError("An error occurred while fetching data.");
          setLoading(false);
        }
      } else {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <HomeContext.Provider
      value={{
        pricesData,
        gainersLosersData,
        latestCompanyNewsData,
        informKZNewsData,
        newsArticlesData,
        uraniumStocksLatestData,
        marqueeData,
        insiderTransactionsData,
        homeInsiderTransactionsData,
        tweetsData,
        loading,
        error,
      }}
    >
      {children}
    </HomeContext.Provider>
  );
};
