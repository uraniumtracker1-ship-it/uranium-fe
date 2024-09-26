import { createContext, useState, useEffect } from "react";
import axiosInstance from "../api/axios";

// Create the context for Home page
export const HomeContext = createContext();

// Create a provider component for Home
export const HomeProvider = ({ children }) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axiosInstance.get(`home`);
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
    <HomeContext.Provider value={{ data, loading, error }}>
      {children}
    </HomeContext.Provider>
  );
};
