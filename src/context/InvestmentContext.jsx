import { createContext, useState, useEffect } from "react";
import axios from "axios";

// Create the context for Investments page
export const InvestmentContext = createContext();

// Create a provider component for Investments
export const InvestmentProvider = ({ children }) => {
  const [data, setData] = useState(null);
  const [stocksInvestmentsTable, setStocksInvestmentsTable] = useState(null);
  const [uraniumStocksTable, setUraniumStocksTable] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const apiUrl = "https://web-production-d96b.up.railway.app/api";

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(`${apiUrl}/investment-page/`);
        setData(response.data);

        const stocksTableListResponse = await axios.get(
          `${apiUrl}/investment-uranium-stocks/`
        );
        setStocksInvestmentsTable(stocksTableListResponse.data);

        const uraniumStocksTableResponse = await axios.get(
          `${apiUrl}/uranium-stocks/latest/`
        );
        setUraniumStocksTable(uraniumStocksTableResponse.data);

        setLoading(false);
      } catch (err) {
        setError(err);
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <InvestmentContext.Provider
      value={{
        data,
        uraniumStocksTable,
        stocksInvestmentsTable,
        loading,
        error,
      }}
    >
      {children}
    </InvestmentContext.Provider>
  );
};
