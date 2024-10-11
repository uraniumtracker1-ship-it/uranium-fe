import { useState, useEffect } from "react";
import InsiderTransactionsFilters from "./InsiderTransactionsFilters";
import Pagination from "./InvestmentsStockListPagination"; // Make sure to import your Pagination component
import TableInsiderTransactions2 from "./TableInsiderTransactions2";

const InvestmentsInsiderTransaction2 = () => {
  // State for data
  const [insiderTransactionsData, setInsiderTransactionsData] = useState([]);
  const [insiderTransactions2Data, setInsiderTransactions2Data] = useState([]);

  // State for loading and error
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Combine data arrays into one array
  const homeData = [...insiderTransactionsData, ...insiderTransactions2Data];

  // State for filters
  const [selectedInsiderName, setSelectedInsiderName] = useState("");
  const [selectedTradeType, setSelectedTradeType] = useState("");
  const [selectedCountry, setSelectedCountry] = useState("");
  const [selectedSymbol, setSelectedSymbol] = useState("");
  const [selectedStartDate, setSelectedStartDate] = useState("");
  const [selectedEndDate, setSelectedEndDate] = useState("");

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10; // Set how many rows you want per page

  // Fetch data from the API
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response1 = await fetch(
          "https://web-production-d96b.up.railway.app/api/us-insider-transactions/"
        );
        if (!response1.ok) throw new Error(`Error: ${response1.status}`);
        const data1 = await response1.json();
        setInsiderTransactionsData(data1);

        const response2 = await fetch(
          "https://web-production-d96b.up.railway.app/api/canada-insider-transactions/"
        );
        if (!response2.ok) throw new Error(`Error: ${response2.status}`);
        const data2 = await response2.json();
        setInsiderTransactions2Data(data2);

        setLoading(false);
      } catch (err) {
        setError(err);
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Handlers for filter changes
  const handleInsiderNameChange = (e) => setSelectedInsiderName(e.target.value);
  const handleTradeTypeChange = (e) => setSelectedTradeType(e.target.value);
  const handleCountryChange = (e) => setSelectedCountry(e.target.value);
  const handleSymbolChange = (e) => setSelectedSymbol(e.target.value);
  const handleStartDateChange = (e) => setSelectedStartDate(e.target.value);
  const handleEndDateChange = (e) => setSelectedEndDate(e.target.value);

  // Filter the combined data based on selected filters
  const filteredTransactions = homeData.filter((transaction) => {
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

  // Calculate total pages based on filtered transactions
  const totalPages = Math.ceil(filteredTransactions.length / itemsPerPage);

  // Paginate data for the current page
  const paginatedData = filteredTransactions.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  // Handle page changes
  const handlePageChange = (pageNumber) => {
    if (pageNumber >= 1 && pageNumber <= totalPages) {
      setCurrentPage(pageNumber);
    }
  };

  // Handle loading and error states
  if (loading) {
    return <p>Loading...</p>;
  }

  if (error) {
    return <p>Error fetching data: {error.message}</p>;
  }

  return (
    <div className="bg-zinc-800/30 p-8 rounded-md mb-7">
      <h2 className="flex items-center text-[1rem] md:text-[1.4rem] frank mb-6 font-medium text-white capitalize">
        Uranium Insider Transactions
      </h2>

      {homeData && homeData.length > 0 ? (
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

          <TableInsiderTransactions2 homeData={paginatedData} rows={12} />

          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
          />
        </>
      ) : (
        <p className="text-center text-gray-300">Data not available.</p>
      )}
    </div>
  );
};

export default InvestmentsInsiderTransaction2;
