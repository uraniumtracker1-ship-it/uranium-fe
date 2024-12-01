// import React from "react";

// const AusInsiderTransactionsFilters = ({
//   selectedTicker,
//   selectedStartDate,
//   selectedEndDate,
//   handleStartDateChange,
//   handleEndDateChange,
//   handleTickerChange,
// }) => {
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

//   return (
//     <div className="overflow-x-auto pb-2">
//       <div className="flex gap-x-4 flex-nowrap mt-3">
//         {/* Filter by Ticker */}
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
  selectedTicker,
  selectedCompanyName,
  selectedStartDate,
  selectedEndDate,
  selectedSortColumn,
  selectedSortDirection,
  handleTickerChange,
  handleCompanyNameChange,
  handleStartDateChange,
  handleEndDateChange,
  handleSortChange,
}) => {
  // Predefined ticker options remain the same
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

  // Modify this to dynamically generate company options if possible
  const company_options = [
    "BHP Group",
    "Boss Energy",
    "Paladin Energy",
    "Peninsula Energy",
    "Alligator Energy",
    "Aura Energy",
    "Bannerman Energy",
    "Deep Yellow",
    "Lotus Resources",
    "Adavale Resources",
    "Anson Resources",
    "Auking Mining",
    "Aurora Energy Metals",
    "Berkeley Energia",
    "Cauldron Energy",
    "Devex Resources",
    "Elevate Uranium",
    "Energy Metals",
    "Gladiator Resources",
    "Global Uranium and Enrichment",
    "Gti Energy",
    "Kingsland Minerals",
    "Moab Minerals",
    "Norfolk Metals",
    "Superior Resources",
    "Terra Uranium",
    "Uvre",
    "Thunderbird Resources",
    "Silex Systems",
    // Add more company names from your actual data
  ];

  const sortOptions = [
    { value: "value", label: "Transaction Amount" },
    { value: "date", label: "Transaction Date" },
  ];

  return (
    <div className="overflow-x-auto pb-2">
      <div className="flex flex-wrap gap-x-4 gap-y-2 mt-3">
        {/* Ticker filter remains the same */}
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

        {/* Company Name filter */}
        <div className="relative w-34 flex flex-col mb-6">
          <label
            htmlFor="companyName"
            className="absolute top-[-8px] left-[8px] px-1 bg-white text-green text-[0.7rem] rounded-lg"
          >
            Company Name
          </label>
          <select
            id="companyName"
            value={selectedCompanyName}
            onChange={handleCompanyNameChange}
            className="p-2 bg-white text-black1/90 rounded border border-date/10 focus:outline-none"
          >
            <option value="">All Companies</option>
            {company_options.map((company) => (
              <option key={company} value={company}>
                {company}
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

        {/* Sort Dropdown */}
        <div className="relative w-34 flex flex-col mb-6">
          <label
            htmlFor="sortColumn"
            className="absolute top-[-8px] left-[8px] px-1 bg-white text-green text-[0.7rem] rounded-lg"
          >
            Sort By
          </label>
          <select
            id="sortColumn"
            value={`${selectedSortColumn}-${selectedSortDirection}`}
            onChange={handleSortChange}
            className="p-2 bg-white text-black1/90 rounded border border-date/10 focus:outline-none"
          >
            <option value="">No Sorting</option>
            {sortOptions.map((option) => (
              <>
                <option
                  key={`${option.value}-asc`}
                  value={`${option.value}-asc`}
                >
                  {option.label} (Ascending)
                </option>
                <option
                  key={`${option.value}-desc`}
                  value={`${option.value}-desc`}
                >
                  {option.label} (Descending)
                </option>
              </>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
};

export default AusInsiderTransactionsFilters;
