import { createContext, useState, useEffect } from "react";
import axios from "axios";
import axiosInstance from "../api/axios";

// Create the context for YouTube videos
export const NewsVideoContext = createContext();

// Create a provider component for YouTube videos
export const NewsVideoProvider = ({ children }) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axiosInstance.get(
          `https://web-production-d96b.up.railway.app/api/videos/`
        );
        // console.log(response.data); // Debugging to check API response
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
    <NewsVideoContext.Provider value={{ data, loading, error }}>
      {children}
    </NewsVideoContext.Provider>
  );
};
