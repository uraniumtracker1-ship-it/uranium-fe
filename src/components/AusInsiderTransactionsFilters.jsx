import React from "react";

const AusInsiderTransactionsFilters = ({
  selectedTicker,
  selectedStartDate,
  selectedEndDate,
  handleStartDateChange,
  handleEndDateChange,
  handleTickerChange,
}) => {
  const ticker_options = [
    "BHP",
    "BOE",
    "PDN",
    "PEN",
    "AGE",
    "AEE",
    "BMN",
    "DYL",
    "LOT",
    "ADD",
    "ASN",
    "AKN",
    "1AE",
    "BKY",
    "CXU",
    "DEV",
    "EL8",
    "EME",
    "GLA",
    "GUE",
    "GTR",
    "KNG",
    "MOM",
    "NFL",
    "SPQ",
    "T92",
    "UVA",
    "THB",
    "SLX",
  ];

  return (
    <div className="overflow-x-auto pb-2">
      <div className="flex gap-x-4 flex-nowrap mt-3">
        {/* Filter by Ticker */}
        <div className="relative w-28 flex flex-col mb-6">
          <label
            htmlFor="ticker"
            className="absolute top-[-8px] left-[8px] px-1 bg-white text-green text-[0.7rem] rounded-lg"
          >
            Ticker
          </label>
          <select
            id="ticker"
            value={selectedTicker}
            onChange={handleTickerChange}
            className="p-2 bg-white text-black1/90 rounded border border-date/10 focus:outline-none"
          >
            <option value="">All Tickers</option>
            {ticker_options.map((ticker) => (
              <option key={ticker} value={ticker}>
                {ticker}
              </option>
            ))}
          </select>
        </div>

        {/* Filter by Start Date */}
        <div className="relative w-34 flex flex-col mb-6">
          <label
            htmlFor="startDate"
            className="absolute top-[-8px] left-[8px] px-1 bg-white text-green text-[0.7rem] rounded-lg"
          >
            Start Date
          </label>
          <input
            type="date"
            id="startDate"
            value={selectedStartDate}
            onChange={handleStartDateChange}
            className="p-2 bg-white text-black1/90 rounded border border-date/10 focus:outline-none"
          />
        </div>

        {/* Filter by End Date */}
        <div className="relative w-34 flex flex-col mb-6">
          <label
            htmlFor="endDate"
            className="absolute top-[-8px] left-[8px] px-1 bg-white text-green text-[0.7rem] rounded-lg"
          >
            End Date
          </label>
          <input
            type="date"
            id="endDate"
            value={selectedEndDate}
            onChange={handleEndDateChange}
            className="p-2 bg-white text-black1/90 rounded border border-date/10 focus:outline-none"
          />
        </div>
      </div>
    </div>
  );
};

export default AusInsiderTransactionsFilters;
