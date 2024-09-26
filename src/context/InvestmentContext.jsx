import { createContext, useState, useEffect } from "react";
import axios from "axios";
import axiosInstance from "../api/axios";

// Create the context for Investments page
export const InvestmentContext = createContext();

// Create a provider component for Investments
export const InvestmentProvider = ({ children }) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);



  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axiosInstance.get(`stocks`);
        setData(response.data);
        setLoading(false);
      } catch (err) {
        setError(err);
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <InvestmentContext.Provider value={{ data, loading, error }}>
      {children}
    </InvestmentContext.Provider>
  );
};
