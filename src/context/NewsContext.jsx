import { createContext, useState, useEffect } from "react";
import axios from "axios";
import axiosInstance from "../api/axios";

// Create the context for News page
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

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);


  const apiUrl =
    "https://web-production-d96b.up.railway.app/api/news-articles/?limit=4&site_name=";

  useEffect(() => {
    const fetchData = async () => {
      try {

        // Fetch IAEA news
        const iaeaResponse = await axios.get(`${apiUrl}IAEA`);
        setIaeaData(iaeaResponse.data);

        // Fetch NUCNET news
        const nucnetResponse = await axios.get(`${apiUrl}NUCNET`);
        setNucnetData(nucnetResponse.data);

        // Fetch MINING_TECH news
        const miningTechResponse = await axios.get(`${apiUrl}MINING_TECH`);
        setMiningTechData(miningTechResponse.data);

        // Fetch MINING.COM news
        const miningComResponse = await axios.get(`${apiUrl}MINING.COM`);
        setMiningComData(miningComResponse.data);

        // Fetch WORLD_NUCLEAR news
        const worldNuclearResponse = await axios.get(`${apiUrl}WORLD_NUCLEAR`);
        setWorldNuclearData(worldNuclearResponse.data);

        // Fetch INFORM_KZ news
        const informKzResponse = await axios.get(`${apiUrl}INFORM_KZ`);
        setInformKzData(informKzResponse.data);

        // Fetch NORTHERN_MINER news
        const northernMinerResponse = await axios.get(
          `${apiUrl}NORTHERN_MINER`
        );
        setNorthernMinerData(northernMinerResponse.data);

        // Fetch NORTHERN_MINER news
        const pressReleaseResponse = await axios.get(
          `https://web-production-d96b.up.railway.app/api/press-release/`
        );
        setPressReleaseData(pressReleaseResponse.data);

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
        loading,
        error,
      }}
    >
      {children}
    </NewsContext.Provider>
  );
};
