// import React from "react";
// import TableInsiderTransactions from "./TableInsiderTransactions";
// import InsiderTransactionsFilters from "./InsiderTransactionsFilters";

// const InvestmentsInsiderTransaction = ({ insiderTransactionsData }) => {
//   return (
//     <div className="bg-zinc-800/30 p-8 rounded-md mb-7">
//       <h2 className="flex items-center text-[1rem] md:text-[1.4rem] frank mb-6 font-medium text-white capitalize">
//         Uranium Insider Transactions
//       </h2>
//       <InsiderTransactionsFilters />
//       <TableInsiderTransactions homeData={insiderTransactionsData} rows={-1} />
//     </div>
//   );
// };

// export default InvestmentsInsiderTransaction;

import React, { useState } from "react";
import TableInsiderTransactions from "./TableInsiderTransactions";
import InsiderTransactionsFilters from "./InsiderTransactionsFilters";

const InvestmentsInsiderTransaction = ({ insiderTransactionsData }) => {
  // State for filters
  const [selectedInsiderName, setSelectedInsiderName] = useState("");
  const [selectedTradeType, setSelectedTradeType] = useState("");
  const [selectedTransactionDate, setSelectedTransactionDate] = useState("");

  // Handlers for filter changes
  const handleInsiderNameChange = (e) => {
    setSelectedInsiderName(e.target.value);
  };

  const handleTradeTypeChange = (e) => {
    setSelectedTradeType(e.target.value);
  };

  const handleTransactionDateChange = (e) => {
    setSelectedTransactionDate(e.target.value);
  };

  // Function to filter the data based on selected filters
  const filteredTransactions = insiderTransactionsData.filter((transaction) => {
    const insiderNameMatch =
      selectedInsiderName === "All" ||
      selectedInsiderName === "" ||
      (transaction.insider_name?.toLowerCase().trim() || "").includes(
        selectedInsiderName.toLowerCase().trim()
      );

    const tradeTypeMatch =
      selectedTradeType === "All" ||
      selectedTradeType === "" ||
      transaction.trade_type?.toLowerCase().trim() ===
        selectedTradeType.toLowerCase().trim();

    const transactionDateMatch =
      selectedTransactionDate === "" ||
      transaction.transaction_date === selectedTransactionDate;

    return insiderNameMatch && tradeTypeMatch && transactionDateMatch;
  });
  return (
    <div className="bg-zinc-800/30 p-8 rounded-md mb-7">
      <h2 className="flex items-center text-[1rem] md:text-[1.4rem] frank mb-6 font-medium text-white capitalize">
        Uranium Insider Transactions
      </h2>

      {/* Pass the state and handlers as props to the filter component */}
      <InsiderTransactionsFilters
        selectedInsiderName={selectedInsiderName}
        selectedTradeType={selectedTradeType}
        selectedTransactionDate={selectedTransactionDate}
        handleInsiderNameChange={handleInsiderNameChange}
        handleTradeTypeChange={handleTradeTypeChange}
        handleTransactionDateChange={handleTransactionDateChange}
      />

      {/* Pass the filtered data to the table */}
      <TableInsiderTransactions homeData={filteredTransactions} rows={-1} />
    </div>
  );
};

export default InvestmentsInsiderTransaction;
