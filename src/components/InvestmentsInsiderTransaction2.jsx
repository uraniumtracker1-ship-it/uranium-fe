// import { useState, useEffect } from "react";
// import InsiderTransactionsFilters from "./InsiderTransactionsFilters";
// import Pagination from "./InvestmentsStockListPagination";
// import TableInsiderTransactions2 from "./TableInsiderTransactions2";
// import { US_INSIDER_TRANSACTIONS } from "../api/uraniumAPI";

// const InvestmentsInsiderTransaction2 = () => {
//   const [insiderTransactionsData, setInsiderTransactionsData] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   const [selectedInsiderName, setSelectedInsiderName] = useState("");
//   const [selectedTradeType, setSelectedTradeType] = useState("");
//   const [selectedSymbol, setSelectedSymbol] = useState("");
//   const [selectedStartDate, setSelectedStartDate] = useState("");
//   const [selectedEndDate, setSelectedEndDate] = useState("");

//   const [currentPage, setCurrentPage] = useState(1);
//   const itemsPerPage = 10;
//   const refreshInterval = 2 * 60 * 1000; // 2 minutes in milliseconds

//   // New sorting state
//   const [sortColumn, setSortColumn] = useState(null);
//   const [sortDirection, setSortDirection] = useState(null);

//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         const response = await fetch(US_INSIDER_TRANSACTIONS);
//         if (!response.ok) throw new Error(`Error: ${response.status}`);
//         const data = await response.json();

//         // Store the fetched data directly
//         setInsiderTransactionsData(data);
//         sessionStorage.setItem("usInsiderTransactions", JSON.stringify(data));
//         sessionStorage.setItem("usFetchTimestamp", Date.now().toString());

//         setLoading(false);
//       } catch (err) {
//         setError(err);
//         setLoading(false);
//       }
//     };

//     // console.log(insiderTransactionsData);

//     const checkDataAndFetchIfNeeded = () => {
//       const storedData = sessionStorage.getItem("usInsiderTransactions");
//       const fetchTimestamp = parseInt(
//         sessionStorage.getItem("usFetchTimestamp"),
//         10
//       );
//       const now = Date.now();

//       if (
//         storedData &&
//         fetchTimestamp &&
//         now - fetchTimestamp < refreshInterval
//       ) {
//         const parsedData = JSON.parse(storedData);
//         setInsiderTransactionsData(parsedData);
//         setLoading(false);
//       } else {
//         fetchData();
//       }
//     };

//     checkDataAndFetchIfNeeded();
//   }, []);

//   const handleTradeTypeChange = (e) => setSelectedTradeType(e.target.value);
//   const handleSymbolChange = (e) => setSelectedSymbol(e.target.value);
//   const handleStartDateChange = (e) => setSelectedStartDate(e.target.value);
//   const handleEndDateChange = (e) => setSelectedEndDate(e.target.value);

//   const handleSort = (column) => {
//     if (sortColumn === column) {
//       setSortDirection(sortDirection === "asc" ? "desc" : "asc");
//     } else {
//       setSortColumn(column);
//       setSortDirection("asc");
//     }
//     setCurrentPage(1);
//   };

//   const filteredTransactions = insiderTransactionsData
//     .filter((transaction) => {
//       const tradeTypeMatch =
//         selectedTradeType === "All" ||
//         selectedTradeType === "" ||
//         transaction.trade_type?.toLowerCase().trim() ===
//           selectedTradeType.toLowerCase().trim();
//       const symbolMatch =
//         selectedSymbol === "All" ||
//         selectedSymbol === "" ||
//         transaction.ticker?.toLowerCase().trim() ===
//           selectedSymbol.toLowerCase().trim();
//       const transactionDate = new Date(transaction.transaction_date);
//       const startDate = selectedStartDate ? new Date(selectedStartDate) : null;
//       const endDate = selectedEndDate ? new Date(selectedEndDate) : null;
//       const dateRangeMatch =
//         (!startDate || transactionDate >= startDate) &&
//         (!endDate || transactionDate <= endDate);

//       return tradeTypeMatch && symbolMatch && dateRangeMatch;
//     })
//     .sort((a, b) => {
//       if (!sortColumn) return 0;

//       const extractValue = (value) => {
//         return parseFloat(value?.replace(/[^\d.-]/g, "")) || 0;
//       };

//       let valueA, valueB;
//       switch (sortColumn) {
//         case "price":
//           valueA = extractValue(a.price || "0");
//           valueB = extractValue(b.price || "0");
//           break;
//         case "quantity":
//           valueA = extractValue(a.qty || "0");
//           valueB = extractValue(b.qty || "0");
//           break;
//         case "amount":
//           valueA = extractValue(a.value || "0");
//           valueB = extractValue(b.value || "0");
//           break;
//         case "owned":
//           valueA = extractValue(a.owned || "0");
//           valueB = extractValue(b.owned || "0");
//           break;
//         default:
//           return 0;
//       }

//       return sortDirection === "asc" ? valueA - valueB : valueB - valueA;
//     });

//   const totalPages = Math.ceil(filteredTransactions.length / itemsPerPage);
//   const paginatedData = filteredTransactions.slice(
//     (currentPage - 1) * itemsPerPage,
//     currentPage * itemsPerPage
//   );

//   const handlePageChange = (pageNumber) => {
//     if (pageNumber >= 1 && pageNumber <= totalPages) {
//       setCurrentPage(pageNumber);
//     }
//   };

//   if (loading) return <p>Loading...</p>;
//   if (error) return <p>Error fetching data: {error.message}</p>;

//   return (
//     <div className="bg-green/10 p-2 py-4 md:p-8 rounded-md mb-7">
//       <h2 className="flex items-center text-[1rem] md:text-[1.4rem] frank mb-6 font-semibold text-black1/90 capitalize">
//         US Insider Transactions
//       </h2>

//       <InsiderTransactionsFilters
//         selectedTradeType={selectedTradeType}
//         selectedSymbol={selectedSymbol}
//         selectedStartDate={selectedStartDate}
//         selectedEndDate={selectedEndDate}
//         handleTradeTypeChange={handleTradeTypeChange}
//         handleSymbolChange={handleSymbolChange}
//         handleStartDateChange={handleStartDateChange}
//         handleEndDateChange={handleEndDateChange}
//       />

//       <TableInsiderTransactions2
//         homeData={paginatedData}
//         rows={10}
//         sortColumn={sortColumn}
//         sortDirection={sortDirection}
//         onSort={handleSort}
//       />

//       <Pagination
//         currentPage={currentPage}
//         totalPages={totalPages}
//         onPageChange={handlePageChange}
//       />
//     </div>
//   );
// };

// export default InvestmentsInsiderTransaction2;

import { useState, useEffect } from "react";
import InsiderTransactionsFilters from "./InsiderTransactionsFilters";
import Pagination from "./InvestmentsStockListPagination";
import TableInsiderTransactions2 from "./TableInsiderTransactions2";
import { US_INSIDER_TRANSACTIONS } from "../api/uraniumAPI";
import SEO from "./SEO";

const InvestmentsInsiderTransaction2 = () => {
  const [insiderTransactionsData, setInsiderTransactionsData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Filter states
  const [selectedInsiderName, setSelectedInsiderName] = useState("");
  const [selectedTradeType, setSelectedTradeType] = useState("");
  const [selectedSymbol, setSelectedSymbol] = useState("");
  const [selectedCompany, setSelectedCompany] = useState("");
  const [selectedStartDate, setSelectedStartDate] = useState("");
  const [selectedEndDate, setSelectedEndDate] = useState("");

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;
  const refreshInterval = 2 * 60 * 1000; // 2 minutes in milliseconds

  // Sorting state
  const [sortColumn, setSortColumn] = useState(null);
  const [sortDirection, setSortDirection] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(US_INSIDER_TRANSACTIONS);
        if (!response.ok) throw new Error(`Error: ${response.status}`);
        const data = await response.json();

        setInsiderTransactionsData(data);
        sessionStorage.setItem("usInsiderTransactions", JSON.stringify(data));
        sessionStorage.setItem("usFetchTimestamp", Date.now().toString());

        setLoading(false);
      } catch (err) {
        setError(err);
        setLoading(false);
      }
    };

    const checkDataAndFetchIfNeeded = () => {
      const storedData = sessionStorage.getItem("usInsiderTransactions");
      const fetchTimestamp = parseInt(
        sessionStorage.getItem("usFetchTimestamp"),
        10
      );
      const now = Date.now();

      if (
        storedData &&
        fetchTimestamp &&
        now - fetchTimestamp < refreshInterval
      ) {
        const parsedData = JSON.parse(storedData);
        setInsiderTransactionsData(parsedData);
        setLoading(false);
      } else {
        fetchData();
      }
    };

    checkDataAndFetchIfNeeded();
  }, []);

  // Filter handlers
  const handleInsiderNameChange = (e) => setSelectedInsiderName(e.target.value);
  const handleTradeTypeChange = (e) => setSelectedTradeType(e.target.value);
  const handleSymbolChange = (e) => setSelectedSymbol(e.target.value);
  const handleCompanyChange = (e) => setSelectedCompany(e.target.value);
  const handleStartDateChange = (e) => setSelectedStartDate(e.target.value);
  const handleEndDateChange = (e) => setSelectedEndDate(e.target.value);

  // Sorting handler
  const handleSort = (column) => {
    if (sortColumn === column) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortColumn(column);
      setSortDirection("asc");
    }
    setCurrentPage(1);
  };

  // Filter and sort data
  const filteredTransactions = insiderTransactionsData
    .filter((transaction) => {
      const tradeTypeMatch =
        selectedTradeType === "All" ||
        selectedTradeType === "" ||
        transaction.trade_type?.toLowerCase().trim() ===
          selectedTradeType.toLowerCase().trim();

      const symbolMatch =
        selectedSymbol === "All" ||
        selectedSymbol === "" ||
        transaction.ticker?.toLowerCase().trim() ===
          selectedSymbol.toLowerCase().trim();

      const companyMatch =
        selectedCompany === "All" ||
        selectedCompany === "" ||
        transaction.company_name === selectedCompany;

      const insiderMatch =
        selectedInsiderName === "All" ||
        selectedInsiderName === "" ||
        transaction.insider_name === selectedInsiderName;

      const transactionDate = new Date(transaction.transaction_date);
      const startDate = selectedStartDate ? new Date(selectedStartDate) : null;
      const endDate = selectedEndDate ? new Date(selectedEndDate) : null;
      const dateRangeMatch =
        (!startDate || transactionDate >= startDate) &&
        (!endDate || transactionDate <= endDate);

      return (
        tradeTypeMatch &&
        symbolMatch &&
        companyMatch &&
        insiderMatch &&
        dateRangeMatch
      );
    })
    .sort((a, b) => {
      if (!sortColumn) return 0;

      const extractValue = (value) => {
        return parseFloat(value?.replace(/[^\d.-]/g, "")) || 0;
      };

      let valueA, valueB;
      switch (sortColumn) {
        case "price":
          valueA = extractValue(a.price || "0");
          valueB = extractValue(b.price || "0");
          break;
        case "quantity":
          valueA = extractValue(a.qty || "0");
          valueB = extractValue(b.qty || "0");
          break;
        case "amount":
          valueA = extractValue(a.value || "0");
          valueB = extractValue(b.value || "0");
          break;
        case "owned":
          valueA = extractValue(a.owned || "0");
          valueB = extractValue(b.owned || "0");
          break;
        default:
          return 0;
      }

      return sortDirection === "asc" ? valueA - valueB : valueB - valueA;
    });

  // Pagination calculations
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
      <SEO
        title="Insider Transactions | Canada, US & Australia Insider Trades"
        description="Track insider transactions across Canada, the US, and Australia. View company names, tickers, insider details, trade types, prices, quantities, and transaction dates to analyze market trends."
        keywords="Canada insider transactions, US insider trades, Australia stock trades, Insider trading, Stock transactions, Market insights, Company insider activity, Trade type, Investment analysis"
        path="/investments?tab=insiderTransactions"
      />

      <h2 className="flex items-center text-[1rem] md:text-[1.4rem] frank mb-6 font-semibold text-black1/90 capitalize">
        US Insider Transactions
      </h2>

      <InsiderTransactionsFilters
        insiderTransactionsData={insiderTransactionsData}
        selectedSymbol={selectedSymbol}
        selectedTradeType={selectedTradeType}
        selectedCompany={selectedCompany}
        selectedInsiderName={selectedInsiderName}
        selectedStartDate={selectedStartDate}
        selectedEndDate={selectedEndDate}
        handleSymbolChange={handleSymbolChange}
        handleTradeTypeChange={handleTradeTypeChange}
        handleCompanyChange={handleCompanyChange}
        handleInsiderNameChange={handleInsiderNameChange}
        handleStartDateChange={handleStartDateChange}
        handleEndDateChange={handleEndDateChange}
      />

      <TableInsiderTransactions2
        homeData={paginatedData}
        rows={10}
        sortColumn={sortColumn}
        sortDirection={sortDirection}
        onSort={handleSort}
      />

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={handlePageChange}
      />
    </div>
  );
};

export default InvestmentsInsiderTransaction2;
