// import React from "react";

// const CanadaInsiderTransactionsFilters = ({
//   selectedTicker,
//   selectedCompanyName,
//   selectedStartDate,
//   selectedEndDate,
//   handleTickerChange,
//   handleCompanyNameChange,
//   handleStartDateChange,
//   handleEndDateChange,
// }) => {
//   // Predefined ticker options remain the same
//   const ticker_options = [
//     "U",
//     "CAT",
//     "PEGA",
//     "ATOM",
//     "FOR",
//     "AL",
//     "MGA",
//     "FMC",
//     "EU",
//     "AZZ",
//     "CCO",
//   ];

//   // Modify this to dynamically generate company options if possible
//   const company_options = [
//     "The Felix",
//     "Bar-Zeev Tomer",
//     "DICKINSON DANIEL M",
//     "Bar-Zeev Tomer",
//     "Johnson Gerald",
//     "STILLWELL KENNETH",
//     "Akgonul Rifat Kerim",
//     "KOUNINIS EFSTATHIOS A",
//     "TREFLER ALAN",
//     "Trefler Leon",
//     "Higgins John Gerard",
//     "Mears Robert J",
//     "BIBAUD SCOTT A.",
//     "Laurencio Francis",
//     "Fassino Anthony D.",
//     "Allen James Douglas",
//     "Levy Grant A",
//     "TOMNITZ DONALD J",
//     "SCHWAB SUSAN C",
//     "Magna International Inc.",
//     "Johnson Denise C",
//     "Creed Joseph E",
//     "Kaiser Jason",
//     "Khatibi Alex A",
//     "BONFIELD ANDREW R J",
//     "Gupta Anirma",
//     "Fish James C Jr",
//     "Korde Kishore",
//     "Parmer Elizabeth",
//     "Walker Mark Stephen",
//     "Oxley Anthony W",
//     "Jamieson Lisa H.",
//     "Nieuwoudt, Stacy",
//     "Raines John Mitchell",
//     "Pallash Robert C",
//     // Add more company names from your actual data
//   ];

//   const sortOptions = [
//     { value: "value", label: "Transaction Amount" },
//     { value: "date", label: "Transaction Date" },
//   ];

//   return (
//     <div className="overflow-x-auto pb-2">
//       <div className="flex flex-wrap gap-x-4 gap-y-2 mt-3">
//         {/* Ticker filter remains the same */}
//         <div className="relative w-28 flex flex-col mb-6">
//           <label
//             htmlFor="ticker"
//             className="absolute top-[-8px] left-[8px] px-1 bg-white text-green text-[0.7rem] rounded-lg"
//           >
//             Ticker
//           </label>
//           <select
//             id="ticker"
//             value={selectedTicker}
//             onChange={handleTickerChange}
//             className="p-2 bg-white text-black1/90 rounded border border-date/10 focus:outline-none"
//           >
//             <option value="">All Tickers</option>
//             {ticker_options.map((ticker) => (
//               <option key={ticker} value={ticker}>
//                 {ticker}
//               </option>
//             ))}
//           </select>
//         </div>

//         {/* Company Name filter */}
//         <div className="relative w-34 flex flex-col mb-6">
//           <label
//             htmlFor="companyName"
//             className="absolute top-[-8px] left-[8px] px-1 bg-white text-green text-[0.7rem] rounded-lg"
//           >
//             Insider Name
//           </label>
//           <select
//             id="companyName"
//             value={selectedCompanyName}
//             onChange={handleCompanyNameChange}
//             className="p-2 bg-white text-black1/90 rounded border border-date/10 focus:outline-none"
//           >
//             <option value="">All Insiders</option>
//             {company_options.map((company) => (
//               <option key={company} value={company}>
//                 {company}
//               </option>
//             ))}
//           </select>
//         </div>
//         {/* Filter by Start Date */}
//         <div className="relative w-34 flex flex-col mb-6">
//           <label
//             htmlFor="startDate"
//             className="absolute top-[-8px] left-[8px] px-1 bg-white text-green text-[0.7rem] rounded-lg"
//           >
//             Trans. Start Date
//           </label>
//           <input
//             type="date"
//             id="startDate"
//             value={selectedStartDate}
//             onChange={handleStartDateChange}
//             className="p-2 bg-white text-black1/90 rounded border border-date/10 focus:outline-none"
//           />
//         </div>

//         {/* Filter by End Date */}
//         <div className="relative w-34 flex flex-col mb-6">
//           <label
//             htmlFor="endDate"
//             className="absolute top-[-8px] left-[8px] px-1 bg-white text-green text-[0.7rem] rounded-lg"
//           >
//             Trans. End Date
//           </label>
//           <input
//             type="date"
//             id="endDate"
//             value={selectedEndDate}
//             onChange={handleEndDateChange}
//             className="p-2 bg-white text-black1/90 rounded border border-date/10 focus:outline-none"
//           />
//         </div>
//       </div>
//     </div>
//   );
// };

// export default CanadaInsiderTransactionsFilters;

import React, { useState } from "react";

const CanadaInsiderTransactionsFilters = ({
  selectedInsiderName,
  selectedTradeType,
  selectedStartDate,
  selectedEndDate,
  handleInsiderNameChange,
  handleTradeTypeChange,
  handleStartDateChange,
  handleEndDateChange,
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
  const tradeTypes = ["All", "Purchase", "Sale"];

  // Only US symbols
  const symbols = [
    "All",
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
    "DDN",
    "GXU",
    "NXE",
    "WUC",
    "SNR",
    "SASK",
    "ABA",
    "AL",
    "CCO",
    "LI",
    "AEC",
    "API",
    "ATOM",
    "AAZ",
    "FIND",
    "NCLR",
    "BSK",
    "CVV",
    "CARM",
    "CAT",
    "COSA",
    "DMX",
    "FUU",
    "URM",
    "FSY",
    "FOR",
    "FMC",
    "GCOM",
    "ISO",
    "KIP",
    "UUSA",
    "LAM",
    "GREN",
    "MAW",
    "MGA",
    "M",
    "NEXU",
    "NF",
    "PEGA",
    "PUR",
    "UX",
    "PTU",
    "CAKE",
    "RSH",
    "SASY",
    "SKRR",
    "SYH",
    "STUD",
    "STND",
    "SUU",
    "SMC",
    "TCEC",
    "TRAC",
    "TMC",
    "VO",
    "WRI",
    "URNM",
    "URNJ",
    "SPUT",
    "URC",
  ];

  return (
    <div className="overflow-x-auto pb-2">
      <div className="flex gap-x-4 flex-nowrap mt-3">
        {/* Filter by Symbol */}
        <div className="relative w-28 flex flex-col mb-6">
          <label
            htmlFor="symbol"
            className="absolute top-[-8px] left-[8px] px-1 bg-white text-green text-[0.7rem] rounded-lg"
          >
            Symbol
          </label>
          <select
            id="symbol"
            onChange={handleSymbolChange}
            className="p-2 bg-white text-black1/90 rounded border border-date/10 focus:outline-none"
          >
            {symbols.map((symbol) => (
              <option key={symbol} value={symbol}>
                {symbol}
              </option>
            ))}
          </select>
        </div>

        {/* Filter by Trade Type */}
        <div className="relative w-28 flex flex-col mb-6">
          <label
            htmlFor="tradeType"
            className="absolute top-[-8px] left-[8px] px-1 bg-white text-green text-[0.7rem] rounded-lg"
          >
            Trade Type
          </label>
          <select
            id="tradeType"
            value={selectedTradeType}
            onChange={handleTradeTypeChange}
            className="p-2 bg-white text-black1/90 rounded border border-date/10 focus:outline-none"
          >
            {tradeTypes.map((type) => (
              <option key={type} value={type}>
                {type}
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

export default CanadaInsiderTransactionsFilters;
