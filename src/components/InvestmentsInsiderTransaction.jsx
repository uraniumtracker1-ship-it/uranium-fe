import React from "react";
import TableInsiderTransactions from "./TableInsiderTransactions";

const InvestmentsInsiderTransaction = ({ insiderTransactionsData }) => {
  return (
    <div className="bg-zinc-800/30 p-8 rounded-md mb-7">
      <h2 className="flex items-center text-[1rem] md:text-[1.4rem] frank mb-6 font-medium text-white capitalize">
        Uranium Insider Transactions
      </h2>
      <TableInsiderTransactions homeData={insiderTransactionsData} rows={-1} />
    </div>
  );
};

export default InvestmentsInsiderTransaction;
