// import React from "react";

// const AusInsiderTransactionsFilters = ({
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
//     "BHP",
//     "BOE",
//     "PDN",
//     "PEN",
//     "AGE",
//     "AEE",
//     "BMN",
//     "DYL",
//     "LOT",
//     "ADD",
//     "ASN",
//     "AKN",
//     "1AE",
//     "BKY",
//     "CXU",
//     "DEV",
//     "EL8",
//     "EME",
//     "GLA",
//     "GUE",
//     "GTR",
//     "KNG",
//     "MOM",
//     "NFL",
//     "SPQ",
//     "T92",
//     "UVA",
//     "THB",
//     "SLX",
//   ];

//   // Modify this to dynamically generate company options if possible
//   const company_options = [
//     "BHP Group",
//     "Boss Energy",
//     "Paladin Energy",
//     "Peninsula Energy",
//     "Alligator Energy",
//     "Aura Energy",
//     "Bannerman Energy",
//     "Deep Yellow",
//     "Lotus Resources",
//     "Adavale Resources",
//     "Anson Resources",
//     "Auking Mining",
//     "Aurora Energy Metals",
//     "Berkeley Energia",
//     "Cauldron Energy",
//     "Devex Resources",
//     "Elevate Uranium",
//     "Energy Metals",
//     "Gladiator Resources",
//     "Global Uranium and Enrichment",
//     "Gti Energy",
//     "Kingsland Minerals",
//     "Moab Minerals",
//     "Norfolk Metals",
//     "Superior Resources",
//     "Terra Uranium",
//     "Uvre",
//     "Thunderbird Resources",
//     "Silex Systems",
//     // Add more company names from your actual data
//   ];

//   const sortOptions = [
//     { value: "value", label: "Transaction Amount" },
//     { value: "date", label: "Transaction Date" },
//   ];

//   return (
//     <div className="overflow-x-auto pb-2">
//       <div className="flex flex-nowrap gap-x-4 gap-y-2 mt-3">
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
//             Company Name
//           </label>
//           <select
//             id="companyName"
//             value={selectedCompanyName}
//             onChange={handleCompanyNameChange}
//             className="p-2 bg-white text-black1/90 rounded border border-date/10 focus:outline-none"
//           >
//             <option value="">All Companies</option>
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

// export default AusInsiderTransactionsFilters;

import React from "react";

const AusInsiderTransactionsFilters = ({
  insiderTransactionsData = [],
  selectedTicker,
  selectedCompanyName,
  selectedDirector,
  selectedTradeType,
  selectedStartDate,
  selectedEndDate,
  handleTickerChange,
  handleCompanyNameChange,
  handleDirectorChange,
  handleTradeTypeChange,
  handleStartDateChange,
  handleEndDateChange,
}) => {
  // Extract unique values from the API data
  const getUniqueValues = (field) => {
    const uniqueValues = [
      ...new Set(insiderTransactionsData.map((item) => item[field])),
    ];
    return ["All", ...uniqueValues.filter(Boolean).sort()];
  };

  const tickers = getUniqueValues("ticker");
  const companies = getUniqueValues("company_name");
  const directors = getUniqueValues("director");
  const tradeTypes = getUniqueValues("trade_type");

  // Common styles for inputs
  const commonInputStyles =
    "h-[40px] p-2 bg-white text-black1/90 rounded border border-date/10 focus:outline-none text-sm w-32";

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
          <option key={option} value={option === "All" ? "" : option}>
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
          id="ticker"
          label="Ticker"
          value={selectedTicker}
          onChange={handleTickerChange}
          options={tickers}
        />

        <FilterDropdown
          id="companyName"
          label="Company Name"
          value={selectedCompanyName}
          onChange={handleCompanyNameChange}
          options={companies}
        />

        <FilterDropdown
          id="director"
          label="Director"
          value={selectedDirector}
          onChange={handleDirectorChange}
          options={directors}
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

export default AusInsiderTransactionsFilters;
