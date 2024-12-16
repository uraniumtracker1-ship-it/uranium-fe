import React, { useState, useEffect } from "react";
import useAxiosPrivate from "../hooks/useAxiosPrivate";

const StockDetailInsiderTransactionCanada = ({ ticker }) => {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const axiosPrivate = useAxiosPrivate();

  useEffect(() => {
    const fetchCanadianInsiderTransactions = async () => {
      try {
        const response = await axiosPrivate.get(
          `/api/canada-insider-transactions/historic/?ticker=${ticker}`
        );
        setTransactions(response.data);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching Canadian insider transactions:", error);
        setError(error);
        setLoading(false);
      }
    };

    if (ticker) {
      fetchCanadianInsiderTransactions();
    }
  }, [ticker, axiosPrivate]);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  };

  const formatCurrency = (value) => {
    if (!value) return "N/A";
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(value);
  };

  if (loading) {
    return (
      <div>
        <h2 className="flex frank items-center text-[1rem] md:text-[1.1rem] font-bold text-black1/90 capitalize border-b border-black1/20 pb-2 mb-5">
          Canadian Insider Transactions
        </h2>
        <p className="text-center text-gray-500">Loading transactions...</p>
      </div>
    );
  }

  if (error || transactions.length === 0) {
    return (
      <div>
        <h2 className="flex frank items-center text-[1rem] md:text-[1.1rem] font-bold text-black1/90 capitalize border-b border-black1/20 pb-2 mb-5">
          Canadian Insider Transactions
        </h2>
        <p className="text-start text-lightgray text-[14px] md:text-[16px]">
          No insider transactions available
        </p>
      </div>
    );
  }

  return (
    <div>
      <h2 className="flex frank items-center text-[1rem] md:text-[1.1rem] font-bold text-black1/90 capitalize border-b border-black1/20 pb-2 mb-5">
        Canadian Insider Transactions
      </h2>

      <table className="w-full uranium-stocks-table min-w-[600px] mb-8">
        <thead className="bg-bg text-date/50 font-semibold border-b border-date/10">
          <tr>
            {[
              "Ticker",
              "Insider Name",
              "Transaction Date",
              "Filing Date",
              "Transaction ID",
              "Transaction Code",
              "Share",
              "Transaction Price",
              "Change",
              "Is Derivative",
            ].map((heading) => (
              <th
                key={heading}
                className="px-2 py-2 md:px-4 md:py-[16px] text-left text-[10px] md:text-[11px] font-semibold uppercase tracking-wider"
              >
                {heading}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="bg-bg text-black1/90">
          {transactions.map((transaction, index) => (
            <tr
              key={transaction.id || index}
              className="hover:bg-green/10 py-2 border-b border-date/10 text-[13px] text-start"
            >
              <td className="px-5 py-[10px] font-semibold">
                {transaction.ticker || "N/A"}
              </td>
              <td className="px-5 py-[10px]">
                {transaction.insider_name || "N/A"}
              </td>
              <td className="px-4 py-[10px]">
                {formatDate(transaction.transaction_date) || "N/A"}
              </td>
              <td className="px-4 py-[10px]">
                {formatDate(transaction.filing_date) || "N/A"}
              </td>
              <td className="px-5 py-[10px]">
                {transaction.transaction_id || "N/A"}
              </td>
              <td className="px-5 py-[10px]">
                {transaction.transaction_code || "N/A"}
              </td>
              <td className="px-5 py-[10px]">
                {transaction.share.toLocaleString() || "N/A"}
              </td>
              <td className="px-5 py-[10px]">
                {formatCurrency(transaction.transaction_price)}
              </td>
              <td className="px-5 py-[10px]">
                {formatCurrency(transaction.change)}
              </td>
              <td className="px-5 py-[10px]">
                {transaction.is_derivative ? "Yes" : "No"}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default StockDetailInsiderTransactionCanada;
