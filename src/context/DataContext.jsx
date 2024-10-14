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
  // const [reactorNuclearData, setReactorNuclearData] = useState(null);
  // const [reactorOperableData, setReactorOperableData] = useState(null);
  // const [electricityDemandData, setElectricityDemandData] = useState(null);
  // const [nationsCommittingData, setNationsCommittingData] = useState(null);
  // const [globalPolicyData, setGlobalPolicyData] = useState(null);
  // const [aiDataCenterData, setAiDataCenterData] = useState(null);
  // const [nucleaReactorData, setNucleaReactorData] = useState(null);
  // const [etfData, setEtfData] = useState(null);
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
          // axios.get(`${apiUrl}/reactor/nuclear/`),
          // axios.get(`${apiUrl}/reactor/operable/`),
          // axios.get(`${apiUrl}/other-demand/future-estimated-electricity/`),
          // axios.get(`${apiUrl}/other-demand/nations-committing/`),
          // axios.get(`${apiUrl}/other-demand/global-policy/`),
          // axios.get(`${apiUrl}/other-demand/ai-data-center/`),
          // axios.get(`${apiUrl}/other-demand/nuclear-reactor/`),
          // axios.get(`${apiUrl}/api/etfdata/`),
          axios.get(`${apiUrl}/api/etf-chart-data/`),
          axios.get(`${apiUrl}/api/spot-price-inner-chart/`),
        ]);

        // Set the responses to respective state variables
        setPricesData(responses[0].data);
        setBullMarketData(responses[1].data);
        setSWUData(responses[2].data);
        setPJMData(responses[3].data);
        setNuclearElectricityData(responses[4].data);
        // setReactorNuclearData(responses[5].data);
        // setReactorOperableData(responses[6].data);
        // setElectricityDemandData(responses[7].data);
        // setNationsCommittingData(responses[8].data);
        // setGlobalPolicyData(responses[9].data);
        // setAiDataCenterData(responses[10].data);
        // setNucleaReactorData(responses[11].data);
        // setEtfData(responses[12].data);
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
        // reactorNuclearData,
        // reactorOperableData,
        // electricityDemandData,
        // nationsCommittingData,
        // globalPolicyData,
        // aiDataCenterData,
        // nucleaReactorData,
        // etfData,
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
