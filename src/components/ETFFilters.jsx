import React from 'react';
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
    "ASX",
    "TSE",
    "NYSE",
    "London",
    "OTCMKTS",
    "TSXV",
    "CSE",
    "AIM",
    "Hong Kong",
    "LSE",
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

  const filters = [
    { id: 'etfType', label: 'Type', options: etfTypes, value: selectedETFTypes, onChange: handleETFTypeChange },
    { id: 'country', label: 'Country', options: etfCountries, value: selectedCountry, onChange: handleCountryChange },
    { id: 'exchange', label: 'Stock Exchange', options: etfStockExchange, value: selectedStockExchanges, onChange: handleStockExchangeChange },
    { id: 'mainMineLocation', label: 'Main Mine Location', options: etfMainLocation, value: selectedMainLocation, onChange: handleMainLocationChange },
    { id: 'proprietaryIndex', label: 'Proprietary Index', options: indexOptions, value: selectedProprietaryIndex, onChange: handleProprietaryIndexChange },
    { id: 'producerIndex', label: 'Producer Index', options: indexOptions, value: selectedProducerIndex, onChange: handleProducerIndexChange },
    { id: 'plannedProducersIndex', label: 'Planned Producers Index', options: indexOptions, value: selectedPlannedProducersIndex, onChange: handlePlannedProducersIndexChange },
    { id: 'jrMinersIndex', label: 'Jr Miners Index', options: indexOptions, value: selectedJrMinersIndex, onChange: handleJrMinersIndexChange },
  ];

  return (
<div className="overflow-x-auto pb-2">
  <div className="flex gap-x-4 flex-nowrap mt-3">
    <div className="flex gap-2 sm:gap-3 md:gap-4 min-w-min px-2 sm:px-4">
      {filters.map((filter) => (
        <div
          key={filter.id}
          className="relative w-36 flex flex-col mb-6"
        >
          <label
            htmlFor={filter.id}
            className="absolute top-[-8px] left-[8px] px-1 bg-white text-green text-[0.7rem] rounded-lg whitespace-nowrap "
          >
            {filter.label}
          </label>
          <select
            id={filter.id}
            value={filter.value}
            onChange={filter.onChange}
            className="p-2 bg-white text-black1 rounded border border-date/10 focus:outline-none"
          >
            {filter.options.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>
      ))}
    </div>
  </div>
</div>

  );
};

export default ETFFilters;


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