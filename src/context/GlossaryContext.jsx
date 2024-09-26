import { createContext, useState, useEffect } from "react";
import axios from "axios";
import axiosInstance from "../api/axios";

// Create the context for Home page
export const GlossaryContext = createContext();

// Create a provider component for Home
export const GlossaryProvider = ({ children }) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);


  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axiosInstance.get("glossary");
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
    <GlossaryContext.Provider value={{ data, loading, error }}>
      {children}
    </GlossaryContext.Provider>
  );
};
