import { useState, useEffect } from "react";
import TableInsiderTransactions from "./TableInsiderTransactions";

const HomeInsiderTransactions = () => {
  const [insiderTransactionsData, setInsiderTransactionsData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch data from API
  useEffect(() => {
    const fetchInsiderTransactions = async () => {
      try {
        const response = await fetch(
          // "https://web-production-d96b.up.railway.app/api/insider-transactions/"
          "https://web-production-d96b.up.railway.app/api/insider-transactions/?limit=5"
        ); // Replace with your API endpoint
        if (!response.ok) {
          throw new Error("Failed to fetch data");
        }
        const data = await response.json();
        setInsiderTransactionsData(data);
      } catch (error) {
        console.error("Error fetching insider transactions data:", error);
        setError("Failed to load data. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchInsiderTransactions();
  }, []);

  // Check if data is available and is an array with items
  const isDataAvailable =
    insiderTransactionsData &&
    Array.isArray(insiderTransactionsData) &&
    insiderTransactionsData.length > 0;

  return (
    <div className="pb-32 pt-5 bg-[#161616] px-6 md:px-10 lg:px-20 flex flex-col items-start overflow-x-hidden">
      <h2 className="flex items-center text-[1rem] md:text-[1.4rem] frank mb-6 lg:mb-12 font-medium text-white capitalize">
        <i className="ri-menu-4-fill text-lime1 text-bold text-xl mr-2"></i>
        Uranium Insider Transactions
      </h2>

      {loading ? (
        <div className="text-white">Loading...</div>
      ) : error ? (
        <div className="text-red-500">{error}</div>
      ) : isDataAvailable ? (
        <>
          <TableInsiderTransactions
            homeData={insiderTransactionsData}
            rows={10}
          />
          <div className="flex w-full justify-center">
            <a
              className="text-center text-white/40 hover:text-lime2 transition-all duration-200 w-fit text-sm"
              href="/investments"
            >
              See More
            </a>
          </div>
        </>
      ) : (
        <div className="text-white text-start w-full">No data available</div>
      )}
    </div>
  );
};

export default HomeInsiderTransactions;
