import { createContext, useState, useEffect } from "react";
import axios from "axios";

// Create the context for the Investments page
export const InvestmentContext = createContext();

// Create a provider component for Investments
export const InvestmentProvider = ({ children }) => {
  const [data, setData] = useState(null);
  // const [stocksInvestmentsTable, setStocksInvestmentsTable] = useState(null);
  const [uraniumStocksTable, setUraniumStocksTable] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  // const [insiderTransactionsData, setInsiderTransactionsData] = useState(null);
  const [performanceTableData, setPerformanceTableData] = useState(null);
  const [mostFollowedSrocksdata, setMostFollowedSrocksdata] = useState(null);
  // const [insiderTransactions2Data, setInsiderTransactions2Data] = useState(null);

  const apiUrl = "https://web-production-d96b.up.railway.app/api";

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const fetchAPI = async (endpoint, setData) => {
          try {
            const response = await axios.get(`${apiUrl}/${endpoint}`);
            setData(response.data);
          } catch (err) {
            console.error(`Error fetching data from ${endpoint}: `, err);
          }
        };

        await Promise.all([
          fetchAPI("investment-page/", setData),
          // fetchAPI("investment-uranium-stocks/", setStocksInvestmentsTable),
          fetchAPI("uranium-stocks/latest/", setUraniumStocksTable),
          // fetchAPI(
          //   "canada-insider-transactions/",
          //   setInsiderTransactionsData,
          //   "insiderTransactionsData"
          // ),
          // fetchAPI(
          //   "us-insider-transactions/",
          //   setInsiderTransactions2Data,
          //   "insiderTransactionsData2"
          // ),
          fetchAPI("performance-table/", setPerformanceTableData),

          fetchAPI("most-followed-stocks/", setMostFollowedSrocksdata),
        ]);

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
        // stocksInvestmentsTable,
        // insiderTransactionsData, //canada
        // insiderTransactions2Data, //US
        performanceTableData,
        mostFollowedSrocksdata,
        loading,
        error,
      }}
    >
      {children}
    </InvestmentContext.Provider>
  );
};
