import { createContext, useState, useEffect } from "react";
import axiosInstance from "../api/axios";
import axios from "axios";

// Create the context for Home page
export const HomeContext = createContext();

// Create a provider component for Home
export const HomeProvider = ({ children }) => {
  const [pricesData, setPricesData] = useState(null);
  const [gainersLosersData, setGainersLosersData] = useState(null);
  const [latestCompanyNewsData, setLatestCompanyNewsData] = useState(null);
  const [newsArticlesData, setNewsArticlesData] = useState(null);
  const [uraniumStocksLatestData, setUraniumStocksLatestData] = useState(null);
  const [marqueeData, setmarqueeData] = useState(null);
  const [insiderTransactionsData, setInsiderTransactionsData] = useState(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const apiUrl = "https://web-production-d96b.up.railway.app/api";

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch Uranium Prices
        const pricesResponse = await axios.get(`${apiUrl}/uranium-prices/`);
        setPricesData(pricesResponse.data);

        // Fetch Gainers and Losers
        const gainersLosersResponse = await axios.get(
          `${apiUrl}/gainers-losers/`
        );
        setGainersLosersData(gainersLosersResponse.data);

        // Fetch latest uranium news (4)
        const latestCompanyNewsResponse = await axios.get(
          `${apiUrl}/news-articles/?limit=4&site_name=MINING.COM`
        );
        setLatestCompanyNewsData(latestCompanyNewsResponse.data);

        // Fetch news articles
        const newsArticlesResponse = await axios.get(
          `${apiUrl}/news-articles/`
        );
        setNewsArticlesData(newsArticlesResponse.data);

        // Fetch uranium stocks latest
        const uraniumStocksLatestResponse = await axios.get(
          `${apiUrl}/uranium-stocks/latest/`
        );
        setUraniumStocksLatestData(uraniumStocksLatestResponse.data);

        // Fetch marquee data
        const marqueeResponse = await axios.get(
          `${apiUrl}/uranium-stocks/latest/`
        );
        setmarqueeData(marqueeResponse.data);

        // Fetch marquee data
        const insiderTransactionResponse = await axios.get(
          `${apiUrl}/insider-transactions/`
        );
        setInsiderTransactionsData(insiderTransactionResponse.data);

        setLoading(false);
      } catch (err) {
        setError(err);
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
        marqueeData,
        latestCompanyNewsData,
        newsArticlesData,
        uraniumStocksLatestData,
        insiderTransactionsData,
        loading,
        error,
      }}
    >
      {children}
    </HomeContext.Provider>
  );
};
