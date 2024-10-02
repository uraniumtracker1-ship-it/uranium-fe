import { createContext, useState, useEffect } from "react";
import axios from "axios";

// Create the context for Home page
export const CalendarContext = createContext();

// Create a provider component for Home
export const CalendarProvider = ({ children }) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const apiUrl = "https://web-production-d96b.up.railway.app/api";

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true); // Start loading
      try {
        const response = await axios.get(`${apiUrl}/calendar-events`);
        setData(response.data);
      } catch (err) {
        setError(err);
        console.error("Error fetching calendar events: ", err);
      } finally {
        setLoading(false); // Stop loading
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
