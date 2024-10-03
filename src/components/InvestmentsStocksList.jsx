// import { useState, useEffect } from "react";
// import Pagination from "./InvestmentsStockListPagination";
// import StockFilters from "./InvestmentsStocksTableFilters"; // Import the StockFilters component
// import InvestmentsStocksTable from "./InvestmentsStocksTable"; // Import the new table component

// const PAGE_SIZE = 15;

// const InvestmentsStocksList = ({ stocksInvestmentsTable }) => {
//   const [filteredData, setFilteredData] = useState([]);
//   const [currentPage, setCurrentPage] = useState(1);
//   const [selectedTypes, setSelectedTypes] = useState("All"); // Initialize with "all"
//   const [selectedExchanges, setSelectedExchanges] = useState("All"); // Initialize with "all"
//   const [selectedCountries, setSelectedCountries] = useState(["All"]); // Initialize with "all"
//   const [selectedMineCountries, setSelectedMineCountries] = useState(["All"]); // Initialize with "all"
//   const [selectedMarketCap, setSelectedMarketCap] = useState("All"); // Initialize with "All"
//   const [selectedYTD, setSelectedYTD] = useState("All");
//   useEffect(() => {
//     // Initialize with original data
//     if (
//       Array.isArray(stocksInvestmentsTable) &&
//       stocksInvestmentsTable.length
//     ) {
//       setFilteredData(stocksInvestmentsTable);
//     } else {
//       setFilteredData([]);
//     }
//   }, [stocksInvestmentsTable]);

//   const handleTypeChange = (event) => {
//     const value = event.target.value;
//     setSelectedTypes(value); // Update the selected type
//     setCurrentPage(1); // Reset to first page when filter changes
//   };

//   const handleExchangeChange = (event) => {
//     const value = event.target.value;
//     setSelectedExchanges(value); // Update the selected exchange
//     setCurrentPage(1); // Reset to first page when filter changes
//   };

//   const handleCountryChange = (event) => {
//     const { options } = event.target;
//     const values = [];
//     let allSelected = true;

//     for (let i = 0; i < options.length; i++) {
//       if (options[i].selected) {
//         values.push(options[i].value);
//         if (options[i].value !== "All") {
//           allSelected = false; // If any specific country is selected, "all" should not be selected
//         }
//       }
//     }

//     // If "all" is selected or nothing is selected, reset to "all"
//     if (allSelected || values.length === 0) {
//       setSelectedCountries(["All"]);
//     } else {
//       setSelectedCountries(values);
//     }
//     setCurrentPage(1); // Reset to first page when filter changes
//   };

//   const handleMineLocationChange = (event) => {
//     const { options } = event.target;
//     const values = [];
//     let allSelected = true;

//     for (let i = 0; i < options.length; i++) {
//       if (options[i].selected) {
//         values.push(options[i].value);
//         if (options[i].value !== "All") {
//           allSelected = false; // If any specific mine location is selected, "all" should not be selected
//         }
//       }
//     }

//     // If "all" is selected or nothing is selected, reset to "all"
//     if (allSelected || values.length === 0) {
//       setSelectedMineCountries(["All"]);
//     } else {
//       setSelectedMineCountries(values);
//     }
//     setCurrentPage(1); // Reset to first page when filter changes
//   };

//   //market cap
//   const handleMarketCapChange = (event) => {
//     const value = event.target.value;
//     // Convert selected value to a number if it's not "All"
//     if (value !== "All") {
//       // If the selected value is a number, set it directly, else use the value array
//       setSelectedMarketCap(
//         typeof value === "string" && value.includes(",")
//           ? value.split(",").map(Number)
//           : Number(value)
//       );
//     } else {
//       setSelectedMarketCap(value);
//     }
//     setCurrentPage(1); // Reset to first page when filter changes
//   };

//   const handleYTDChange = (event) => {
//     const value = event.target.value;

//     // Convert selected value to a number or array of numbers, if applicable
//     if (value !== "All") {
//       setSelectedYTD(
//         typeof value === "string" && value.includes(",")
//           ? value.split(",").map(Number) // Split range and convert to numbers
//           : Number(value) // Convert single value to a number
//       );
//     } else {
//       setSelectedYTD(value); // If "All", keep it as a string
//     }

//     setCurrentPage(1); // Reset to first page when filter changes
//   };

//   // Apply filter based on selected types, exchanges, and countries
//   // Apply filter based on selected types, exchanges, countries, and YTD performance
//   const filteredByTypeExchangeCountryLocationMarketCapYTD = filteredData.filter(
//     (stock) => {
//       const typeMatch =
//         selectedTypes === "All" || selectedTypes === stock.stock_type;
//       const exchangeMatch =
//         selectedExchanges === "All" ||
//         selectedExchanges === stock.stock_exchange;
//       const countryMatch =
//         selectedCountries.includes("All") ||
//         selectedCountries.includes(stock.domiciled);
//       const mineLocationMatch =
//         selectedMineCountries.includes("All") ||
//         selectedMineCountries.includes(stock.mine_location);

//       // Market Cap match
//       let marketCapMatch = true;
//       if (selectedMarketCap !== "All") {
//         if (Array.isArray(selectedMarketCap)) {
//           const [minCap, maxCap] = selectedMarketCap;
//           marketCapMatch =
//             stock.marketcap >= minCap && stock.marketcap <= maxCap;
//         } else {
//           marketCapMatch = stock.marketcap <= selectedMarketCap;
//         }
//       }

//       // YTD match
//       // YTD match logic similar to Market Cap match
//       let ytdMatch = true;
//       if (selectedYTD !== "All") {
//         if (Array.isArray(selectedYTD)) {
//           const [minYTD, maxYTD] = selectedYTD;
//           ytdMatch = stock.ytd >= minYTD && stock.ytd <= maxYTD;
//         } else {
//           // Handling single values, such as "Above 100%" and "Below 0%"
//           ytdMatch = stock.ytd >= selectedYTD;
//           if (selectedYTD === -1) {
//             ytdMatch = stock.ytd < 0; // For "Below 0%" case
//           }
//         }
//       }

//       return (
//         typeMatch &&
//         exchangeMatch &&
//         countryMatch &&
//         mineLocationMatch &&
//         marketCapMatch &&
//         ytdMatch
//       );
//     }
//   );

//   // Calculate total pages based on filtered data
//   const totalPages = Math.ceil(
//     filteredByTypeExchangeCountryLocationMarketCapYTD.length / PAGE_SIZE
//   );
//   const displayedData = filteredByTypeExchangeCountryLocationMarketCapYTD.slice(
//     (currentPage - 1) * PAGE_SIZE,
//     currentPage * PAGE_SIZE
//   );

//   // Function to determine the color class based on the value
//   const getColorClass = (value) =>
//     value < 0 ? "text-red-500" : "text-green-500";

//   return (
//     <div
//       id="investment"
//       className="w-full bg-zinc-800/30 p-8  rounded-md mb-24"
//     >
//       <h2 className="flex items-center text-[1rem] md:text-[1.4rem] frank mb-6 font-medium text-white capitalize">
//         Investment Stocks
//       </h2>

//       {/* Filter Section */}
//       <StockFilters
//         selectedTypes={selectedTypes}
//         selectedExchanges={selectedExchanges}
//         selectedCountries={selectedCountries}
//         selectedMineCountries={selectedMineCountries}
//         selectedMarketCap={selectedMarketCap}
//         selectedYTD={selectedYTD} // Pass the selected YTD to StockFilters
//         handleTypeChange={handleTypeChange}
//         handleExchangeChange={handleExchangeChange}
//         handleCountryChange={handleCountryChange}
//         handleMineLocationChange={handleMineLocationChange}
//         handleMarketCapChange={handleMarketCapChange}
//         handleYTDChange={handleYTDChange} // Pass the new handler to StockFilters
//       />
//       <InvestmentsStocksTable
//         displayedData={displayedData}
//         getColorClass={getColorClass}
//       />
//       {/* Pagination */}
//       <Pagination
//         currentPage={currentPage}
//         totalPages={totalPages}
//         onPageChange={setCurrentPage} // Update to pass the correct prop name
//       />
//     </div>
//   );
// };

// export default InvestmentsStocksList;

import Pagination from "./InvestmentsStockListPagination";
import StockFilters from "./InvestmentsStocksTableFilters";
import InvestmentsStocksTable from "./InvestmentsStocksTable";
import useStockFilterHandlers from "./StockFilterHandlers"; // Import the filter handlers

const PAGE_SIZE = 15;

const InvestmentsStocksList = ({ stocksInvestmentsTable }) => {
  const {
    filteredByAllCriteria,
    currentPage,
    setCurrentPage,
    selectedTypes,
    selectedExchanges,
    selectedCountries,
    selectedMineCountries,
    selectedMarketCap,
    selectedYTD,
    handleTypeChange,
    handleExchangeChange,
    handleCountryChange,
    handleMineLocationChange,
    handleMarketCapChange,
    handleYTDChange,
  } = useStockFilterHandlers(stocksInvestmentsTable); // Destructure everything

  const totalPages = Math.ceil(filteredByAllCriteria.length / PAGE_SIZE);
  const displayedData = filteredByAllCriteria.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  );

  const getColorClass = (value) =>
    value < 0 ? "text-red-500" : "text-green-500";

  return (
    <div id="investment" className="w-full bg-zinc-800/30 p-8 rounded-md mb-24">
      <h2 className="flex items-center text-[1rem] md:text-[1.4rem] frank mb-6 font-medium text-white capitalize">
        Investment Stocks
      </h2>

      {/* Filter Section */}
      <StockFilters
        selectedTypes={selectedTypes}
        selectedExchanges={selectedExchanges}
        selectedCountries={selectedCountries}
        selectedMineCountries={selectedMineCountries}
        selectedMarketCap={selectedMarketCap}
        selectedYTD={selectedYTD}
        handleTypeChange={handleTypeChange}
        handleExchangeChange={handleExchangeChange}
        handleCountryChange={handleCountryChange}
        handleMineLocationChange={handleMineLocationChange}
        handleMarketCapChange={handleMarketCapChange}
        handleYTDChange={handleYTDChange}
      />

      {/* Stocks Table */}
      <InvestmentsStocksTable
        displayedData={displayedData}
        getColorClass={getColorClass}
      />

      {/* Pagination */}
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
      />
    </div>
  );
};

export default InvestmentsStocksList;
