import { createContext, useState, useEffect } from "react";
import axios from "axios";
import axiosInstance from "../api/axios";

// Create the context for Home page
export const NuclearContext = createContext();

// Create a provider component for Home
export const NuclearProvider = ({ children }) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);



  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axiosInstance.get(`nuclear-data`);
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
    <NuclearContext.Provider value={{ data, loading, error }}>
      {children}
    </NuclearContext.Provider>
  );
};
