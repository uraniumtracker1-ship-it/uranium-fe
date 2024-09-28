import { createContext, useState, useEffect } from "react";
import axios from "axios";
import axiosInstance from "../api/axios";

// Create the context for Home page
export const CalendarContext = createContext();

// Create a provider component for Home
export const CalendarProvider = ({ children }) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);


  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axiosInstance.get(`calendar`);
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
    <CalendarContext.Provider value={{ data, loading, error }}>
      {children}
    </CalendarContext.Provider>
  );
};
