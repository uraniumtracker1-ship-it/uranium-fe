import React from "react";

const InsiderTransactionsFilters = ({
  selectedInsiderName,
  selectedTradeType,
  selectedStartDate,
  selectedEndDate,
  handleInsiderNameChange,
  handleTradeTypeChange,
  handleStartDateChange,
  handleEndDateChange,
  handleCountryChange,
  handleSymbolChange,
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
    "P - Purchase",
    "S - Sale",
    "S - Sale+OE",
    "O - Other",
  ];

  // Add lists for Country and Symbol options (Replace with actual data)
  const countries = ["All", "US", "Canada"];
  const symbols = [
    "All",
    "UUUU",
    "UEC",
    "URG",
    "LEU",
    "LTBR",
    "CCO",
    "NXE",
    "DML",
    "EFR",
    "U",
    "FCU",
    "URE",
    "GLO",
    "ISO",
    "URC",
    "EU",
    "SYH",
    "UEX",
    "AZZ",
    "LAM",
    "GXU",
    "FSY",
    "MGA",
    "CVV",
  ];

  return (
    <div className="overflow-x-auto pb-2">
      <div className="flex gap-x-4 flex-nowrap mt-3">
        {/* Filter by Insider Name */}
        {/* <div className="relative w-48 flex flex-col mb-6">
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
            {insiderNames.map((name) => (
              <option key={name} value={name}>
                {name}
              </option>
            ))}
          </select>
        </div> */}

        {/* Filter by Country */}
        <div className="relative w-48 flex flex-col mb-6">
          <label
            htmlFor="country"
            className="absolute top-[-8px] left-[8px] px-1 bg-black1 text-lime1 text-[0.7rem] rounded-lg"
          >
            Country
          </label>
          <select
            id="country"
            onChange={handleCountryChange}
            className="p-2 bg-black1 text-white rounded border border-gray-400/10 focus:outline-none"
          >
            {countries.map((country) => (
              <option key={country} value={country}>
                {country}
              </option>
            ))}
          </select>
        </div>

        {/* Filter by Symbol */}
        <div className="relative w-48 flex flex-col mb-6">
          <label
            htmlFor="symbol"
            className="absolute top-[-8px] left-[8px] px-1 bg-black1 text-lime1 text-[0.7rem] rounded-lg"
          >
            Symbol
          </label>
          <select
            id="symbol"
            onChange={handleSymbolChange}
            className="p-2 bg-black1 text-white rounded border border-gray-400/10 focus:outline-none"
          >
            {symbols.map((symbol) => (
              <option key={symbol} value={symbol}>
                {symbol}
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
            {tradeTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        {/* Filter by Start Date */}
        <div className="relative w-48 flex flex-col mb-6">
          <label
            htmlFor="startDate"
            className="absolute top-[-8px] left-[8px] px-1 bg-black1 text-lime1 text-[0.7rem] rounded-lg"
          >
            Start Date
          </label>
          <input
            type="date"
            id="startDate"
            value={selectedStartDate}
            onChange={handleStartDateChange}
            className="p-2 bg-black1 text-white rounded border border-gray-400/10 focus:outline-none"
          />
        </div>

        {/* Filter by End Date */}
        <div className="relative w-48 flex flex-col mb-6">
          <label
            htmlFor="endDate"
            className="absolute top-[-8px] left-[8px] px-1 bg-black1 text-lime1 text-[0.7rem] rounded-lg"
          >
            End Date
          </label>
          <input
            type="date"
            id="endDate"
            value={selectedEndDate}
            onChange={handleEndDateChange}
            className="p-2 bg-black1 text-white rounded border border-gray-400/10 focus:outline-none"
          />
        </div>
      </div>
    </div>
  );
};

export default InsiderTransactionsFilters;
