// import React, { useState, useEffect } from "react";
// import AusInsiderTransactionsFilters from "./AusInsiderTransactionsFilters";
// import Pagination from "./InvestmentsStockListPagination";
// import TableAusInsiderTransactions from "../components/TableAusInsiderTransactions";

// const AustraliaInsiderTransaction = () => {
//   const [transactionsData, setTransactionsData] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   const [selectedTicker, setSelectedTicker] = useState("");
//   const [selectedCompanyName, setSelectedCompanyName] = useState("");
//   const [selectedStartDate, setSelectedStartDate] = useState("");
//   const [selectedEndDate, setSelectedEndDate] = useState("");

//   const [currentPage, setCurrentPage] = useState(1);
//   const itemsPerPage = 10;

//   // Change refresh interval to 20 minutes (20 * 60 * 1000 milliseconds)
//   const refreshInterval = 20 * 60 * 1000;

//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         const response = await fetch(
//           "https://web-production-d96b.up.railway.app/api/australia-insider-transactions/"
//         );
//         if (!response.ok) throw new Error(`Error: ${response.status}`);
//         const data = await response.json();

//         setTransactionsData(data);

//         sessionStorage.setItem("australiaTransactions", JSON.stringify(data));
//         sessionStorage.setItem("fetchTimestamp", Date.now().toString());

//         setLoading(false);
//       } catch (err) {
//         setError(err);
//         setLoading(false);
//       }
//     };

//     const checkDataAndFetchIfNeeded = () => {
//       const storedData = sessionStorage.getItem("australiaTransactions");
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
//         setTransactionsData(parsedData);
//         setLoading(false);
//       } else {
//         fetchData();
//       }
//     };

//     checkDataAndFetchIfNeeded();
//   }, []);

//   const handleTickerChange = (e) => setSelectedTicker(e.target.value);
//   const handleCompanyNameChange = (e) => setSelectedCompanyName(e.target.value);
//   const handleStartDateChange = (e) => setSelectedStartDate(e.target.value);
//   const handleEndDateChange = (e) => setSelectedEndDate(e.target.value);

//   const filteredTransactions = transactionsData.filter((transaction) => {
//     const tickerMatch =
//       selectedTicker === "All" ||
//       selectedTicker === "" ||
//       (transaction.ticker?.toLowerCase().trim() || "").includes(
//         selectedTicker.toLowerCase().trim()
//       );

//     const companyNameMatch =
//       selectedCompanyName === "All" ||
//       selectedCompanyName === "" ||
//       (transaction.company_name?.toLowerCase().trim() || "").includes(
//         selectedCompanyName.toLowerCase().trim()
//       );

//     const transactionDate = new Date(transaction.date);
//     const startDate = selectedStartDate ? new Date(selectedStartDate) : null;
//     const endDate = selectedEndDate ? new Date(selectedEndDate) : null;
//     const dateRangeMatch =
//       (!startDate || transactionDate >= startDate) &&
//       (!endDate || transactionDate <= endDate);

//     return tickerMatch && companyNameMatch && dateRangeMatch;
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
//         Australia Insider Transactions
//       </h2>

//       {transactionsData && transactionsData.length > 0 ? (
//         <>
//           <AusInsiderTransactionsFilters
//             selectedTicker={selectedTicker}
//             selectedStartDate={selectedStartDate}
//             selectedEndDate={selectedEndDate}
//             handleTickerChange={handleTickerChange}
//             handleStartDateChange={handleStartDateChange}
//             handleEndDateChange={handleEndDateChange}
//           />

//           <TableAusInsiderTransactions homeData={paginatedData} rows={12} />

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

// export default AustraliaInsiderTransaction;

// import React, { useState, useEffect, useMemo } from "react";
// import AusInsiderTransactionsFilters from "./AusInsiderTransactionsFilters";
// import Pagination from "./InvestmentsStockListPagination";
// import TableAusInsiderTransactions from "../components/TableAusInsiderTransactions";

// const AustraliaInsiderTransaction = () => {
//   const [transactionsData, setTransactionsData] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   const [selectedTicker, setSelectedTicker] = useState("");
//   const [selectedCompanyName, setSelectedCompanyName] = useState("");
//   const [selectedStartDate, setSelectedStartDate] = useState("");
//   const [selectedEndDate, setSelectedEndDate] = useState("");

//   // New sorting states
//   const [selectedSortColumn, setSelectedSortColumn] = useState("");
//   const [selectedSortDirection, setSelectedSortDirection] = useState("");

//   const [currentPage, setCurrentPage] = useState(1);
//   const itemsPerPage = 10;

//   // Change refresh interval to 20 minutes (20 * 60 * 1000 milliseconds)
//   const refreshInterval = 20 * 60 * 1000;

//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         const response = await fetch(
//           "https://web-production-d96b.up.railway.app/api/australia-insider-transactions/"
//         );
//         if (!response.ok) throw new Error(`Error: ${response.status}`);
//         const data = await response.json();

//         setTransactionsData(data);

//         sessionStorage.setItem("australiaTransactions", JSON.stringify(data));
//         sessionStorage.setItem("fetchTimestamp", Date.now().toString());

//         setLoading(false);
//       } catch (err) {
//         setError(err);
//         setLoading(false);
//       }
//     };

//     const checkDataAndFetchIfNeeded = () => {
//       const storedData = sessionStorage.getItem("australiaTransactions");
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
//         setTransactionsData(parsedData);
//         setLoading(false);
//       } else {
//         fetchData();
//       }
//     };

//     checkDataAndFetchIfNeeded();
//   }, []);

//   const handleTickerChange = (e) => setSelectedTicker(e.target.value);
//   const handleCompanyNameChange = (e) => setSelectedCompanyName(e.target.value);
//   const handleStartDateChange = (e) => setSelectedStartDate(e.target.value);
//   const handleEndDateChange = (e) => setSelectedEndDate(e.target.value);

//   // New sort change handler
//   const handleSortChange = (e) => {
//     const [column, direction] = e.target.value.split("-");
//     setSelectedSortColumn(column);
//     setSelectedSortDirection(direction);
//     setCurrentPage(1); // Reset to first page when sorting changes
//   };

//   // Comprehensive filtered and sorted transactions
//   const processedTransactions = useMemo(() => {
//     // First, filter the transactions
//     let result = transactionsData.filter((transaction) => {
//       const tickerMatch =
//         selectedTicker === "" ||
//         (transaction.ticker?.toLowerCase().trim() || "").includes(
//           selectedTicker.toLowerCase().trim()
//         );

//       const companyNameMatch =
//         selectedCompanyName === "All" ||
//         selectedCompanyName === "" ||
//         (transaction.company_name?.toLowerCase().trim() || "").includes(
//           selectedCompanyName.toLowerCase().trim()
//         );

//       const transactionDate = new Date(transaction.date);
//       const startDate = selectedStartDate ? new Date(selectedStartDate) : null;
//       const endDate = selectedEndDate ? new Date(selectedEndDate) : null;
//       const dateRangeMatch =
//         (!startDate || transactionDate >= startDate) &&
//         (!endDate || transactionDate <= endDate);

//       return tickerMatch && companyNameMatch && dateRangeMatch;
//     });

//     // Then, sort the filtered transactions if a sort column is selected
//     if (selectedSortColumn) {
//       result.sort((a, b) => {
//         let valueA, valueB;

//         if (selectedSortColumn === "value") {
//           // Remove non-numeric characters and parse float
//           valueA = parseFloat(a.value.replace(/[^\d.-]/g, "")) || 0;
//           valueB = parseFloat(b.value.replace(/[^\d.-]/g, "")) || 0;
//         } else if (selectedSortColumn === "date") {
//           valueA = new Date(a.date);
//           valueB = new Date(b.date);
//         }

//         // Determine sort direction
//         return selectedSortDirection === "asc"
//           ? valueA - valueB
//           : valueB - valueA;
//       });
//     }

//     return result;
//   }, [
//     transactionsData,
//     selectedTicker,
//     selectedCompanyName,
//     selectedStartDate,
//     selectedEndDate,
//     selectedSortColumn,
//     selectedSortDirection,
//   ]);

//   // Pagination calculations
//   const totalPages = Math.ceil(processedTransactions.length / itemsPerPage);
//   const paginatedData = processedTransactions.slice(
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
//         Australia Insider Transactions
//       </h2>

//       {transactionsData && transactionsData.length > 0 ? (
//         <>
//           <AusInsiderTransactionsFilters
//             selectedTicker={selectedTicker}
//             selectedCompanyName={selectedCompanyName}
//             selectedStartDate={selectedStartDate}
//             selectedEndDate={selectedEndDate}
//             selectedSortColumn={selectedSortColumn}
//             selectedSortDirection={selectedSortDirection}
//             handleTickerChange={handleTickerChange}
//             handleCompanyNameChange={handleCompanyNameChange}
//             handleStartDateChange={handleStartDateChange}
//             handleEndDateChange={handleEndDateChange}
//             handleSortChange={handleSortChange}
//           />

//           <TableAusInsiderTransactions homeData={paginatedData} rows={12} />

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

// export default AustraliaInsiderTransaction;

// import React, { useState, useEffect, useMemo } from "react";
// import AusInsiderTransactionsFilters from "./AusInsiderTransactionsFilters";
// import Pagination from "./InvestmentsStockListPagination";
// import TableAusInsiderTransactions from "../components/TableAusInsiderTransactions";

// const AustraliaInsiderTransaction = () => {
//   const [transactionsData, setTransactionsData] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   const [selectedTicker, setSelectedTicker] = useState("");
//   const [selectedCompanyName, setSelectedCompanyName] = useState("");
//   const [selectedStartDate, setSelectedStartDate] = useState("");
//   const [selectedEndDate, setSelectedEndDate] = useState("");

//   // New sorting states
//   const [selectedSortColumn, setSelectedSortColumn] = useState("");
//   const [selectedSortDirection, setSelectedSortDirection] = useState("");

//   const [currentPage, setCurrentPage] = useState(1);
//   const itemsPerPage = 10;

//   // Change refresh interval to 20 minutes (20 * 60 * 1000 milliseconds)
//   const refreshInterval = 20 * 60 * 1000;

//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         const response = await fetch(
//           "https://web-production-d96b.up.railway.app/api/australia-insider-transactions/"
//         );
//         if (!response.ok) throw new Error(`Error: ${response.status}`);
//         const data = await response.json();

//         setTransactionsData(data);

//         sessionStorage.setItem("australiaTransactions", JSON.stringify(data));
//         sessionStorage.setItem("fetchTimestamp", Date.now().toString());

//         setLoading(false);
//       } catch (err) {
//         setError(err);
//         setLoading(false);
//       }
//     };

//     const checkDataAndFetchIfNeeded = () => {
//       const storedData = sessionStorage.getItem("australiaTransactions");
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
//         setTransactionsData(parsedData);
//         setLoading(false);
//       } else {
//         fetchData();
//       }
//     };

//     checkDataAndFetchIfNeeded();
//   }, []);

//   const handleTickerChange = (e) => {
//     setSelectedTicker(e.target.value);
//     setCurrentPage(1); // Reset to first page when filter changes
//   };

//   const handleCompanyNameChange = (e) => {
//     setSelectedCompanyName(e.target.value);
//     setCurrentPage(1); // Reset to first page when filter changes
//   };

//   const handleStartDateChange = (e) => {
//     setSelectedStartDate(e.target.value);
//     setCurrentPage(1); // Reset to first page when filter changes
//   };

//   const handleEndDateChange = (e) => {
//     setSelectedEndDate(e.target.value);
//     setCurrentPage(1); // Reset to first page when filter changes
//   };

//   // New sort change handler
//   const handleSortChange = (e) => {
//     const [column, direction] = e.target.value.split("-");
//     setSelectedSortColumn(column);
//     setSelectedSortDirection(direction);
//     setCurrentPage(1); // Reset to first page when sorting changes
//   };

//   // Comprehensive filtered and sorted transactions
//   const processedTransactions = useMemo(() => {
//     // First, filter the transactions
//     let result = transactionsData.filter((transaction) => {
//       const tickerMatch =
//         selectedTicker === "" ||
//         (transaction.ticker?.toLowerCase().trim() || "").includes(
//           selectedTicker.toLowerCase().trim()
//         );

//       const companyNameMatch =
//         selectedCompanyName === "" ||
//         (transaction.company_name?.toLowerCase().trim() || "").includes(
//           selectedCompanyName.toLowerCase().trim()
//         );

//       const transactionDate = new Date(transaction.date);
//       const startDate = selectedStartDate ? new Date(selectedStartDate) : null;
//       const endDate = selectedEndDate ? new Date(selectedEndDate) : null;
//       const dateRangeMatch =
//         (!startDate || transactionDate >= startDate) &&
//         (!endDate || transactionDate <= endDate);

//       return tickerMatch && companyNameMatch && dateRangeMatch;
//     });

//     // Then, sort the filtered transactions if a sort column is selected
//     if (selectedSortColumn) {
//       result.sort((a, b) => {
//         let valueA, valueB;

//         if (selectedSortColumn === "value") {
//           // Remove non-numeric characters and parse float
//           valueA = parseFloat(a.value.replace(/[^\d.-]/g, "")) || 0;
//           valueB = parseFloat(b.value.replace(/[^\d.-]/g, "")) || 0;
//         } else if (selectedSortColumn === "date") {
//           valueA = new Date(a.date);
//           valueB = new Date(b.date);
//         }

//         // Determine sort direction
//         return selectedSortDirection === "asc"
//           ? valueA - valueB
//           : valueB - valueA;
//       });
//     }

//     return result;
//   }, [
//     transactionsData,
//     selectedTicker,
//     selectedCompanyName,
//     selectedStartDate,
//     selectedEndDate,
//     selectedSortColumn,
//     selectedSortDirection,
//   ]);

//   // Pagination calculations
//   const totalPages = Math.ceil(processedTransactions.length / itemsPerPage);
//   const paginatedData = processedTransactions.slice(
//     (currentPage - 1) * itemsPerPage,
//     currentPage * itemsPerPage
//   );

//   const handlePageChange = (pageNumber) => {
//     if (pageNumber >= 1 && pageNumber <= totalPages) {
//       setCurrentPage(pageNumber);
//     }
//   };

//   // If no data matches filters, reset to first page
//   useEffect(() => {
//     if (processedTransactions.length > 0 && currentPage > totalPages) {
//       setCurrentPage(1);
//     }
//   }, [processedTransactions, currentPage, totalPages]);

//   if (loading) return <p>Loading...</p>;
//   if (error) return <p>Error fetching data: {error.message}</p>;

//   return (
//     <div className="bg-green/10 p-2 py-4 md:p-8 rounded-md mb-7">
//       <h2 className="flex items-center text-[1rem] md:text-[1.4rem] frank mb-6 font-semibold text-black1/90 capitalize">
//         Australia Insider Transactions
//       </h2>

//       {transactionsData && transactionsData.length > 0 ? (
//         <>
//           <AusInsiderTransactionsFilters
//             selectedTicker={selectedTicker}
//             selectedCompanyName={selectedCompanyName}
//             selectedStartDate={selectedStartDate}
//             selectedEndDate={selectedEndDate}
//             selectedSortColumn={selectedSortColumn}
//             selectedSortDirection={selectedSortDirection}
//             handleTickerChange={handleTickerChange}
//             handleCompanyNameChange={handleCompanyNameChange}
//             handleStartDateChange={handleStartDateChange}
//             handleEndDateChange={handleEndDateChange}
//             handleSortChange={handleSortChange}
//           />

//           {paginatedData.length > 0 ? (
//             <>
//               <TableAusInsiderTransactions homeData={paginatedData} rows={12} />

//               <Pagination
//                 currentPage={currentPage}
//                 totalPages={totalPages}
//                 onPageChange={handlePageChange}
//               />
//             </>
//           ) : (
//             <p className="text-center text-lightgray">
//               No matching transactions found.
//             </p>
//           )}
//         </>
//       ) : (
//         <p className="text-center text-gray-300">Data not available.</p>
//       )}
//     </div>
//   );
// };

// export default AustraliaInsiderTransaction;

// import React, { useState, useEffect, useMemo } from "react";
// import AusInsiderTransactionsFilters from "./AusInsiderTransactionsFilters";
// import Pagination from "./InvestmentsStockListPagination";
// import TableAusInsiderTransactions from "../components/TableAusInsiderTransactions";

// const AustraliaInsiderTransaction = () => {
//   const [transactionsData, setTransactionsData] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   const [selectedTicker, setSelectedTicker] = useState("");
//   const [selectedCompanyName, setSelectedCompanyName] = useState("");
//   const [selectedStartDate, setSelectedStartDate] = useState("");
//   const [selectedEndDate, setSelectedEndDate] = useState("");

//   const [currentPage, setCurrentPage] = useState(1);
//   const itemsPerPage = 10;

//   // Change refresh interval to 20 minutes (20 * 60 * 1000 milliseconds)
//   const refreshInterval = 20 * 60 * 1000;

//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         const response = await fetch(
//           "https://web-production-d96b.up.railway.app/api/australia-insider-transactions/"
//         );
//         if (!response.ok) throw new Error(`Error: ${response.status}`);
//         const data = await response.json();

//         setTransactionsData(data);

//         sessionStorage.setItem("australiaTransactions", JSON.stringify(data));
//         sessionStorage.setItem("fetchTimestamp", Date.now().toString());

//         setLoading(false);
//       } catch (err) {
//         setError(err);
//         setLoading(false);
//       }
//     };

//     const checkDataAndFetchIfNeeded = () => {
//       const storedData = sessionStorage.getItem("australiaTransactions");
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
//         setTransactionsData(parsedData);
//         setLoading(false);
//       } else {
//         fetchData();
//       }
//     };

//     checkDataAndFetchIfNeeded();
//   }, []);

//   const handleTickerChange = (e) => {
//     setSelectedTicker(e.target.value);
//     setCurrentPage(1); // Reset to first page when filter changes
//   };

//   const handleCompanyNameChange = (e) => {
//     setSelectedCompanyName(e.target.value);
//     setCurrentPage(1); // Reset to first page when filter changes
//   };

//   const handleStartDateChange = (e) => {
//     setSelectedStartDate(e.target.value);
//     setCurrentPage(1); // Reset to first page when filter changes
//   };

//   const handleEndDateChange = (e) => {
//     setSelectedEndDate(e.target.value);
//     setCurrentPage(1); // Reset to first page when filter changes
//   };

//   // Comprehensive filtered transactions
//   const processedTransactions = useMemo(() => {
//     // First, filter the transactions
//     let result = transactionsData.filter((transaction) => {
//       const tickerMatch =
//         selectedTicker === "" ||
//         (transaction.ticker?.toLowerCase().trim() || "").includes(
//           selectedTicker.toLowerCase().trim()
//         );

//       const companyNameMatch =
//         selectedCompanyName === "" ||
//         (transaction.company_name?.toLowerCase().trim() || "").includes(
//           selectedCompanyName.toLowerCase().trim()
//         );

//       const transactionDate = new Date(transaction.date);
//       const startDate = selectedStartDate ? new Date(selectedStartDate) : null;
//       const endDate = selectedEndDate ? new Date(selectedEndDate) : null;
//       const dateRangeMatch =
//         (!startDate || transactionDate >= startDate) &&
//         (!endDate || transactionDate <= endDate);

//       return tickerMatch && companyNameMatch && dateRangeMatch;
//     });

//     return result;
//   }, [
//     transactionsData,
//     selectedTicker,
//     selectedCompanyName,
//     selectedStartDate,
//     selectedEndDate,
//   ]);

//   // Pagination calculations
//   // Pagination calculations now use sortedData from the table component
//   const totalPages = Math.ceil(sortedData.length / itemsPerPage);
//   const paginatedData = sortedData.slice(
//     (currentPage - 1) * itemsPerPage,
//     currentPage * itemsPerPage
//   );

//   const handlePageChange = (pageNumber) => {
//     if (pageNumber >= 1 && pageNumber <= totalPages) {
//       setCurrentPage(pageNumber);
//     }
//   };

//   // If no data matches filters, reset to first page
//   useEffect(() => {
//     if (processedTransactions.length > 0 && currentPage > totalPages) {
//       setCurrentPage(1);
//     }
//   }, [processedTransactions, currentPage, totalPages]);

//   if (loading) return <p>Loading...</p>;
//   if (error) return <p>Error fetching data: {error.message}</p>;

//   return (
//     <div className="bg-green/10 p-2 py-4 md:p-8 rounded-md mb-7">
//       <h2 className="flex items-center text-[1rem] md:text-[1.4rem] frank mb-6 font-semibold text-black1/90 capitalize">
//         Australia Insider Transactions
//       </h2>

//       {transactionsData && transactionsData.length > 0 ? (
//         <>
//           <AusInsiderTransactionsFilters
//             selectedTicker={selectedTicker}
//             selectedCompanyName={selectedCompanyName}
//             selectedStartDate={selectedStartDate}
//             selectedEndDate={selectedEndDate}
//             handleTickerChange={handleTickerChange}
//             handleCompanyNameChange={handleCompanyNameChange}
//             handleStartDateChange={handleStartDateChange}
//             handleEndDateChange={handleEndDateChange}
//           />

//           {paginatedData.length > 0 ? (
//             <>
//               <TableAusInsiderTransactions homeData={paginatedData} rows={12} />

//               <Pagination
//                 currentPage={currentPage}
//                 totalPages={totalPages}
//                 onPageChange={handlePageChange}
//               />
//             </>
//           ) : (
//             <p className="text-center text-lightgray">
//               No matching transactions found.
//             </p>
//           )}
//         </>
//       ) : (
//         <p className="text-center text-gray-300">Data not available.</p>
//       )}
//     </div>
//   );
// };

// export default AustraliaInsiderTransaction;

import React, { useState, useEffect, useMemo } from "react";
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

  // New sorting state
  const [sortColumn, setSortColumn] = useState(null);
  const [sortDirection, setSortDirection] = useState(null);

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

  const handleTickerChange = (e) => {
    setSelectedTicker(e.target.value);
    setCurrentPage(1);
  };

  const handleCompanyNameChange = (e) => {
    setSelectedCompanyName(e.target.value);
    setCurrentPage(1);
  };

  const handleStartDateChange = (e) => {
    setSelectedStartDate(e.target.value);
    setCurrentPage(1);
  };

  const handleEndDateChange = (e) => {
    setSelectedEndDate(e.target.value);
    setCurrentPage(1);
  };

  // Comprehensive filtered and sorted transactions
  const processedTransactions = useMemo(() => {
    // First, filter the transactions
    let result = transactionsData.filter((transaction) => {
      const tickerMatch =
        selectedTicker === "" ||
        (transaction.ticker?.toLowerCase().trim() || "").includes(
          selectedTicker.toLowerCase().trim()
        );

      const companyNameMatch =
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

    // Then, sort the filtered transactions if a sort column is selected
    if (sortColumn) {
      result.sort((a, b) => {
        const valueA = parseFloat(a.value.replace(/[^\d.-]/g, "")) || 0;
        const valueB = parseFloat(b.value.replace(/[^\d.-]/g, "")) || 0;

        if (sortColumn === "amount") {
          return sortDirection === "asc" ? valueA - valueB : valueB - valueA;
        }

        return 0;
      });
    }

    return result;
  }, [
    transactionsData,
    selectedTicker,
    selectedCompanyName,
    selectedStartDate,
    selectedEndDate,
    sortColumn,
    sortDirection,
  ]);

  // Pagination calculations
  const totalPages = Math.ceil(processedTransactions.length / itemsPerPage);
  const paginatedData = processedTransactions.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handlePageChange = (pageNumber) => {
    if (pageNumber >= 1 && pageNumber <= totalPages) {
      setCurrentPage(pageNumber);
    }
  };

  // Sorting handler
  const handleSort = (column) => {
    if (sortColumn === column) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortColumn(column);
      setSortDirection("asc");
    }
    setCurrentPage(1); // Reset to first page when sorting
  };

  // If no data matches filters, reset to first page
  useEffect(() => {
    if (processedTransactions.length > 0 && currentPage > totalPages) {
      setCurrentPage(1);
    }
  }, [processedTransactions, currentPage, totalPages]);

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
            selectedCompanyName={selectedCompanyName}
            selectedStartDate={selectedStartDate}
            selectedEndDate={selectedEndDate}
            handleTickerChange={handleTickerChange}
            handleCompanyNameChange={handleCompanyNameChange}
            handleStartDateChange={handleStartDateChange}
            handleEndDateChange={handleEndDateChange}
          />

          {paginatedData.length > 0 ? (
            <>
              <TableAusInsiderTransactions
                homeData={paginatedData}
                rows={12}
                sortColumn={sortColumn}
                sortDirection={sortDirection}
                onSort={handleSort}
              />

              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={handlePageChange}
              />
            </>
          ) : (
            <p className="text-center text-lightgray">
              No matching transactions found.
            </p>
          )}
        </>
      ) : (
        <p className="text-center text-gray-300">Data not available.</p>
      )}
    </div>
  );
};

export default AustraliaInsiderTransaction;
