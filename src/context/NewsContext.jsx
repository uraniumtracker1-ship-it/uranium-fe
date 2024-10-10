import { createContext, useState, useEffect } from "react";
import axios from "axios";

// Create the context for the News page
export const NewsContext = createContext();

// Create a provider component for News
export const NewsProvider = ({ children }) => {
  const [iaeaData, setIaeaData] = useState(null);
  const [nucnetData, setNucnetData] = useState(null);
  const [miningTechData, setMiningTechData] = useState(null);
  const [miningComData, setMiningComData] = useState(null);
  const [worldNuclearData, setWorldNuclearData] = useState(null);
  const [informKzData, setInformKzData] = useState(null);
  const [northernMinerData, setNorthernMinerData] = useState(null);
  const [pressReleaseData, setPressReleaseData] = useState(null);

  // New state for the additional API
  const [latestNewsData, setLatestNewsData] = useState(null);
  const [stockNews, setStockNews] = useState(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const apiUrl =
    "https://web-production-d96b.up.railway.app/api/news-articles/?limit=4&site_name=";

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const fetchNews = async (siteName, setData) => {
          try {
            const response = await axios.get(`${apiUrl}${siteName}`);
            setData(response.data);
          } catch (err) {
            console.error(`Error fetching data for ${siteName}: `, err);
          }
        };

        await Promise.all([
          fetchNews("IAEA", setIaeaData),
          fetchNews("NUCNET", setNucnetData),
          fetchNews("MINING_TECH", setMiningTechData),
          fetchNews("MINING.COM", setMiningComData),
          fetchNews("WORLD_NUCLEAR", setWorldNuclearData),
          fetchNews("INFORM_KZ", setInformKzData),
          fetchNews("NORTHERN_MINER", setNorthernMinerData),
          axios
            .get(
              `https://web-production-d96b.up.railway.app/api/press-release/`
            )
            .then((response) => setPressReleaseData(response.data))
            .catch((err) =>
              console.error("Error fetching press releases: ", err)
            ),
          // Fetch from the new API
          axios
            .get(
              `https://web-production-d96b.up.railway.app/api/news-articles/?limit=56`
            )
            .then((response) => setLatestNewsData(response.data))
            .catch((err) =>
              console.error("Error fetching latest news data: ", err)
            ),

          // Fetch from the new API
          axios
            .get(`https://web-production-d96b.up.railway.app/api/stocknews/`)
            .then((response) => setStockNews(response.data))
            .catch((err) =>
              console.error("Error fetching stock news data: ", err)
            ),
        ]);

        setLoading(false);
      } catch (err) {
        setError(err);
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <NewsContext.Provider
      value={{
        iaeaData,
        nucnetData,
        miningTechData,
        miningComData,
        worldNuclearData,
        informKzData,
        northernMinerData,
        pressReleaseData,
        latestNewsData, // Provide the new data to the context
        stockNews,
        loading,
        error,
      }}
    >
      {children}
    </NewsContext.Provider>
  );
};
