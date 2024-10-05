import React from "react";

const InsiderTransactionsFilters = ({
  selectedInsiderName,
  selectedTradeType,
  selectedTransactionDate,
  handleInsiderNameChange,
  handleTradeTypeChange,
  handleTransactionDateChange,
}) => {
  // List of insider names
  const insiderNames = [
    "All",
    "Parker Thomas H",
    "ESTEPA, JORGE",
    "Walker Kathy E",
    "Parker, Thomas Howard",
    "Huber Gary C",
    "Walker, Kathy E.",
    "Goplerud Penne A",
    "Huber, Gary Chase",
    "Henderson, Marc Charles",
    "Goplerud, Penne Ann",
  ];

  // List of trade types
  const tradeTypes = [
    "All",
    "S - Sale+OE",
    "10 - Acquisition or disposition in the public market",
  ];

  return (
    <div className="overflow-x-auto pb-2">
      <div className="flex gap-x-4 flex-nowrap mt-3">
        {/* Filter by Insider Name */}
        <div className="relative w-48 flex flex-col mb-6">
          <label
            htmlFor="insiderName"
            className="absolute top-[-8px] left-[8px] px-1 bg-black1 text-lime1 text-[0.7rem] rounded-lg"
          >
            Insider Name
          </label>
          <select
            id="insiderName"
            value={selectedInsiderName}
            onChange={handleInsiderNameChange}
            className="p-2 bg-black1 text-white rounded border border-gray-400/10 focus:outline-none"
          >
            {/* <option value="All">All</option> */}
            {insiderNames.map((name) => (
              <option key={name} value={name}>
                {name}
              </option>
            ))}
          </select>
        </div>

        {/* Filter by Trade Type */}
        <div className="relative w-48 flex flex-col mb-6">
          <label
            htmlFor="tradeType"
            className="absolute top-[-8px] left-[8px] px-1 bg-black1 text-lime1 text-[0.7rem] rounded-lg"
          >
            Trade Type
          </label>
          <select
            id="tradeType"
            value={selectedTradeType}
            onChange={handleTradeTypeChange}
            className="p-2 bg-black1 text-white rounded border border-gray-400/10 focus:outline-none"
          >
            {/* <option value="All">All</option> */}
            {tradeTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        {/* Filter by Transaction Date */}
        <div className="relative w-48 flex flex-col mb-6">
          <label
            htmlFor="transactionDate"
            className="absolute top-[-8px] left-[8px] px-1 bg-black1 text-lime1 text-[0.7rem] rounded-lg"
          >
            Transaction Date
          </label>
          <input
            type="date"
            id="transactionDate"
            value={selectedTransactionDate}
            onChange={handleTransactionDateChange}
            className="p-2 bg-black1 text-white rounded border border-gray-400/10 focus:outline-none"
          />
        </div>
      </div>
    </div>
  );
};

export default InsiderTransactionsFilters;
