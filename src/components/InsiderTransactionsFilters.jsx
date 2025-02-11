import React from "react";

const InsiderTransactionsFilters = ({
  insiderTransactionsData,
  selectedSymbol,
  selectedTradeType,
  selectedCompany,
  selectedInsiderName,
  selectedStartDate,
  selectedEndDate,
  handleSymbolChange,
  handleTradeTypeChange,
  handleCompanyChange,
  handleInsiderNameChange,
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

  const symbols = getUniqueValues("ticker");
  const companies = getUniqueValues("company_name");
  const insiderNames = getUniqueValues("insider_name");
  const tradeTypes = getUniqueValues("trade_type");

  // Common styles for both select and input elements
  const commonInputStyles =
    "h-[40px] p-2 bg-white text-black1/90 rounded border border-date/10 focus:outline-none text-sm w-36";

  const FilterDropdown = ({ id, label, value, onChange, options }) => (
    <div className="relative w-34 flex flex-col mb-6">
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
          <option key={option} value={option}>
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
          id="symbol"
          label="Symbol"
          value={selectedSymbol}
          onChange={handleSymbolChange}
          options={symbols}
        />

        <FilterDropdown
          id="company"
          label="Company"
          value={selectedCompany}
          onChange={handleCompanyChange}
          options={companies}
        />

        <FilterDropdown
          id="insiderName"
          label="Insider Name"
          value={selectedInsiderName}
          onChange={handleInsiderNameChange}
          options={insiderNames}
        />

        <FilterDropdown
          id="tradeType"
          label="Trade Type"
          value={selectedTradeType}
          onChange={handleTradeTypeChange}
          options={tradeTypes}
        />

        <div className="relative w-34 flex flex-col mb-6">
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

        <div className="relative w-34 flex flex-col mb-6">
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

export default InsiderTransactionsFilters;
