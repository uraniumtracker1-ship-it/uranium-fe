import React from "react";
import { citiBase } from "../citibase"; // Assuming this is the correct path to import the data

const CitiBaseTable = ({
  showFullTable = false, // Control whether to show the full table
  visibleRows = 5, // Number of rows to display if not showing full table
  visibleColumns = 3, // Number of columns to display if not showing full table
}) => {
  const { Year, ...data } = citiBase.data;

  // List of rows to be highlighted
  const highlightedRows = [
    "Total Production",
    "Total Demand",
    "Total Supply from Existing Mines",
  ];

  // Determine which rows to display
  const categories = Object.keys(data);
  const rowsToDisplay = showFullTable
    ? categories
    : categories.slice(0, visibleRows);

  // Determine which columns to display
  const columnsToDisplay = showFullTable ? Year : Year.slice(0, visibleColumns);

  return (
    <div className="rounded-lg group">
      <div className="">
        <div className="w-full overflow-x-auto bg-green/10 group-hover:bg-green/20 border-date/20 p-2 rounded-md">
          <table className="w-full text-[10.2px] text-left text-lightgray">
            <thead className="border-b border-date/10 uppercase text-[13px]">
              <tr>
                <th className="px-4 py-2">Category</th>
                {columnsToDisplay.map((year, index) => (
                  <th key={index} className="px-4 py-2">
                    {year}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rowsToDisplay.map((category, rowIndex) => {
                const isTotalSupply =
                  category === "Total Supply from Existing Mines";
                const isTotalProductionOrDemand =
                  highlightedRows.includes(category);

                return (
                  <tr
                    key={rowIndex}
                    className={`
                     
                      ${isTotalSupply ? "bg-green/50" : ""}
                       ${
                         isTotalProductionOrDemand
                           ? "text-lightgray font-bold bg-green/50"
                           : "text-date"
                       }                     `}
                  >
                    <td className="px-4 py-2 text-[13px] text-date font-normal">
                      {category}
                    </td>
                    {columnsToDisplay.map((year, colIndex) => {
                      const yearIndex = Year.indexOf(year);
                      return (
                        <td
                          key={colIndex}
                          className="px-4 py-2 text-[13px] text-date font-normal"
                        >
                          {data[category][yearIndex]}
                        </td>
                      );
                    })}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
      <div className="mt-4">
        <h1 className="font-medium group-hover:underline text-black1/90 text-start text-[15px] md:text-[20px]">
          Uranium Supply/Demand Model by Citibank
        </h1>
        <p className="mt-1 font-medium text-date text-sm">
          Source:{" "}
          <a
            target="_blank"
            className="text-date hover:text-green transition-all duration-200"
            href="#"
          >
            Citi Research
          </a>
        </p>
        <p className="mt-1.5 text-black1/70 text-sm">
          This chart presents Citibank's Uranium Supply/Demand Model, providing
          insights into the balance...
        </p>
      </div>
    </div>
  );
};

export default CitiBaseTable;
