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
