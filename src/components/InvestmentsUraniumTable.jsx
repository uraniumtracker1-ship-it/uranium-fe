import React, { useState } from "react";
import Pagination from "./InvestmentsStockListPagination";
import { flags } from "../flagsData";

const UraniumTable = ({ uraniumStocksTableData }) => {
  // Helper function to determine the color based on the numeric value
  const getColorClass = (value) => {
    return value < 0 ? "text-red-500" : "text-green-500";
  };

  // Safely format the number or return a fallback
  const formatNumber = (value, fallback = "N/A") => {
    const numberValue = Number(value);
    return isNaN(numberValue) ? fallback : numberValue.toFixed(2);
  };

  // Pagination related state and variables
  const [currentPage, setCurrentPage] = useState(1);
  const entriesPerPage = 15; // Number of items to show per page
  const totalPages = Math.ceil(uraniumStocksTableData.length / entriesPerPage);

  // Get the data to be displayed on the current page
  const paginatedData = uraniumStocksTableData.slice(
    (currentPage - 1) * entriesPerPage,
    currentPage * entriesPerPage
  );

  // Handle page change
  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  // Function to get the flag SVG based on country name
  const getCountryFlag = (countryName) => {
    const country = flags.countries.find(
      (flag) => flag.name.toLowerCase() === countryName.toLowerCase()
    );
    return country ? country.svg : countryName; // Return SVG if found, otherwise return the country name
  };

  return (
    <div
      className="w-full lg:w-[100%] mb-10 lg:mb-20 bg-zinc-800/30 p-8  rounded-md "
      id="stocks"
    >
      <h2 className="flex items-center text-[1rem] md:text-[1.4rem] frank mb-6  font-medium text-white capitalize">
        Uranium Stocks
      </h2>

      <div id="uranium-compo" className="overflow-x-auto">
        <div className="component-uranium" id="uranium-stocks">
          <table className="w-full uranium-stocks-table min-w-[600px] bg-black1">
            <thead className="bg-bg text-white/30 border-b border-white/10">
              <tr>
                <th className="px-2 py-2 md:px-4 md:py-[30px] text-left text-[10px] md:text-[11px] font-medium uppercase tracking-wider">
                  Country
                </th>
                <th className="px-2 py-2 md:px-4 md:py-[30px] text-left text-[10px] md:text-[11px] font-medium uppercase tracking-wider">
                  Symbol
                </th>
                <th className="px-2 py-2 md:px-4 md:py-[30px] text-left text-[10px] md:text-[11px] font-medium uppercase tracking-wider">
                  Name
                </th>
                <th className="px-2 py-2 md:px-4 md:py-[30px] text-left text-[10px] md:text-[11px] font-medium uppercase tracking-wider">
                  Current Price
                </th>
                <th className="px-2 py-2 md:px-4 md:py-[30px] text-left text-[10px] md:text-[11px] font-medium uppercase tracking-wider">
                  Last Price
                </th>
                <th className="px-2 py-2 md:px-4 md:py-[30px] text-left text-[10px] md:text-[11px] font-medium uppercase tracking-wider">
                  Return (1D)
                </th>
                <th className="px-2 py-2 md:px-4 md:py-[30px] text-left text-[10px] md:text-[11px] font-medium uppercase tracking-wider">
                  Return (1M)
                </th>
                <th className="px-2 py-2 md:px-4 md:py-[30px] text-left text-[10px] md:text-[11px] font-medium uppercase tracking-wider">
                  Return (1Y)
                </th>
                <th className="px-2 py-2 md:px-4 md:py-[30px] text-left text-[10px] md:text-[11px] font-medium uppercase tracking-wider">
                  Volume
                </th>
              </tr>
            </thead>
            <tbody className="bg-bg text-gray-300">
              {paginatedData.map((stock, index) => (
                <tr
                  key={index}
                  className="hover:bg-zinc-800/30 border-b border-white/10 text-[13px] text-start"
                >
                  <td
                    className="px-4 py-[25px]"
                    dangerouslySetInnerHTML={{
                      __html: getCountryFlag(stock.country_name),
                    }}
                  >
                    {/* {stock.country_name} */}
                  </td>
                  <td className="px-4 py-[25px] font-semibold">
                    {stock.symbols}
                  </td>
                  <td className="px-4 py-[25px]">{stock.name}</td>
                  <td className="px-4 py-[25px]">
                    {formatNumber(stock.current_price)}
                  </td>
                  <td className="px-4 py-[25px]">
                    {formatNumber(stock.last_price)}
                  </td>
                  <td
                    className={`px-4 py-[25px] ${getColorClass(
                      stock.chnage_1d
                    )}`}
                  >
                    {formatNumber(stock.chnage_1d)}%
                  </td>
                  <td
                    className={`px-4 py-[25px] ${getColorClass(
                      stock.change_1m
                    )}`}
                  >
                    {formatNumber(stock.change_1m)}%
                  </td>
                  <td
                    className={`px-4 py-[25px] ${getColorClass(
                      stock.change_1y
                    )}`}
                  >
                    {formatNumber(stock.change_1y)}%
                  </td>
                  <td className="px-4 py-[25px]">{stock.volume}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pagination Component */}
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={handlePageChange}
      />
    </div>
  );
};

export default UraniumTable;
