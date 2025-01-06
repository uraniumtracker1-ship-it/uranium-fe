// import { useState, useEffect } from "react";
// import InsiderTransactionsFilters from "./InsiderTransactionsFilters";
// import Pagination from "./InvestmentsStockListPagination"; // Ensure to import your Pagination component
// import TableInsiderTransactions2 from "./TableInsiderTransactions2";

// const InvestmentsInsiderTransaction2 = () => {
//   const [insiderTransactionsData, setInsiderTransactionsData] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   const [selectedInsiderName, setSelectedInsiderName] = useState("");
//   const [selectedTradeType, setSelectedTradeType] = useState("");
//   const [selectedCountry, setSelectedCountry] = useState("");
//   const [selectedSymbol, setSelectedSymbol] = useState("");
//   const [selectedStartDate, setSelectedStartDate] = useState("");
//   const [selectedEndDate, setSelectedEndDate] = useState("");

//   const [currentPage, setCurrentPage] = useState(1);
//   const itemsPerPage = 10;
//   const refreshInterval = 60 * 60 * 0; // 1 hour in milliseconds

//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         const response = await fetch(
//           "https://web-production-d96b.up.railway.app/api/insider-transactions/"
//         );
//         if (!response.ok) throw new Error(`Error: ${response.status}`);
//         const data = await response.json();

//         setInsiderTransactionsData(data);

//         sessionStorage.setItem("insiderTransactions", JSON.stringify(data));
//         sessionStorage.setItem("fetchTimestamp", Date.now().toString());

//         setLoading(false);
//       } catch (err) {
//         setError(err);
//         setLoading(false);
//       }
//     };

//     const checkDataAndFetchIfNeeded = () => {
//       const storedData = sessionStorage.getItem("insiderTransactions");
//       const fetchTimestamp = parseInt(
//         sessionStorage.getItem("fetchTimestamp"),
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

//   const handleInsiderNameChange = (e) => setSelectedInsiderName(e.target.value);
//   const handleTradeTypeChange = (e) => setSelectedTradeType(e.target.value);
//   const handleCountryChange = (e) => setSelectedCountry(e.target.value);
//   const handleSymbolChange = (e) => setSelectedSymbol(e.target.value);
//   const handleStartDateChange = (e) => setSelectedStartDate(e.target.value);
//   const handleEndDateChange = (e) => setSelectedEndDate(e.target.value);

//   const filteredTransactions = insiderTransactionsData.filter((transaction) => {
//     const insiderNameMatch =
//       selectedInsiderName === "All" ||
//       selectedInsiderName === "" ||
//       (transaction.insider_name?.toLowerCase().trim() || "").includes(
//         selectedInsiderName.toLowerCase().trim()
//       );
//     const tradeTypeMatch =
//       selectedTradeType === "All" ||
//       selectedTradeType === "" ||
//       transaction.trade_type?.toLowerCase().trim() ===
//         selectedTradeType.toLowerCase().trim();
//     const countryMatch =
//       selectedCountry === "All" ||
//       selectedCountry === "" ||
//       transaction.country?.toLowerCase().trim() ===
//         selectedCountry.toLowerCase().trim();
//     const symbolMatch =
//       selectedSymbol === "All" ||
//       selectedSymbol === "" ||
//       transaction.ticker?.toLowerCase().trim() ===
//         selectedSymbol.toLowerCase().trim();
//     const transactionDate = new Date(transaction.transaction_date);
//     const startDate = selectedStartDate ? new Date(selectedStartDate) : null;
//     const endDate = selectedEndDate ? new Date(selectedEndDate) : null;
//     const dateRangeMatch =
//       (!startDate || transactionDate >= startDate) &&
//       (!endDate || transactionDate <= endDate);

//     return (
//       insiderNameMatch &&
//       tradeTypeMatch &&
//       countryMatch &&
//       symbolMatch &&
//       dateRangeMatch
//     );
//   });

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
//         Uranium Insider Transactions
//       </h2>

//       {insiderTransactionsData && insiderTransactionsData.length > 0 ? (
//         <>
//           <InsiderTransactionsFilters
//             selectedInsiderName={selectedInsiderName}
//             selectedTradeType={selectedTradeType}
//             selectedCountry={selectedCountry}
//             selectedSymbol={selectedSymbol}
//             selectedStartDate={selectedStartDate}
//             selectedEndDate={selectedEndDate}
//             handleInsiderNameChange={handleInsiderNameChange}
//             handleTradeTypeChange={handleTradeTypeChange}
//             handleCountryChange={handleCountryChange}
//             handleSymbolChange={handleSymbolChange}
//             handleStartDateChange={handleStartDateChange}
//             handleEndDateChange={handleEndDateChange}
//           />

//           <TableInsiderTransactions2 homeData={paginatedData} rows={12} />

//           <Pagination
//             currentPage={currentPage}
//             totalPages={totalPages}
//             onPageChange={handlePageChange}
//           />
//         </>
//       ) : (
//         <p className="text-center text-gray-300">Data not available.</p>
//       )}
//     </div>
//   );
// };

// export default InvestmentsInsiderTransaction2;

// import { useState, useEffect } from "react";
// import InsiderTransactionsFilters from "./InsiderTransactionsFilters";
// import Pagination from "./InvestmentsStockListPagination";
// import TableInsiderTransactions2 from "./TableInsiderTransactions2";

// const InvestmentsInsiderTransaction2 = () => {
//   const [insiderTransactionsData, setInsiderTransactionsData] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   const [selectedInsiderName, setSelectedInsiderName] = useState("");
//   const [selectedTradeType, setSelectedTradeType] = useState("");
//   const [selectedCountry, setSelectedCountry] = useState("");
//   const [selectedSymbol, setSelectedSymbol] = useState("");
//   const [selectedStartDate, setSelectedStartDate] = useState("");
//   const [selectedEndDate, setSelectedEndDate] = useState("");

//   const [currentPage, setCurrentPage] = useState(1);
//   const itemsPerPage = 10;
//   // const refreshInterval = 60 * 60 * 0; // 1 hour in milliseconds
//   const refreshInterval = 2 * 60 * 1000; // 2 minutes in milliseconds

//   // New sorting state
//   const [sortColumn, setSortColumn] = useState(null);
//   const [sortDirection, setSortDirection] = useState(null);

//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         const response = await fetch(
//           "https://web-production-d96b.up.railway.app/api/insider-transactions/"
//         );
//         if (!response.ok) throw new Error(`Error: ${response.status}`);
//         const data = await response.json();

//         setInsiderTransactionsData(data);

//         sessionStorage.setItem("insiderTransactions", JSON.stringify(data));
//         sessionStorage.setItem("fetchTimestamp", Date.now().toString());

//         setLoading(false);
//       } catch (err) {
//         setError(err);
//         setLoading(false);
//       }
//     };

//     const checkDataAndFetchIfNeeded = () => {
//       const storedData = sessionStorage.getItem("insiderTransactions");
//       const fetchTimestamp = parseInt(
//         sessionStorage.getItem("fetchTimestamp"),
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

//   const handleInsiderNameChange = (e) => setSelectedInsiderName(e.target.value);
//   const handleTradeTypeChange = (e) => setSelectedTradeType(e.target.value);
//   const handleCountryChange = (e) => setSelectedCountry(e.target.value);
//   const handleSymbolChange = (e) => setSelectedSymbol(e.target.value);
//   const handleStartDateChange = (e) => setSelectedStartDate(e.target.value);
//   const handleEndDateChange = (e) => setSelectedEndDate(e.target.value);

//   // Sorting handler
//   const handleSort = (column) => {
//     if (sortColumn === column) {
//       setSortDirection(sortDirection === "asc" ? "desc" : "asc");
//     } else {
//       setSortColumn(column);
//       setSortDirection("asc");
//     }
//     setCurrentPage(1); // Reset to first page when sorting
//   };

//   const filteredTransactions = insiderTransactionsData
//     .filter((transaction) => {
//       const insiderNameMatch =
//         selectedInsiderName === "All" ||
//         selectedInsiderName === "" ||
//         (transaction.insider_name?.toLowerCase().trim() || "").includes(
//           selectedInsiderName.toLowerCase().trim()
//         );
//       const tradeTypeMatch =
//         selectedTradeType === "All" ||
//         selectedTradeType === "" ||
//         transaction.trade_type?.toLowerCase().trim() ===
//           selectedTradeType.toLowerCase().trim();
//       const countryMatch =
//         selectedCountry === "All" ||
//         selectedCountry === "" ||
//         transaction.country?.toLowerCase().trim() ===
//           selectedCountry.toLowerCase().trim();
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

//       return (
//         insiderNameMatch &&
//         tradeTypeMatch &&
//         countryMatch &&
//         symbolMatch &&
//         dateRangeMatch
//       );
//     })
//     .sort((a, b) => {
//       // Sorting logic
//       if (!sortColumn) return 0;

//       // Helper function to extract numeric value
//       const extractValue = (value) => {
//         return parseFloat(value.replace(/[^\d.-]/g, "")) || 0;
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
//         Uranium Insider Transactions
//       </h2>

//       <InsiderTransactionsFilters
//         selectedInsiderName={selectedInsiderName}
//         selectedTradeType={selectedTradeType}
//         selectedCountry={selectedCountry}
//         selectedSymbol={selectedSymbol}
//         selectedStartDate={selectedStartDate}
//         selectedEndDate={selectedEndDate}
//         handleInsiderNameChange={handleInsiderNameChange}
//         handleTradeTypeChange={handleTradeTypeChange}
//         handleCountryChange={handleCountryChange}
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

// import { useState, useEffect } from "react";
// import InsiderTransactionsFilters from "./InsiderTransactionsFilters";
// import Pagination from "./InvestmentsStockListPagination";
// import TableInsiderTransactions2 from "./TableInsiderTransactions2";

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
//         const response = await fetch(
//           "https://web-production-d96b.up.railway.app/api/us-insider-transactions/"
//         );
//         if (!response.ok) throw new Error(`Error: ${response.status}`);
//         const data = await response.json();

//         sessionStorage.setItem("insiderTransactions", JSON.stringify(usData));
//         sessionStorage.setItem("fetchTimestamp", Date.now().toString());

//         setLoading(false);
//       } catch (err) {
//         setError(err);
//         setLoading(false);
//       }
//     };

//     const checkDataAndFetchIfNeeded = () => {
//       const storedData = sessionStorage.getItem("insiderTransactions");
//       const fetchTimestamp = parseInt(
//         sessionStorage.getItem("fetchTimestamp"),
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
//         return parseFloat(value.replace(/[^\d.-]/g, "")) || 0;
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

const InvestmentsInsiderTransaction2 = () => {
  const [insiderTransactionsData, setInsiderTransactionsData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [selectedInsiderName, setSelectedInsiderName] = useState("");
  const [selectedTradeType, setSelectedTradeType] = useState("");
  const [selectedSymbol, setSelectedSymbol] = useState("");
  const [selectedStartDate, setSelectedStartDate] = useState("");
  const [selectedEndDate, setSelectedEndDate] = useState("");

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;
  const refreshInterval = 2 * 60 * 1000; // 2 minutes in milliseconds

  // New sorting state
  const [sortColumn, setSortColumn] = useState(null);
  const [sortDirection, setSortDirection] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(
          "https://web-production-d96b.up.railway.app/api/us-insider-transactions/"
        );
        if (!response.ok) throw new Error(`Error: ${response.status}`);
        const data = await response.json();

        // Store the fetched data directly
        setInsiderTransactionsData(data);
        sessionStorage.setItem("usInsiderTransactions", JSON.stringify(data));
        sessionStorage.setItem("usFetchTimestamp", Date.now().toString());

        setLoading(false);
      } catch (err) {
        setError(err);
        setLoading(false);
      }
    };

    console.log(insiderTransactionsData);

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

  const handleTradeTypeChange = (e) => setSelectedTradeType(e.target.value);
  const handleSymbolChange = (e) => setSelectedSymbol(e.target.value);
  const handleStartDateChange = (e) => setSelectedStartDate(e.target.value);
  const handleEndDateChange = (e) => setSelectedEndDate(e.target.value);

  const handleSort = (column) => {
    if (sortColumn === column) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortColumn(column);
      setSortDirection("asc");
    }
    setCurrentPage(1);
  };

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
      const transactionDate = new Date(transaction.transaction_date);
      const startDate = selectedStartDate ? new Date(selectedStartDate) : null;
      const endDate = selectedEndDate ? new Date(selectedEndDate) : null;
      const dateRangeMatch =
        (!startDate || transactionDate >= startDate) &&
        (!endDate || transactionDate <= endDate);

      return tradeTypeMatch && symbolMatch && dateRangeMatch;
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
        US Insider Transactions
      </h2>

      <InsiderTransactionsFilters
        selectedTradeType={selectedTradeType}
        selectedSymbol={selectedSymbol}
        selectedStartDate={selectedStartDate}
        selectedEndDate={selectedEndDate}
        handleTradeTypeChange={handleTradeTypeChange}
        handleSymbolChange={handleSymbolChange}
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
