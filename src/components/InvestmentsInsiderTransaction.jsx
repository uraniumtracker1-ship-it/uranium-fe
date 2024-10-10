import  { useState } from "react";
import TableInsiderTransactions from "./TableInsiderTransactions";
import InsiderTransactionsFilters from "./InsiderTransactionsFilters";

const InvestmentsInsiderTransaction = ({ insiderTransactionsData }) => {
  // State for filters
  const [selectedInsiderName, setSelectedInsiderName] = useState("");
  const [selectedTradeType, setSelectedTradeType] = useState("");
  const [selectedCountry, setSelectedCountry] = useState("");
  const [selectedSymbol, setSelectedSymbol] = useState("");
  const [selectedStartDate, setSelectedStartDate] = useState("");
  const [selectedEndDate, setSelectedEndDate] = useState("");

  // Handlers for filter changes
  const handleInsiderNameChange = (e) => setSelectedInsiderName(e.target.value);
  const handleTradeTypeChange = (e) => setSelectedTradeType(e.target.value);
  const handleCountryChange = (e) => setSelectedCountry(e.target.value);
  const handleSymbolChange = (e) => setSelectedSymbol(e.target.value);
  const handleStartDateChange = (e) => setSelectedStartDate(e.target.value);
  const handleEndDateChange = (e) => setSelectedEndDate(e.target.value);

  // Function to filter the data based on selected filters
  const filteredTransactions = insiderTransactionsData.filter((transaction) => {
    const insiderNameMatch =
      selectedInsiderName === "All" ||
      selectedInsiderName === "" ||
      (transaction.insider_name?.toLowerCase().trim() || "").includes(
        selectedInsiderName.toLowerCase().trim()
      );

    const tradeTypeMatch =
      selectedTradeType === "All" ||
      selectedTradeType === "" ||
      transaction.trade_type?.toLowerCase().trim() ===
        selectedTradeType.toLowerCase().trim();

  

    const countryMatch =
      selectedCountry === "All" ||
      selectedCountry === "" ||
      transaction.country?.toLowerCase().trim() ===
        selectedCountry.toLowerCase().trim();

    const symbolMatch =
      selectedSymbol === "All" ||
      selectedSymbol === "" ||
      transaction.ticker?.toLowerCase().trim() ===
        selectedSymbol.toLowerCase().trim();

    const transactionDate = new Date(transaction.transaction_date);
    const startDate = selectedStartDate ? new Date(selectedStartDate) : null;
    const endDate = selectedEndDate ? new Date(selectedEndDate) : null;

    const dateRangeMatch =
      (!startDate || transactionDate >= startDate) &&
      (!endDate || transactionDate <= endDate);

    return (
      insiderNameMatch &&
      tradeTypeMatch &&
      countryMatch &&
      symbolMatch &&
      dateRangeMatch
    );
  });

  return (
    <div className="bg-zinc-800/30 p-8 rounded-md mb-7">
      <h2 className="flex items-center text-[1rem] md:text-[1.4rem] frank mb-6 font-medium text-white capitalize">
        Uranium Insider Transactions
      </h2>

      {/* Check if insiderTransactionsData is available and has data */}
      {insiderTransactionsData && insiderTransactionsData.length > 0 ? (
        <>
          <InsiderTransactionsFilters
            selectedInsiderName={selectedInsiderName}
            selectedTradeType={selectedTradeType}
            selectedCountry={selectedCountry}
            selectedSymbol={selectedSymbol}
            selectedStartDate={selectedStartDate}
            selectedEndDate={selectedEndDate}
            handleInsiderNameChange={handleInsiderNameChange}
            handleTradeTypeChange={handleTradeTypeChange}
            handleCountryChange={handleCountryChange}
            handleSymbolChange={handleSymbolChange}
            handleStartDateChange={handleStartDateChange}
            handleEndDateChange={handleEndDateChange}
          />

          <TableInsiderTransactions homeData={filteredTransactions} rows={-1} />
        </>
      ) : (
        <p className="text-center text-gray-300">Data not available.</p>
      )}
    </div>
  );
};

export default InvestmentsInsiderTransaction;
