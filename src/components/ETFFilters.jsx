// const ETFFilters = ({
//   selectedETFTypes,
//   selectedStockExchanges,
//   selectedCountry,
//   selectedMainLocation, // New prop for main mine location
//   selectedURNM,
//   selectedURNJ,
//   selectedURA,
//   selectedGEIGER,
//   handleETFTypeChange,
//   handleStockExchangeChange,
//   handleCountryChange,
//   handleMainLocationChange, // New handler for main mine location change
//   handleURNMChange,
//   handleURNJChange,
//   handleURAChange,
//   handleGEIGERChange,
// }) => {
//   // Sample dropdown values for ETF Filters (adjust as per your data)
//   const etfTypes = [
//     "All",
//     "Primary Producers",
//     "Junior/Exploration Companies",
//     "Uranium ETF",
//     "Physical Uranium Fund",
//     "Uranium Royalty Company",
//     "Uranium Funds",
//     "Uranium Supply Chain",
//     "Planned Producers",
//   ];

//   const etfCountries = [
//     "All",
//     "USA",
//     "Australia",
//     "Canada",
//     "Kazakhstan",
//     "South Africa",
//     "Spain",
//     "United Kingdom",
//     "Hong Kong",
//     "London",
//   ];

//   const etfStockExchange = [
//     "All",
//     "NASDAQ",
//     "ASX", // Australian Securities Exchange
//     "TSE", // Toronto Stock Exchange
//     "NYSE", // New York Stock Exchange
//     "London", // London Stock Exchange
//     "OTCMKTS", // Over-the-Counter Markets
//     "TSXV", // TSX Venture Exchange
//     "CSE", // Canadian Securities Exchange
//     "AIM", // Alternative Investment Market
//     "Hong Kong", // Hong Kong Stock Exchange
//     "LSE", // London Stock Exchange
//   ];

//   const etfMainLocation = [
//     "All",
//     "Australia",
//     "Canada",
//     "USA",
//     "Kazakhstan",
//     "Namibia",
//     "Mauritania",
//     "Niger",
//     "Zambia",
//     "Malawi",
//     "South Africa",
//     "Peru",
//     "Spain",
//     "Sweden",
//     "Senegal",
//     "Tanzania",
//     "Brazil",
//   ];

//   return (
//     <div className="overflow-x-auto pb-2">
//       {/* Flex container with nowrap to ensure everything stays in one line */}
//       <div className="flex gap-x-4 flex-nowrap mt-3">
//         {/* Filter by ETF Type */}
//         <div className="relative w-48 flex flex-col mb-6">
//           <label
//             htmlFor="etfType"
//             className="absolute top-[-8px] left-[8px] px-1 bg-black1 text-lime1 text-[0.7rem] rounded-lg"
//           >
//             Type
//           </label>
//           <select
//             id="etfType"
//             value={selectedETFTypes}
//             onChange={handleETFTypeChange}
//             className="p-2 bg-black1 text-white rounded border border-gray-400/10 focus:outline-none"
//           >
//             {/* <option value="" disabled>
//                 Select ETF Type
//               </option> */}
//             {etfTypes.map((type) => (
//               <option key={type} value={type}>
//                 {type}
//               </option>
//             ))}
//           </select>
//         </div>

//         {/* Filter by Country */}
//         <div className="relative w-48 flex flex-col mb-6">
//           <label
//             htmlFor="country"
//             className="absolute top-[-8px] left-[8px] px-1 bg-black1 text-lime1 text-[0.7rem] rounded-lg"
//           >
//             Country
//           </label>
//           <select
//             id="country"
//             value={selectedCountry}
//             onChange={handleCountryChange}
//             className="p-2 bg-black1 text-white rounded border border-gray-400/10 focus:outline-none"
//           >
//             {/* <option value="" disabled>
//                 Select Country
//               </option> */}
//             {etfCountries.map((country) => (
//               <option key={country} value={country}>
//                 {country}
//               </option>
//             ))}
//           </select>
//         </div>

//         {/* Filter by Exchange */}
//         <div className="relative w-48 flex flex-col mb-6">
//           <label
//             htmlFor="exchange"
//             className="absolute top-[-8px] left-[8px] px-1 bg-black1 text-lime1 text-[0.7rem] rounded-lg"
//           >
//             Stock Exchange
//           </label>
//           <select
//             id="exchange"
//             value={selectedStockExchanges}
//             onChange={handleStockExchangeChange}
//             className="p-2 bg-black1 text-white rounded border border-gray-400/10 focus:outline-none"
//           >
//             {/* <option value="" disabled>
//                 Select Exchange
//               </option> */}
//             {etfStockExchange.map((exchange) => (
//               <option key={exchange} value={exchange}>
//                 {exchange}
//               </option>
//             ))}
//           </select>
//         </div>

//         {/* Filter by Main Mine Location */}
//         <div className="relative w-48 flex flex-col mb-6">
//           <label
//             htmlFor="mainMineLocation"
//             className="absolute top-[-8px] left-[8px] px-1 bg-black1 text-lime1 text-[0.7rem] rounded-lg"
//           >
//             Main Mine Location
//           </label>
//           <select
//             id="mainMineLocation"
//             value={selectedMainLocation} // Use the new prop
//             onChange={handleMainLocationChange} // Use the new handler
//             className="p-2 bg-black1 text-white rounded border border-gray-400/10 focus:outline-none"
//           >
//             {/* <option value="" disabled>
//                 Select Main Mine Location
//               </option> */}
//             {etfMainLocation.map((location) => (
//               <option key={location} value={location}>
//                 {location}
//               </option>
//             ))}
//           </select>
//         </div>
//         {/* URNM Checkbox */}
//         {/* <div className="flex items-center">
//           <input
//             type="checkbox"
//             id="urnm"
//             checked={selectedURNM}
//             onChange={handleURNMChange}
//             className="mr-2"
//           />
//           <label htmlFor="urnm">URNM</label>
//         </div> */}

//         {/* URNJ Checkbox */}
//         {/* <div className="flex items-center">
//           <input
//             type="checkbox"
//             id="urnj"
//             checked={selectedURNJ}
//             onChange={handleURNJChange}
//             className="mr-2"
//           />
//           <label htmlFor="urnj">URNJ</label>
//         </div> */}

//         {/* URA Checkbox */}
//         {/* <div className="flex items-center">
//           <input
//             type="checkbox"
//             id="ura"
//             checked={selectedURA}
//             onChange={handleURAChange}
//             className="mr-2"
//           />
//           <label htmlFor="ura">URA</label>
//         </div> */}

//         {/* GEIGER Checkbox */}
//         {/* <div className="flex items-center">
//           <input
//             type="checkbox"
//             id="geiger"
//             checked={selectedGEIGER}
//             onChange={handleGEIGERChange}
//             className="mr-2"
//           />
//           <label htmlFor="geiger">GEIGER</label>
//         </div> */}
//       </div>
//     </div>
//   );
// };

// export default ETFFilters;

const ETFFilters = ({
  selectedETFTypes,
  selectedStockExchanges,
  selectedCountry,
  selectedMainLocation,
  selectedURNM,
  selectedURNJ,
  selectedURA,
  selectedGEIGER,
  handleETFTypeChange,
  handleStockExchangeChange,
  handleCountryChange,
  handleMainLocationChange,
  handleURNMChange,
  handleURNJChange,
  handleURAChange,
  handleGEIGERChange,
  selectedProprietaryIndex,
  handleProprietaryIndexChange,
  selectedProducerIndex,
  handleProducerIndexChange,
  selectedPlannedProducersIndex,
  handlePlannedProducersIndexChange,
  selectedJrMinersIndex,
  handleJrMinersIndexChange,
}) => {
  // Sample dropdown values for ETF Filters (adjust as per your data)
  const etfTypes = [
    "All",
    "Primary Producers",
    "Junior/Exploration Companies",
    "Uranium ETF",
    "Physical Uranium Fund",
    "Uranium Royalty Company",
    "Uranium Funds",
    "Uranium Supply Chain",
    "Planned Producers",
  ];

  const etfCountries = [
    "All",
    "USA",
    "Australia",
    "Canada",
    "Kazakhstan",
    "South Africa",
    "Spain",
    "United Kingdom",
    "Hong Kong",
    "London",
  ];

  const etfStockExchange = [
    "All",
    "NASDAQ",
    "ASX", // Australian Securities Exchange
    "TSE", // Toronto Stock Exchange
    "NYSE", // New York Stock Exchange
    "London", // London Stock Exchange
    "OTCMKTS", // Over-the-Counter Markets
    "TSXV", // TSX Venture Exchange
    "CSE", // Canadian Securities Exchange
    "AIM", // Alternative Investment Market
    "Hong Kong", // Hong Kong Stock Exchange
    "LSE", // London Stock Exchange
  ];

  const etfMainLocation = [
    "All",
    "Australia",
    "Canada",
    "USA",
    "Kazakhstan",
    "Namibia",
    "Mauritania",
    "Niger",
    "Zambia",
    "Malawi",
    "South Africa",
    "Peru",
    "Spain",
    "Sweden",
    "Senegal",
    "Tanzania",
    "Brazil",
  ];

  const indexOptions = ["All", "Y", "N"];

  return (
    <div className="overflow-x-auto pb-2">
      {/* Flex container with nowrap to ensure everything stays in one line */}
      <div className="flex gap-x-4 flex-nowrap mt-3">
        {/* Filter by ETF Type */}
        <div className="relative w-28 flex flex-col mb-6">
          <label
            htmlFor="etfType"
            className="absolute top-[-8px] left-[8px] px-1 bg-black1 text-lime1 text-[0.7rem] rounded-lg"
          >
            Type
          </label>
          <select
            id="etfType"
            value={selectedETFTypes}
            onChange={handleETFTypeChange}
            className="p-2 bg-black1 text-white rounded border border-gray-400/10 focus:outline-none"
          >
            {etfTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        {/* Filter by Country */}
        <div className="relative w-28 flex flex-col mb-6">
          <label
            htmlFor="country"
            className="absolute top-[-8px] left-[8px] px-1 bg-black1 text-lime1 text-[0.7rem] rounded-lg"
          >
            Country
          </label>
          <select
            id="country"
            value={selectedCountry}
            onChange={handleCountryChange}
            className="p-2 bg-black1 text-white rounded border border-gray-400/10 focus:outline-none"
          >
            {etfCountries.map((country) => (
              <option key={country} value={country}>
                {country}
              </option>
            ))}
          </select>
        </div>

        {/* Filter by Exchange */}
        <div className="relative w-28 flex flex-col mb-6">
          <label
            htmlFor="exchange"
            className="absolute top-[-8px] left-[8px] px-1 bg-black1 text-lime1 text-[0.7rem] rounded-lg"
          >
            Stock Exchange
          </label>
          <select
            id="exchange"
            value={selectedStockExchanges}
            onChange={handleStockExchangeChange}
            className="p-2 bg-black1 text-white rounded border border-gray-400/10 focus:outline-none"
          >
            {etfStockExchange.map((exchange) => (
              <option key={exchange} value={exchange}>
                {exchange}
              </option>
            ))}
          </select>
        </div>

        {/* Filter by Main Mine Location */}
        <div className="relative w-38 flex flex-col mb-6">
          <label
            htmlFor="mainMineLocation"
            className="absolute top-[-8px] left-[8px] px-1 bg-black1 text-lime1 text-[0.7rem] rounded-lg"
          >
            Main Mine Location
          </label>
          <select
            id="mainMineLocation"
            value={selectedMainLocation}
            onChange={handleMainLocationChange}
            className="p-2 bg-black1 text-white rounded border border-gray-400/10 focus:outline-none"
          >
            {etfMainLocation.map((location) => (
              <option key={location} value={location}>
                {location}
              </option>
            ))}
          </select>
        </div>

        {/* Filter by Utracker Proprietary Index */}
        <div className="relative w-28 flex flex-col mb-6">
          <label
            htmlFor="proprietaryIndex"
            className="absolute top-[-8px] left-[8px] px-1 bg-black1 text-lime1 text-[0.7rem] rounded-lg"
          >
            Proprietary Index
          </label>
          <select
            id="proprietaryIndex"
            value={selectedProprietaryIndex}
            onChange={handleProprietaryIndexChange}
            className="p-2 bg-black1 text-white rounded border border-gray-400/10 focus:outline-none"
          >
            {indexOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>

        {/* Filter by Utracker Producer Index */}
        <div className="relative w-28 flex flex-col mb-6">
          <label
            htmlFor="producerIndex"
            className="absolute top-[-8px] left-[8px] px-1 bg-black1 text-lime1 text-[0.7rem] rounded-lg"
          >
            Producer Index
          </label>
          <select
            id="producerIndex"
            value={selectedProducerIndex}
            onChange={handleProducerIndexChange}
            className="p-2 bg-black1 text-white rounded border border-gray-400/10 focus:outline-none"
          >
            {indexOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>

        {/* Filter by Utracker Planned Producers Index */}
        <div className="relative w-36 flex flex-col mb-6">
          <label
            htmlFor="plannedProducersIndex"
            className="absolute top-[-8px] left-[8px] px-1 bg-black1 text-lime1 text-[0.7rem] rounded-lg"
          >
            Planned Producers Index
          </label>
          <select
            id="plannedProducersIndex"
            value={selectedPlannedProducersIndex}
            onChange={handlePlannedProducersIndexChange}
            className="p-2 bg-black1 text-white rounded border border-gray-400/10 focus:outline-none"
          >
            {indexOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>

        {/* Filter by Utracker Jr Miners Index */}
        <div className="relative w-28 flex flex-col mb-6">
          <label
            htmlFor="jrMinersIndex"
            className="absolute top-[-8px] left-[8px] px-1 bg-black1 text-lime1 text-[0.7rem] rounded-lg"
          >
            Jr Miners Index
          </label>
          <select
            id="jrMinersIndex"
            value={selectedJrMinersIndex}
            onChange={handleJrMinersIndexChange}
            className="p-2 bg-black1 text-white rounded border border-gray-400/10 focus:outline-none"
          >
            {indexOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>

        {/* URNM Checkbox */}
        {/* <div className="flex items-center">
          <input
            type="checkbox"
            id="urnm"
            checked={selectedURNM}
            onChange={handleURNMChange}
            className="mr-2"
          />
          <label htmlFor="urnm">URNM</label>
        </div> */}

        {/* URNJ Checkbox */}
        {/* <div className="flex items-center">
          <input
            type="checkbox"
            id="urnj"
            checked={selectedURNJ}
            onChange={handleURNJChange}
            className="mr-2"
          />
          <label htmlFor="urnj">URNJ</label>
        </div> */}

        {/* URA Checkbox */}
        {/* <div className="flex items-center">
          <input
            type="checkbox"
            id="ura"
            checked={selectedURA}
            onChange={handleURAChange}
            className="mr-2"
          />
          <label htmlFor="ura">URA</label>
        </div> */}

        {/* GEIGER Checkbox */}
        {/* <div className="flex items-center">
          <input
            type="checkbox"
            id="geiger"
            checked={selectedGEIGER}
            onChange={handleGEIGERChange}
            className="mr-2"
          />
          <label htmlFor="geiger">GEIGER</label>
        </div> */}
      </div>
    </div>
  );
};

export default ETFFilters;
