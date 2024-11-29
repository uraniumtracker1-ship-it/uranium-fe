import React, { useState, useEffect } from "react";
import AusInsiderTransactionsFilters from "./AusInsiderTransactionsFilters";
import Pagination from "./InvestmentsStockListPagination";
import TableAusInsiderTransactions from "../components/TableAusInsiderTransactions";

const AustraliaInsiderTransaction = () => {
  const [transactionsData, setTransactionsData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [selectedTicker, setSelectedTicker] = useState("");
  const [selectedCompanyName, setSelectedCompanyName] = useState("");
  const [selectedStartDate, setSelectedStartDate] = useState("");
  const [selectedEndDate, setSelectedEndDate] = useState("");

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // Change refresh interval to 20 minutes (20 * 60 * 1000 milliseconds)
  const refreshInterval = 20 * 60 * 1000;

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(
          "https://web-production-d96b.up.railway.app/api/australia-insider-transactions/"
        );
        if (!response.ok) throw new Error(`Error: ${response.status}`);
        const data = await response.json();

        setTransactionsData(data);

        sessionStorage.setItem("australiaTransactions", JSON.stringify(data));
        sessionStorage.setItem("fetchTimestamp", Date.now().toString());

        setLoading(false);
      } catch (err) {
        setError(err);
        setLoading(false);
      }
    };

    const checkDataAndFetchIfNeeded = () => {
      const storedData = sessionStorage.getItem("australiaTransactions");
      const fetchTimestamp = parseInt(
        sessionStorage.getItem("fetchTimestamp"),
        10
      );
      const now = Date.now();

      if (
        storedData &&
        fetchTimestamp &&
        now - fetchTimestamp < refreshInterval
      ) {
        const parsedData = JSON.parse(storedData);
        setTransactionsData(parsedData);
        setLoading(false);
      } else {
        fetchData();
      }
    };

    checkDataAndFetchIfNeeded();
  }, []);

  const handleTickerChange = (e) => setSelectedTicker(e.target.value);
  const handleCompanyNameChange = (e) => setSelectedCompanyName(e.target.value);
  const handleStartDateChange = (e) => setSelectedStartDate(e.target.value);
  const handleEndDateChange = (e) => setSelectedEndDate(e.target.value);

  const filteredTransactions = transactionsData.filter((transaction) => {
    const tickerMatch =
      selectedTicker === "All" ||
      selectedTicker === "" ||
      (transaction.ticker?.toLowerCase().trim() || "").includes(
        selectedTicker.toLowerCase().trim()
      );

    const companyNameMatch =
      selectedCompanyName === "All" ||
      selectedCompanyName === "" ||
      (transaction.company_name?.toLowerCase().trim() || "").includes(
        selectedCompanyName.toLowerCase().trim()
      );

    const transactionDate = new Date(transaction.date);
    const startDate = selectedStartDate ? new Date(selectedStartDate) : null;
    const endDate = selectedEndDate ? new Date(selectedEndDate) : null;
    const dateRangeMatch =
      (!startDate || transactionDate >= startDate) &&
      (!endDate || transactionDate <= endDate);

    return tickerMatch && companyNameMatch && dateRangeMatch;
  });

  const totalPages = Math.ceil(filteredTransactions.length / itemsPerPage);
  const paginatedData = filteredTransactions.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handlePageChange = (pageNumber) => {
    if (pageNumber >= 1 && pageNumber <= totalPages) {
      setCurrentPage(pageNumber);
    }
  };

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error fetching data: {error.message}</p>;

  return (
    <div className="bg-green/10 p-2 py-4 md:p-8 rounded-md mb-7">
      <h2 className="flex items-center text-[1rem] md:text-[1.4rem] frank mb-6 font-semibold text-black1/90 capitalize">
        Australia Insider Transactions
      </h2>

      {transactionsData && transactionsData.length > 0 ? (
        <>
          <AusInsiderTransactionsFilters
            selectedTicker={selectedTicker}
            selectedStartDate={selectedStartDate}
            selectedEndDate={selectedEndDate}
            handleTickerChange={handleTickerChange}
            handleStartDateChange={handleStartDateChange}
            handleEndDateChange={handleEndDateChange}
          />

          <TableAusInsiderTransactions homeData={paginatedData} rows={12} />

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

export default AustraliaInsiderTransaction;
