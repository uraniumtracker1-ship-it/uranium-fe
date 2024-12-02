import React from "react";

const StockDetailInsiderTransaction = ({ data }) => {
  const formatDate = (date) => {
    const d = new Date(date);
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  };

  if (!data || data.length === 0) {
    return (
      <div>
        <h2 className="flex frank items-center text-[1rem] md:text-[1.1rem] font-bold text-black1/90 capitalize border-b border-black1/20 pb-2 mb-5">
          Insider Transaction
        </h2>
        <p className="text-start text-lightgray text-[14px] md:text-[16px]">
          No data available
        </p>
      </div>
    );
  }

  return (
    <div>
      <h2 className="flex frank items-center text-[1rem] md:text-[1.1rem] font-bold text-black1/90 capitalize border-b border-black1/20 pb-2 mb-5">
        Insider Transaction
      </h2>

      <table className="w-full uranium-stocks-table min-w-[600px] mb-8">
        <thead className="bg-bg text-date/50 font-semibold border-b border-date/10">
          <tr>
            {[
              "Ticker",
              "Company Name",
              "Director",
              "Trade Type",
              "Value",
              "Direction",
              "Transaction Date",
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
          {data.map((transaction) => (
            <tr
              key={transaction.id}
              className="hover:bg-green/10 py-2 border-b border-date/10 text-[13px] text-start"
            >
              <td className="px-5 py-[10px] font-semibold">
                {transaction.ticker || "N/A"}
              </td>
              <td className="px-5 py-[10px] font-semibold">
                {transaction.company_name || "N/A"}
              </td>
              <td className="px-4 py-[10px]">
                {transaction.director || "N/A"}
              </td>
              <td className="px-5 py-[10px] text-[14px]">
                {transaction.trade_type || "N/A"}
              </td>
              <td
                className={`px-5 py-[10px] text-[13.5px] font-semibold ${
                  transaction.direction === "Up"
                    ? "text-green"
                    : transaction.direction === "Down"
                    ? "text-red-600"
                    : ""
                }`}
              >
                {transaction.value || "N/A"}
              </td>
              <td className="px-5 py-[10px] text-[14px] flex items-center">
                {transaction.direction === "Up" ? (
                  <span className="text-green">▲</span>
                ) : transaction.direction === "Down" ? (
                  <span className="text-red-600">▼</span>
                ) : (
                  "N/A"
                )}
              </td>
              <td className="px-4 py-[10px]">
                {transaction.date ? formatDate(transaction.date) : "N/A"}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default StockDetailInsiderTransaction;
