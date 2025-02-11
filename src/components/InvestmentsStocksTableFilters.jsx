// const StockFilters = ({
//   selectedTypes,
//   selectedExchanges,
//   selectedCountry,
//   selectedMineLocations,
//   selectedMarketCap,
//   selectedYTD,
//   urnmFilter,
//   urnjFilter,
//   uraFilter,
//   geigerFilter,
//   handleTypeChange,
//   handleExchangeChange,
//   handleCountryChange,
//   handleMineLocationChange,
//   handleMarketCapChange,
//   handleYTDChange,
//   handleUrnmFilterChange,
//   handleUrnjFilterChange,
//   handleUraFilterChange,
//   handleGeigerFilterChange,
// }) => {
//   // List of stock types
//   const stockTypes = [
//     "All",
//     "Primary Producers",
//     "Planned Producers",
//     "Junior/Exploration Companies",
//     "Uranium ETF",
//     "Uranium Funds",
//     "Physical Uranium Fund",
//     "Uranium Supply Chain",
//     "Uranium Royalty Company",
//   ];

//   // List of exchanges
//   const exchanges = [
//     "All",
//     "CSE",
//     "ASX",
//     "TSXV",
//     "LSE",
//     "NYSE",
//     "TSE",
//     "Hong Kong",
//     "Nasdaq",
//     "OTCMKTS",
//     "London",
//   ];

//   // List of countries for the Domiciled filter
//   const countries = [
//     "All",
//     "Australia",
//     "Canada",
//     "United Kingdom",
//     "USA",
//     "London",
//     "Hong Kong",
//     "kazakhstan",
//     "South Africa",
//     "Spain",
//   ];

//   // List of mine locations
//   const mineLocations = [
//     "All",
//     "USA",
//     "Canada",
//     "Australia",
//     "Namibia",
//     "Brazil",
//     "Sweden",
//     "kazakhstan",
//     "Mauritania",
//     "Niger",
//     "Zambia",
//     "Malawi",
//     "South Africa",
//     "Peru",
//     "Tanzania",
//     "Spain",
//     "Argentina",
//     "Senegal",
//   ];

//   // const marketCapOptions = [
//   //   { label: "All", value: "All" },
//   //   { label: "Below $1M", value: 1000000 },
//   //   { label: "$1M - $10M", value: [1000000, 10000000] },
//   //   { label: "$10M - $100M", value: [10000000, 100000000] },
//   //   { label: "$100M - $1B", value: [100000000, 1000000000] },
//   //   { label: "Above $1B", value: 1000000000 },
//   // ];
//   const marketCapOptions = [
//     { label: "All", value: "All" },
//     { label: "Below $1M", value: "0,1000000" },
//     { label: "$1M - $10M", value: "1000000,10000000" },
//     { label: "$10M - $100M", value: "10000000,100000000" },
//     { label: "$100M - $1B", value: "100000000,1000000000" },
//     { label: "Above $1B", value: "1000000000," },
//   ];

//   // Define YTD performance options
//   // const ytdOptions = [
//   //   { label: "All", value: "All" },
//   //   { label: "Below 0%", value: -1 },
//   //   { label: "0% to 50%", value: [0, 50] },
//   //   { label: "50% to 100%", value: [50, 100] },
//   //   { label: "Above 100%", value: 100 },
//   // ];

//   const ytdOptions = [
//     { label: "All", value: "All" },
//     { label: "Below 0%", value: "below0" },
//     { label: "0% to 50%", value: "0to50" },
//     { label: "50% to 100%", value: "50to100" },
//     { label: "Above 100%", value: "above100" },
//   ];

//   return (
//     <div className="overflow-x-auto pb-2 scroll-hidden">
//       {/* Flex container with nowrap to ensure everything stays in one line */}
//       <div className="flex gap-x-4 flex-nowrap mt-3">
//         {/* Filter by Stock Type */}
//         <div className="relative w-28 flex flex-col mb-6">
//           <label
//             htmlFor="type"
//             className="absolute top-[-8px] left-[8px] px-1 bg-white text-green text-[0.7rem] rounded-lg"
//           >
//             Stock Type
//           </label>
//           <select
//             id="type"
//             value={selectedTypes}
//             onChange={handleTypeChange}
//             className="p-2 bg-white text-black1 rounded border border-date/10 focus:outline-none "
//           >
//             <option value="" disabled>
//               Select Type
//             </option>
//             {stockTypes.map((type) => (
//               <option key={type} value={type}>
//                 {type}
//               </option>
//             ))}
//           </select>
//         </div>

//         {/* Filter by Stock Exchange */}
//         <div className="relative w-28 flex flex-col mb-6">
//           <label
//             htmlFor="exchange"
//             className="absolute top-[-8px] left-[8px] px-1 bg-white text-green text-[0.7rem] rounded-lg"
//           >
//             Stock Exchange
//           </label>
//           <select
//             id="exchange"
//             value={selectedExchanges}
//             onChange={handleExchangeChange}
//             className="p-2 bg-white text-black1 rounded border border-date/10 focus:outline-none "
//           >
//             <option value="" disabled>
//               Select Exchange
//             </option>
//             {exchanges.map((exchange) => (
//               <option key={exchange} value={exchange}>
//                 {exchange}
//               </option>
//             ))}
//           </select>
//         </div>

//         {/* Filter by Domiciled Country */}
//         <div className="relative w-28 flex flex-col mb-6">
//           <label
//             htmlFor="country"
//             className="absolute top-[-8px] left-[8px] px-1 bg-white text-green text-[0.7rem] rounded-lg"
//           >
//             Domiciled
//           </label>
//           <select
//             id="country"
//             value={selectedCountry}
//             onChange={handleCountryChange}
//             className="p-2 bg-white text-black1 rounded border border-date/10 focus:outline-none "
//           >
//             <option value="" disabled>
//               Select Country
//             </option>
//             {countries.map((country) => (
//               <option key={country} value={country}>
//                 {country}
//               </option>
//             ))}
//           </select>
//         </div>

//         {/* Filter by Mine Location */}
//         <div className="relative w-28 flex flex-col mb-6">
//           <label
//             htmlFor="mineLocation"
//             className="absolute top-[-8px] left-[8px] px-1 bg-white text-green text-[0.7rem] rounded-lg"
//           >
//             Mine Location
//           </label>
//           <select
//             id="mineLocation"
//             value={selectedMineLocations}
//             onChange={handleMineLocationChange}
//             className="p-2 bg-white text-black1 rounded border border-date/10 focus:outline-none "
//           >
//             <option value="" disabled>
//               Select Location
//             </option>
//             {mineLocations.map((location) => (
//               <option key={location} value={location}>
//                 {location}
//               </option>
//             ))}
//           </select>
//         </div>

//         {/* Filter by Market Cap */}
//         <div className="relative w-28 flex flex-col mb-6">
//           <label
//             htmlFor="marketCap"
//             className="absolute top-[-8px] left-[8px] px-1 bg-white text-green text-[0.7rem] rounded-lg"
//           >
//             Market Cap
//           </label>
//           <select
//             id="marketCap"
//             value={selectedMarketCap}
//             onChange={handleMarketCapChange}
//             className="p-2 bg-white text-black1 rounded border border-date/10 focus:outline-none "
//           >
//             <option value="" disabled>
//               Select Market Cap
//             </option>
//             {marketCapOptions.map(({ label, value }) => (
//               <option key={label} value={value}>
//                 {label}
//               </option>
//             ))}
//           </select>
//         </div>

//         {/* Filter by YTD Performance */}
//         <div className="relative w-28 flex flex-col mb-6">
//           <label
//             htmlFor="ytd"
//             className="absolute top-[-8px] left-[8px] px-1 bg-white text-green text-[0.7rem] rounded-lg"
//           >
//             YTD Performance
//           </label>
//           <select
//             id="ytd"
//             value={selectedYTD}
//             onChange={handleYTDChange}
//             className="p-2 bg-white text-black1 rounded border border-date/10 focus:outline-none "
//           >
//             <option value="" disabled>
//               Select YTD
//             </option>
//             {ytdOptions.map(({ label, value }) => (
//               <option key={label} value={value}>
//                 {label}
//               </option>
//             ))}
//           </select>
//         </div>

//         {/* URNM Filter */}
//         <div className="relative flex flex-col mb-6 w-28">
//           <label
//             htmlFor="urnm"
//             className="absolute top-[-8px] left-[8px] px-1 bg-white text-green text-[0.7rem] rounded-lg"
//           >
//             URNM
//           </label>
//           <select
//             id="urnm"
//             value={urnmFilter}
//             onChange={handleUrnmFilterChange}
//             className="p-2 bg-white text-black1 rounded border border-date/10 focus:outline-none"
//           >
//             <option value="">All</option>
//             <option value="Y">Y</option>
//             <option value="N">N</option>
//           </select>
//         </div>

//         {/* URNJ Filter */}
//         <div className="relative flex flex-col mb-6 w-28">
//           <label
//             htmlFor="urnj"
//             className="absolute top-[-8px] left-[8px] px-1 bg-white text-green text-[0.7rem] rounded-lg"
//           >
//             URNJ
//           </label>
//           <select
//             id="urnj"
//             value={urnjFilter}
//             onChange={handleUrnjFilterChange}
//             className="p-2 bg-white text-black1 rounded border border-date/10 focus:outline-none"
//           >
//             <option value="">All</option>
//             <option value="Y">Y</option>
//             <option value="N">N</option>
//           </select>
//         </div>

//         {/* URA Filter */}
//         <div className="relative flex flex-col mb-6 w-28">
//           <label
//             htmlFor="ura"
//             className="absolute top-[-8px] left-[8px] px-1 bg-white text-green text-[0.7rem] rounded-lg"
//           >
//             URA
//           </label>
//           <select
//             id="ura"
//             value={uraFilter}
//             onChange={handleUraFilterChange}
//             className="p-2 bg-white text-black1 rounded border border-date/10 focus:outline-none"
//           >
//             <option value="">All</option>
//             <option value="Y">Y</option>
//             <option value="N">N</option>
//           </select>
//         </div>

//         {/* Geiger Filter */}
//         {/* <div className="relative flex flex-col mb-6 w-28">
//           <label
//             htmlFor="geiger"
//             className="absolute top-[-8px] left-[8px] px-1 bg-white text-green text-[0.7rem] rounded-lg"
//           >
//             GEIGER
//           </label>
//           <select
//             id="geiger"
//             value={geigerFilter}
//             onChange={handleGeigerFilterChange}
//             className="p-2 bg-white text-black1 rounded border border-date/10 focus:outline-none"
//           >
//             <option value="">All</option>
//             <option value="Y">Y</option>
//             <option value="N">N</option>
//           </select>
//         </div> */}
//       </div>
//     </div>
//   );
// };
// export default StockFilters;

import React, { useMemo } from "react";

const StockFilters = ({
  stocksData, // Add this new prop to receive the full stock data
  selectedTypes,
  selectedExchanges,
  selectedCountry,
  selectedMineLocations,
  selectedMarketCap,
  selectedYTD,
  urnmFilter,
  urnjFilter,
  uraFilter,
  handleTypeChange,
  handleExchangeChange,
  handleCountryChange,
  handleMineLocationChange,
  handleMarketCapChange,
  handleYTDChange,
  handleUrnmFilterChange,
  handleUrnjFilterChange,
  handleUraFilterChange,
}) => {
  // Dynamically generate unique options from stock data
  const filterOptions = useMemo(() => {
    if (!stocksData?.length)
      return {
        stockTypes: [],
        exchanges: [],
        countries: [],
        mineLocations: [],
      };

    return {
      stockTypes: [
        "All",
        ...new Set(stocksData.map((stock) => stock.stock_type).filter(Boolean)),
      ].sort(),
      exchanges: [
        "All",
        ...new Set(
          stocksData.map((stock) => stock.stock_exchange).filter(Boolean)
        ),
      ].sort(),
      countries: [
        "All",
        ...new Set(stocksData.map((stock) => stock.domiciled).filter(Boolean)),
      ].sort(),
      mineLocations: [
        "All",
        ...new Set(
          stocksData.map((stock) => stock.mine_location).filter(Boolean)
        ),
      ].sort(),
    };
  }, [stocksData]);

  // Keep the existing market cap options as they're based on ranges
  const marketCapOptions = [
    { label: "All", value: "All" },
    { label: "Below $1M", value: "0,1000000" },
    { label: "$1M - $10M", value: "1000000,10000000" },
    { label: "$10M - $100M", value: "10000000,100000000" },
    { label: "$100M - $1B", value: "100000000,1000000000" },
    { label: "Above $1B", value: "1000000000," },
  ];

  // Keep the existing YTD options as they're based on ranges
  const ytdOptions = [
    { label: "All", value: "All" },
    { label: "Below 0%", value: "below0" },
    { label: "0% to 50%", value: "0to50" },
    { label: "50% to 100%", value: "50to100" },
    { label: "Above 100%", value: "above100" },
  ];

  return (
    <div className="overflow-x-auto pb-2 scroll-hidden">
      <div className="flex gap-x-4 flex-nowrap mt-3">
        {/* Filter by Stock Type */}
        <div className="relative w-28 flex flex-col mb-6">
          <label
            htmlFor="type"
            className="absolute top-[-8px] left-[8px] px-1 bg-white text-green text-[0.7rem] rounded-lg"
          >
            Stock Type
          </label>
          <select
            id="type"
            value={selectedTypes}
            onChange={handleTypeChange}
            className="p-2 bg-white text-black1 rounded border border-date/10 focus:outline-none"
          >
            <option value="" disabled>
              Select Type
            </option>
            {filterOptions.stockTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        {/* Filter by Stock Exchange */}
        <div className="relative w-34 flex flex-col mb-6">
          <label
            htmlFor="exchange"
            className="absolute top-[-8px] left-[8px] px-1 bg-white text-green text-[0.7rem] rounded-lg"
          >
            Stock Exchange
          </label>
          <select
            id="exchange"
            value={selectedExchanges}
            onChange={handleExchangeChange}
            className="p-2 bg-white text-black1 rounded border border-date/10 focus:outline-none"
          >
            <option value="" disabled>
              Select Exchange
            </option>
            {filterOptions.exchanges.map((exchange) => (
              <option key={exchange} value={exchange}>
                {exchange}
              </option>
            ))}
          </select>
        </div>

        {/* Filter by Domiciled Country */}
        <div className="relative w-28 flex flex-col mb-6">
          <label
            htmlFor="country"
            className="absolute top-[-8px] left-[8px] px-1 bg-white text-green text-[0.7rem] rounded-lg"
          >
            Domiciled
          </label>
          <select
            id="country"
            value={selectedCountry}
            onChange={handleCountryChange}
            className="p-2 bg-white text-black1 rounded border border-date/10 focus:outline-none"
          >
            <option value="" disabled>
              Select Country
            </option>
            {filterOptions.countries.map((country) => (
              <option key={country} value={country}>
                {country}
              </option>
            ))}
          </select>
        </div>

        {/* Filter by Mine Location */}
        <div className="relative w-28 flex flex-col mb-6">
          <label
            htmlFor="mineLocation"
            className="absolute top-[-8px] left-[8px] px-1 bg-white text-green text-[0.7rem] rounded-lg"
          >
            Mine Location
          </label>
          <select
            id="mineLocation"
            value={selectedMineLocations}
            onChange={handleMineLocationChange}
            className="p-2 bg-white text-black1 rounded border border-date/10 focus:outline-none"
          >
            <option value="" disabled>
              Select Location
            </option>
            {filterOptions.mineLocations.map((location) => (
              <option key={location} value={location}>
                {location}
              </option>
            ))}
          </select>
        </div>

        {/* Market Cap and YTD filters remain the same */}
        <div className="relative w-28 flex flex-col mb-6">
          <label
            htmlFor="marketCap"
            className="absolute top-[-8px] left-[8px] px-1 bg-white text-green text-[0.7rem] rounded-lg"
          >
            Market Cap
          </label>
          <select
            id="marketCap"
            value={selectedMarketCap}
            onChange={handleMarketCapChange}
            className="p-2 bg-white text-black1 rounded border border-date/10 focus:outline-none"
          >
            <option value="" disabled>
              Select Market Cap
            </option>
            {marketCapOptions.map(({ label, value }) => (
              <option key={label} value={value}>
                {label}
              </option>
            ))}
          </select>
        </div>

        <div className="relative w-28 flex flex-col mb-6">
          <label
            htmlFor="ytd"
            className="absolute top-[-8px] left-[8px] px-1 bg-white text-green text-[0.7rem] rounded-lg"
          >
            YTD Performance
          </label>
          <select
            id="ytd"
            value={selectedYTD}
            onChange={handleYTDChange}
            className="p-2 bg-white text-black1 rounded border border-date/10 focus:outline-none"
          >
            <option value="" disabled>
              Select YTD
            </option>
            {ytdOptions.map(({ label, value }) => (
              <option key={label} value={value}>
                {label}
              </option>
            ))}
          </select>
        </div>

        {/* URNM Filter */}
        <div className="relative flex flex-col mb-6 w-28">
          <label
            htmlFor="urnm"
            className="absolute top-[-8px] left-[8px] px-1 bg-white text-green text-[0.7rem] rounded-lg"
          >
            URNM
          </label>
          <select
            id="urnm"
            value={urnmFilter}
            onChange={handleUrnmFilterChange}
            className="p-2 bg-white text-black1 rounded border border-date/10 focus:outline-none"
          >
            <option value="">All</option>
            <option value="Y">Y</option>
            <option value="N">N</option>
          </select>
        </div>

        {/* URNJ Filter */}
        <div className="relative flex flex-col mb-6 w-28">
          <label
            htmlFor="urnj"
            className="absolute top-[-8px] left-[8px] px-1 bg-white text-green text-[0.7rem] rounded-lg"
          >
            URNJ
          </label>
          <select
            id="urnj"
            value={urnjFilter}
            onChange={handleUrnjFilterChange}
            className="p-2 bg-white text-black1 rounded border border-date/10 focus:outline-none"
          >
            <option value="">All</option>
            <option value="Y">Y</option>
            <option value="N">N</option>
          </select>
        </div>

        {/* URA Filter */}
        <div className="relative flex flex-col mb-6 w-28">
          <label
            htmlFor="ura"
            className="absolute top-[-8px] left-[8px] px-1 bg-white text-green text-[0.7rem] rounded-lg"
          >
            URA
          </label>
          <select
            id="ura"
            value={uraFilter}
            onChange={handleUraFilterChange}
            className="p-2 bg-white text-black1 rounded border border-date/10 focus:outline-none"
          >
            <option value="">All</option>
            <option value="Y">Y</option>
            <option value="N">N</option>
          </select>
        </div>
      </div>
    </div>
  );
};

export default StockFilters;
