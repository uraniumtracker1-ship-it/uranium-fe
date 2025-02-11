// import React, { useState } from "react";

// const CanadaInsiderTransactionsFilters = ({
//   selectedInsiderName,
//   selectedTradeType,
//   selectedStartDate,
//   selectedEndDate,
//   handleInsiderNameChange,
//   handleTradeTypeChange,
//   handleStartDateChange,
//   handleEndDateChange,
//   handleSymbolChange,
// }) => {
//   // List of insider names
//   const insiderNames = [
//     "All",
//     "Parker Thomas H",
//     "ESTEPA, JORGE",
//     "Walker Kathy E",
//     "Parker, Thomas Howard",
//     "Huber Gary C",
//     "Walker, Kathy E.",
//     "Goplerud Penne A",
//     "Huber, Gary Chase",
//     "Henderson, Marc Charles",
//     "Goplerud, Penne Ann",
//   ];

//   // List of trade types
//   const tradeTypes = ["All", "Purchase", "Sale"];

//   // Only US symbols
//   const symbols = [
//     "All",
//     "NXE",
//     "DML",
//     "EFR",
//     "U",
//     "FCU",
//     "URE",
//     "GLO",
//     "ISO",
//     "URC",
//     "EU",
//     "SYH",
//     "UEX",
//     "AZZ",
//     "LAM",
//     "GXU",
//     "FSY",
//     "MGA",
//     "CVV",
//     "DDN",
//     "GXU",
//     "NXE",
//     "WUC",
//     "SNR",
//     "SASK",
//     "ABA",
//     "AL",
//     "CCO",
//     "LI",
//     "AEC",
//     "API",
//     "ATOM",
//     "AAZ",
//     "FIND",
//     "NCLR",
//     "BSK",
//     "CVV",
//     "CARM",
//     "CAT",
//     "COSA",
//     "DMX",
//     "FUU",
//     "URM",
//     "FSY",
//     "FOR",
//     "FMC",
//     "GCOM",
//     "ISO",
//     "KIP",
//     "UUSA",
//     "LAM",
//     "GREN",
//     "MAW",
//     "MGA",
//     "M",
//     "NEXU",
//     "NF",
//     "PEGA",
//     "PUR",
//     "UX",
//     "PTU",
//     "CAKE",
//     "RSH",
//     "SASY",
//     "SKRR",
//     "SYH",
//     "STUD",
//     "STND",
//     "SUU",
//     "SMC",
//     "TCEC",
//     "TRAC",
//     "TMC",
//     "VO",
//     "WRI",
//     "URNM",
//     "URNJ",
//     "SPUT",
//     "URC",
//   ];

//   return (
//     <div className="overflow-x-auto pb-2">
//       <div className="flex gap-x-4 flex-nowrap mt-3">
//         {/* Filter by Symbol */}
//         <div className="relative w-28 flex flex-col mb-6">
//           <label
//             htmlFor="symbol"
//             className="absolute top-[-8px] left-[8px] px-1 bg-white text-green text-[0.7rem] rounded-lg"
//           >
//             Symbol
//           </label>
//           <select
//             id="symbol"
//             onChange={handleSymbolChange}
//             className="p-2 bg-white text-black1/90 rounded border border-date/10 focus:outline-none"
//           >
//             {symbols.map((symbol) => (
//               <option key={symbol} value={symbol}>
//                 {symbol}
//               </option>
//             ))}
//           </select>
//         </div>

//         {/* Filter by Trade Type */}
//         <div className="relative w-28 flex flex-col mb-6">
//           <label
//             htmlFor="tradeType"
//             className="absolute top-[-8px] left-[8px] px-1 bg-white text-green text-[0.7rem] rounded-lg"
//           >
//             Trade Type
//           </label>
//           <select
//             id="tradeType"
//             value={selectedTradeType}
//             onChange={handleTradeTypeChange}
//             className="p-2 bg-white text-black1/90 rounded border border-date/10 focus:outline-none"
//           >
//             {tradeTypes.map((type) => (
//               <option key={type} value={type}>
//                 {type}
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
//             Start Date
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
//             End Date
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
// import React from "react";

// const CanadaInsiderTransactionsFilters = ({
//   insiderTransactionsData,
//   selectedCompanyName,
//   selectedTicker,
//   selectedInsiderName,
//   selectedTitle,
//   selectedTradeType,
//   selectedStartDate,
//   selectedEndDate,
//   handleCompanyNameChange,
//   handleTickerChange,
//   handleInsiderNameChange,
//   handleTitleChange,
//   handleTradeTypeChange,
//   handleStartDateChange,
//   handleEndDateChange,
// }) => {
//   // Extract unique values for each filter
//   const getUniqueValues = (field) => {
//     const values = new Set(
//       insiderTransactionsData.map((item) => item[field]).filter(Boolean)
//     );
//     return ["All", ...Array.from(values).sort()];
//   };

//   const companyNames = getUniqueValues("company_name");
//   const tickers = getUniqueValues("ticker");
//   const insiderNames = getUniqueValues("insider_name");
//   const titles = getUniqueValues("title");
//   const tradeTypes = getUniqueValues("trade_type");

//   // Common styles for both select and input elements
//   const commonInputStyles =
//     "h-[40px] p-2 bg-white text-black1/90 rounded border border-date/10 focus:outline-none text-sm w-36";

//   const FilterDropdown = ({ id, label, value, onChange, options }) => (
//     <div className="relative w-34 flex flex-col mb-6">
//       <label
//         htmlFor={id}
//         className="absolute top-[-8px] left-[8px] px-1 bg-white text-green text-[0.7rem] rounded-lg z-10"
//       >
//         {label}
//       </label>
//       <select
//         id={id}
//         value={value}
//         onChange={onChange}
//         className={commonInputStyles}
//       >
//         {options.map((option) => (
//           <option key={option} value={option}>
//             {option}
//           </option>
//         ))}
//       </select>
//     </div>
//   );

//   return (
//     <div className="overflow-x-auto pb-2">
//       <div className="flex gap-x-4 flex-nowrap mt-3">
//         <FilterDropdown
//           id="companyName"
//           label="Company Name"
//           value={selectedCompanyName}
//           onChange={handleCompanyNameChange}
//           options={companyNames}
//         />

//         <FilterDropdown
//           id="ticker"
//           label="Ticker"
//           value={selectedTicker}
//           onChange={handleTickerChange}
//           options={tickers}
//         />

//         <FilterDropdown
//           id="insiderName"
//           label="Insider Name"
//           value={selectedInsiderName}
//           onChange={handleInsiderNameChange}
//           options={insiderNames}
//         />

//         <FilterDropdown
//           id="title"
//           label="Title"
//           value={selectedTitle}
//           onChange={handleTitleChange}
//           options={titles}
//         />

//         <FilterDropdown
//           id="tradeType"
//           label="Trade Type"
//           value={selectedTradeType}
//           onChange={handleTradeTypeChange}
//           options={tradeTypes}
//         />

//         <div className="relative w-34 flex flex-col mb-6">
//           <label
//             htmlFor="startDate"
//             className="absolute top-[-8px] left-[8px] px-1 bg-white text-green text-[0.7rem] rounded-lg z-10"
//           >
//             Start Date
//           </label>
//           <input
//             type="date"
//             id="startDate"
//             value={selectedStartDate}
//             onChange={handleStartDateChange}
//             className={commonInputStyles}
//           />
//         </div>

//         <div className="relative w-34 flex flex-col mb-6">
//           <label
//             htmlFor="endDate"
//             className="absolute top-[-8px] left-[8px] px-1 bg-white text-green text-[0.7rem] rounded-lg z-10"
//           >
//             End Date
//           </label>
//           <input
//             type="date"
//             id="endDate"
//             value={selectedEndDate}
//             onChange={handleEndDateChange}
//             className={commonInputStyles}
//           />
//         </div>
//       </div>
//     </div>
//   );
// };

// export default CanadaInsiderTransactionsFilters;

import React from "react";

const CanadaInsiderTransactionsFilters = ({
  insiderTransactionsData,
  selectedCompanyName,
  selectedTicker,
  selectedInsiderName,
  selectedTitle,
  selectedTradeType,
  selectedStartDate,
  selectedEndDate,
  handleCompanyNameChange,
  handleTickerChange,
  handleInsiderNameChange,
  handleTitleChange,
  handleTradeTypeChange,
  handleStartDateChange,
  handleEndDateChange,
}) => {
  const getUniqueValues = (field) => {
    const values = new Set(
      insiderTransactionsData.map((item) => item[field]).filter(Boolean)
    );
    return ["All", ...Array.from(values).sort()];
  };

  const companyNames = getUniqueValues("company_name");
  const tickers = getUniqueValues("ticker");
  const insiderNames = getUniqueValues("insider_name");
  const titles = getUniqueValues("title");
  const tradeTypes = getUniqueValues("trade_type");

  // Common styles with fixed width and text truncation
  const commonInputStyles =
    "h-[40px] p-2 bg-white text-black1/90 rounded border border-date/10 focus:outline-none text-sm w-36";

  // Style for option elements to handle long text
  const optionStyles = "text-ellipsis overflow-hidden";

  const FilterDropdown = ({ id, label, value, onChange, options }) => (
    <div className="relative flex flex-col mb-6">
      <label
        htmlFor={id}
        className="absolute top-[-8px] left-[8px] px-1 bg-white text-green text-[0.7rem] rounded-lg z-10"
      >
        {label}
      </label>
      <select
        id={id}
        value={value}
        onChange={onChange}
        className={commonInputStyles}
      >
        {options.map((option) => (
          <option key={option} value={option} className={optionStyles}>
            {option}
          </option>
        ))}
      </select>
    </div>
  );

  return (
    <div className="overflow-x-auto pb-2">
      <div className="flex gap-x-4 flex-nowrap mt-3">
        <FilterDropdown
          id="companyName"
          label="Company Name"
          value={selectedCompanyName}
          onChange={handleCompanyNameChange}
          options={companyNames}
        />

        <FilterDropdown
          id="ticker"
          label="Ticker"
          value={selectedTicker}
          onChange={handleTickerChange}
          options={tickers}
        />

        <FilterDropdown
          id="insiderName"
          label="Insider Name"
          value={selectedInsiderName}
          onChange={handleInsiderNameChange}
          options={insiderNames}
        />

        <FilterDropdown
          id="title"
          label="Title"
          value={selectedTitle}
          onChange={handleTitleChange}
          options={titles}
        />

        <FilterDropdown
          id="tradeType"
          label="Trade Type"
          value={selectedTradeType}
          onChange={handleTradeTypeChange}
          options={tradeTypes}
        />

        <div className="relative flex flex-col mb-6">
          <label
            htmlFor="startDate"
            className="absolute top-[-8px] left-[8px] px-1 bg-white text-green text-[0.7rem] rounded-lg z-10"
          >
            Start Date
          </label>
          <input
            type="date"
            id="startDate"
            value={selectedStartDate}
            onChange={handleStartDateChange}
            className={commonInputStyles}
          />
        </div>

        <div className="relative flex flex-col mb-6">
          <label
            htmlFor="endDate"
            className="absolute top-[-8px] left-[8px] px-1 bg-white text-green text-[0.7rem] rounded-lg z-10"
          >
            End Date
          </label>
          <input
            type="date"
            id="endDate"
            value={selectedEndDate}
            onChange={handleEndDateChange}
            className={commonInputStyles}
          />
        </div>
      </div>
    </div>
  );
};

export default CanadaInsiderTransactionsFilters;
