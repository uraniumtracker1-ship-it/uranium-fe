import React from "react";
import { citiBase } from "../citibase"; // Assuming this is the correct path to import the data

const CitiBaseTable = () => {
  const { Year, ...data } = citiBase.data;

  // List of rows to be highnormaled
  const highnormaledRows = [
    "Total Production",
    "Total Demand",
    "Total Supply from Existing Mines",
  ];

  return (
    <div className="w-full max-w-full">
      {/* Heading */}
      <h1 className="flex frank items-center text-[1rem] md:text-[1.3rem] font-bold text-black1/80 capitalize">
        Citi Base Case Uranium Supply/Demand Model
      </h1>
      <p className="mt-2 font-normal text-date text-sm">
          source:{" "}
          <a
            target="_blank"
            className="text-date hover:text-lime2 transition-all duration-200"
            // href="#"
          >
            Citi Research
          </a>
        </p>

      {/* Table Container */}
      <div className="overflow-x-auto bg-white border border-date/20 p-2 md:p-6 rounded-lg w-full mt-6">
        <div className="min-w-max">
          <table className="w-full border-collapse text-start border-b border-date/10">
            <thead>
              <tr>
                <th className="text-start border-b border-date/10 px-2 md:px-4 py-3 uppercase text-[11px] md:text-[13px] whitespace-nowrap">
                  Category
                </th>
                {Year.map((year, index) => (
                  <th
                    key={index}
                    className="text-start border-b border-date/10 px-2 md:px-4 py-3 uppercase text-[11px] md:text-[13px] whitespace-nowrap"
                  >
                    {year}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {Object.keys(data).map((category, rowIndex) => {
                const isTotalSupply =
                  category === "Total Supply from Existing Mines";
                const isTotalProductionOrDemand =
                  highnormaledRows.includes(category);

                return (
                  <tr
                    key={rowIndex}
                    className={`
                      ${isTotalSupply ? "bg-zinc-800/60" : ""}
                      ${
                        isTotalProductionOrDemand
                          ? "text-lightgray font-bold bg-green/50"
                          : "text-date"
                      }
                    `}
                  >
                    <td className="text-start border-b border-date/10 px-2 md:px-4 py-3 text-[11px] md:text-[13px] font-normal whitespace-nowrap">
                      {category}
                    </td>
                    {data[category].map((value, colIndex) => (
                      <td
                        key={colIndex}
                        className="text-start border-b border-date/10 px-2 md:px-4 py-3 text-[11px] md:text-[13px] whitespace-nowrap"
                      >
                        {value}
                      </td>
                    ))}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default CitiBaseTable;
