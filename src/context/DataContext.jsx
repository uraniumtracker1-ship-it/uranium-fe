import { createContext, useState, useEffect } from "react";
// import axiosInstance from "../api/axios";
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
  const [reactorNuclearData, setReactorNuclearData] = useState(null);
  const [reactorOperableData, setReactorOperableData] = useState(null);
  const [electricityDemandData, setElectricityDemandData] = useState(null);
  const [nationsCommittingData, setNationsCommittingData] = useState(null);
  const [globalPolicyData, setGlobalPolicyData] = useState(null);
  const [aiDataCenterData, setAiDataCenterData] = useState(null);
  const [nucleaReactorData, setNucleaReactorData] = useState(null);
  const [etfData, setEtfData] = useState(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const apiUrl = "https://web-production-d96b.up.railway.app/price-and-premium";

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch Uranium Spot Prices
        const pricesResponse = await axios.get(`${apiUrl}/daily-spot/`);
        setPricesData(pricesResponse.data);

        // Fetch Bull Market Data
        const bullMarketResponse = await axios.get(`${apiUrl}/bull-market/`);
        setBullMarketData(bullMarketResponse.data);

        // Fetch SWU Data
        const swuResponse = await axios.get(`${apiUrl}/swu-over/`);
        setSWUData(swuResponse.data);

        // Fetch PJM Data
        const pjmResponse = await axios.get(`${apiUrl}/pjm-resource-cleaning/`);
        setPJMData(pjmResponse.data);

        // Fetch nuclear electricity
        const nuclearElectricityResponse = await axios.get(
          `${apiUrl}/nuclear-electricity/`
        );
        setNuclearElectricityData(nuclearElectricityResponse.data);

        // Fetch reactor nuclear
        const reactorNuclearResponse = await axios.get(
          `https://web-production-d96b.up.railway.app/reactor/nuclear/`
        );
        setReactorNuclearData(reactorNuclearResponse.data);

        // Fetch reactor operable
        const reactorOperableResponse = await axios.get(
          `https://web-production-d96b.up.railway.app/reactor/operable/`
        );
        setReactorOperableData(reactorOperableResponse.data);

        // Fetch other demand factor - electricity demand
        const electricityDemandResponse = await axios.get(
          `https://web-production-d96b.up.railway.app/other-demand/future-estimated-electricity/`
        );
        setElectricityDemandData(electricityDemandResponse.data);

        // Fetch other demand factor - nations committing
        const nationsCommittingResponse = await axios.get(
          `https://web-production-d96b.up.railway.app/other-demand/nations-committing/`
        );
        setNationsCommittingData(nationsCommittingResponse.data);

        // Fetch other demand factor - global policy
        const globalPolicyResponse = await axios.get(
          `https://web-production-d96b.up.railway.app/other-demand/global-policy/`
        );
        setGlobalPolicyData(globalPolicyResponse.data);

        // Fetch other demand factor - ai data center
        const aiDataCenterResponse = await axios.get(
          `https://web-production-d96b.up.railway.app/other-demand/ai-data-center/`
        );
        setAiDataCenterData(aiDataCenterResponse.data);

        // Fetch nuclear reactor (/other-demand/nuclear-reactor)
        const nucleaReactorResponse = await axios.get(
          `https://web-production-d96b.up.railway.app/other-demand/nuclear-reactor/`
        );
        setNucleaReactorData(nucleaReactorResponse.data);

        // Fetch ETF Holdings
        const etfResponse = await axios.get(
          `https://web-production-d96b.up.railway.app/api/etfdata/`
        );
        setEtfData(etfResponse.data);

        setLoading(false);
      } catch (err) {
        setError(err);
        setLoading(false);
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
        reactorNuclearData,
        reactorOperableData,
        electricityDemandData,
        nationsCommittingData,
        globalPolicyData,
        aiDataCenterData,
        nucleaReactorData,
        etfData,
        loading,
        error,
      }}
    >
      {children}
    </DataContext.Provider>
  );
};
