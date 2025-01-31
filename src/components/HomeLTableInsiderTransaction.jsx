import React from "react";
import { useState, useEffect } from "react";
// import TableInsiderTransactions2 from "./TableInsiderTransactions2";
import TableHomeInsiderTransactions from "./TableHomeInsiderTransactions";
import { INSIDER_TRANSACTIONS } from "../api/uraniumAPI";

const HomeLTableInsiderTransaction = () => {
  const [insiderTransactionsData, setInsiderTransactionsData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch data from API
  useEffect(() => {
    const fetchInsiderTransactions = async () => {
      try {
        const response = await fetch(INSIDER_TRANSACTIONS);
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
    <div>
      <div className="flex justify-between border-b border-black1/20 pb-2 mb-4">
        <h2 className="flex frank items-center text-[1rem] md:text-[1.1rem] font-bold text-black1/80 capitalize w-[96%]">
          Recent Canadian Company Insider Transactions
        </h2>

        <a
          href="/investments?tab=insiderTransactions"
          className="text-green hover:text-green2 text-sm font-bold whitespace-nowrap"
        >
          view all &nbsp; &gt;
        </a>
      </div>

      {/* table  */}
      {loading ? (
        <div className="text-white">Loading...</div>
      ) : error ? (
        <div className="text-red-500">{error}</div>
      ) : isDataAvailable ? (
        <>
          {/* <TableInsiderTransactions2
            homeData={insiderTransactionsData}
            rows={10}
          /> */}
          <TableHomeInsiderTransactions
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

export default HomeLTableInsiderTransaction;
