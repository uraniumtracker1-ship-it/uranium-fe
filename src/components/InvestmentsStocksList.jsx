// import Pagination from "./InvestmentsStockListPagination";
// import StockFilters from "./InvestmentsStocksTableFilters";
// import InvestmentsStocksTable from "./InvestmentsStocksTable";
// import useStockFilterHandlers from "./StockFilterHandlers"; // Import the filter handlers

// const PAGE_SIZE = 15;

// const InvestmentsStocksList = ({ stocksInvestmentsTable }) => {
//   // If stocksInvestmentsTable is null, undefined, or empty, provide a fallback value
//   const safeStocksInvestmentsTable = stocksInvestmentsTable || [];

//   const {
//     filteredByAllCriteria,
//     currentPage,
//     setCurrentPage,
//     selectedTypes,
//     selectedExchanges,
//     selectedCountries,
//     selectedMineCountries,
//     selectedMarketCap,
//     selectedYTD,
//     handleTypeChange,
//     handleExchangeChange,
//     handleCountryChange,
//     handleMineLocationChange,
//     handleMarketCapChange,
//     handleYTDChange,
//   } = useStockFilterHandlers(safeStocksInvestmentsTable); // Use the safe fallback value

//   const totalPages = Math.ceil(filteredByAllCriteria.length / PAGE_SIZE);
//   const displayedData = filteredByAllCriteria.slice(
//     (currentPage - 1) * PAGE_SIZE,
//     currentPage * PAGE_SIZE
//   );

//   const getColorClass = (value) => (value < 0 ? "text-red-500" : "text-lime1");

//   return (
//     <div id="investment" className="w-full bg-zinc-800/30 p-8 rounded-md mb-24">
//       <h2 className="flex items-center text-[1rem] md:text-[1.4rem] frank mb-6 font-medium text-white capitalize">
//         Investment Stocks
//       </h2>

//       {/* Display a message if there's no data */}
//       {safeStocksInvestmentsTable.length === 0 ? (
//         <p className="text-white/50">No investment stocks available.</p>
//       ) : (
//         <>
//           {/* Filter Section */}
//           <StockFilters
//             selectedTypes={selectedTypes}
//             selectedExchanges={selectedExchanges}
//             selectedCountries={selectedCountries}
//             selectedMineCountries={selectedMineCountries}
//             selectedMarketCap={selectedMarketCap}
//             selectedYTD={selectedYTD}
//             handleTypeChange={handleTypeChange}
//             handleExchangeChange={handleExchangeChange}
//             handleCountryChange={handleCountryChange}
//             handleMineLocationChange={handleMineLocationChange}
//             handleMarketCapChange={handleMarketCapChange}
//             handleYTDChange={handleYTDChange}
//           />

//           {/* Stocks Table */}
//           <InvestmentsStocksTable
//             displayedData={displayedData}
//             getColorClass={getColorClass}
//           />

//           {/* Pagination */}
//           <Pagination
//             currentPage={currentPage}
//             totalPages={totalPages}
//             onPageChange={setCurrentPage}
//           />
//         </>
//       )}
//     </div>
//   );
// };

// export default InvestmentsStocksList;

import React from "react";
import Pagination from "./InvestmentsStockListPagination";
import StockFilters from "./InvestmentsStocksTableFilters";
import InvestmentsStocksTable from "./InvestmentsStocksTable";
import useStockFilterHandlers from "./StockFilterHandlers";

const PAGE_SIZE = 15;

const InvestmentsStocksList = ({ stocksInvestmentsTable }) => {
  const safeStocksInvestmentsTable = stocksInvestmentsTable || [];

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
    urnmFilter,
    urnjFilter,
    uraFilter,
    geigerFilter,
    handleTypeChange,
    handleExchangeChange,
    handleCountryChange,
    handleMineLocationChange,
    handleMarketCapChange,
    handleYTDChange,
    handleUrnmFilterChange,
    handleUrnjFilterChange,
    handleUraFilterChange,
    handleGeigerFilterChange,
  } = useStockFilterHandlers(safeStocksInvestmentsTable);

  const totalPages = Math.ceil(filteredByAllCriteria.length / PAGE_SIZE);
  const displayedData = filteredByAllCriteria.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  );

  const getColorClass = (value) => (value < 0 ? "text-red-500" : "text-lime1");

  return (
    <div id="investment" className="w-full bg-zinc-800/30 p-8 rounded-md mb-24">
      <h2 className="flex items-center text-[1rem] md:text-[1.4rem] frank mb-6 font-medium text-white capitalize">
        Investment Stocks
      </h2>

      {safeStocksInvestmentsTable.length === 0 ? (
        <p className="text-white/50">No investment stocks available.</p>
      ) : (
        <>
          <StockFilters
            selectedTypes={selectedTypes}
            selectedExchanges={selectedExchanges}
            selectedCountries={selectedCountries}
            selectedMineCountries={selectedMineCountries}
            selectedMarketCap={selectedMarketCap}
            selectedYTD={selectedYTD}
            urnmFilter={urnmFilter}
            urnjFilter={urnjFilter}
            uraFilter={uraFilter}
            geigerFilter={geigerFilter}
            handleTypeChange={handleTypeChange}
            handleExchangeChange={handleExchangeChange}
            handleCountryChange={handleCountryChange}
            handleMineLocationChange={handleMineLocationChange}
            handleMarketCapChange={handleMarketCapChange}
            handleYTDChange={handleYTDChange}
            handleUrnmFilterChange={handleUrnmFilterChange}
            handleUrnjFilterChange={handleUrnjFilterChange}
            handleUraFilterChange={handleUraFilterChange}
            handleGeigerFilterChange={handleGeigerFilterChange}
          />

          <InvestmentsStocksTable
            displayedData={displayedData}
            getColorClass={getColorClass}
          />

          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        </>
      )}
    </div>
  );
};

export default InvestmentsStocksList;
