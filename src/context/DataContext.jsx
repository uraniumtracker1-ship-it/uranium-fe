import { createContext, useState, useEffect } from "react";
import axios from "axios";

// Create the context for Home page
export const DataContext = createContext();

// Create a provider component for Home
export const DataProvider = ({ children }) => {
  const [pricesData, setPricesData] = useState(null);
  const [bullMarketData, setBullMarketData] = useState(null);
  const [swuData, setSWUData] = useState(null);
  const [pjmData, setPJMData] = useState(null);
  const [nuclearElectricityData, setNuclearElectricityData] = useState(null);
  const [etfChartData, setEtfChartData] = useState(null);
  const [spotPriceData, setSpotPriceData] = useState(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const apiUrl = "https://web-production-d96b.up.railway.app";

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true); // Start loading
      try {
        // Fetch data using an array of requests
        const responses = await Promise.all([
          axios.get(`${apiUrl}/price-and-premium/daily-spot/`),
          axios.get(`${apiUrl}/price-and-premium/bull-market/`),
          axios.get(`${apiUrl}/price-and-premium/swu-over/`),
          axios.get(`${apiUrl}/price-and-premium/pjm-resource-cleaning/`),
          axios.get(`${apiUrl}/price-and-premium/nuclear-electricity/`),
          axios.get(`${apiUrl}/api/etf-chart-data/`),
          axios.get(`${apiUrl}/api/spot-price-inner-chart/`),
        ]);

        // Set the responses to respective state variables
        setPricesData(responses[0].data);
        setBullMarketData(responses[1].data);
        setSWUData(responses[2].data);
        setPJMData(responses[3].data);
        setNuclearElectricityData(responses[4].data);
        setEtfChartData(responses[5].data);
        setSpotPriceData(responses[6].data);
      } catch (err) {
        setError(err);
        console.error("Error fetching data: ", err);
      } finally {
        setLoading(false); // Stop loading
      }
    };

    fetchData();
  }, []);

  return (
    <DataContext.Provider
      value={{
        pricesData,
        bullMarketData,
        swuData,
        pjmData,
        nuclearElectricityData,
        etfChartData,
        spotPriceData,
        loading,
        error,
      }}
    >
      {children}
    </DataContext.Provider>
  );
};
