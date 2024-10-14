import { createContext, useState, useEffect } from "react";
import axios from "axios";

// Create the context for the News page
export const NewsContext = createContext();

// Create a provider component for News
export const NewsProvider = ({ children }) => {
  const [pressReleaseData, setPressReleaseData] = useState(null);
  const [latestNewsData, setLatestNewsData] = useState(null);
  const [stockNews, setStockNews] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        // Fetching all data concurrently
        const [pressReleaseRes, latestNewsRes, stockNewsRes] = await axios.all([
          axios.get(`https://web-production-d96b.up.railway.app/api/press-release/`),
          axios.get(`https://web-production-d96b.up.railway.app/api/news-articles/?limit=62`),
          axios.get(`https://web-production-d96b.up.railway.app/api/stocknews/`)
        ]);

        // Setting state with the received data
        setPressReleaseData(pressReleaseRes.data);
        setLatestNewsData(latestNewsRes.data);
        setStockNews(stockNewsRes.data);

      } catch (err) {
        console.error("Error fetching data: ", err);
        setError(err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <NewsContext.Provider
      value={{
        pressReleaseData,
        latestNewsData,
        stockNews,
        loading,
        error,
      }}
    >
      {children}
    </NewsContext.Provider>
  );
};
