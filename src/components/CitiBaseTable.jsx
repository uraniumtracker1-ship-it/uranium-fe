import React from "react";
import { citiBase } from "../citibase"; // Assuming this is the correct path to import the data

const CitiBaseTable = () => {
  const { Year, ...data } = citiBase.data;

  // List of rows to be highlighted
  const highlightedRows = [
    "Total Production",
    "Total Demand",
    "Total Supply from Existing Mines",
  ];

  return (
    <div className="w-full max-w-full">
      {/* Heading */}
      <h1 className="font-bold frank text-white/95 text-start text-[16px] md:text-[25px] mt-3 py-1 w-full">
        Citi Base Case Uranium Supply/Demand Model
      </h1>
      <p className="mt-2 font-light text-white/70 text-sm">
          source:{" "}
          <a
            target="_blank"
            className="text-white/50 hover:text-lime2 transition-all duration-200"
            // href="#"
          >
            Citi Research
          </a>
        </p>

      {/* Table Container */}
      <div className="overflow-x-auto bg-black1 border border-[#373535] p-2 md:p-6 rounded-lg w-full mt-6">
        <div className="min-w-max">
          <table className="w-full border-collapse text-start border-b border-white/5">
            <thead>
              <tr>
                <th className="text-start border-b border-white/5 px-2 md:px-4 py-3 uppercase text-[11px] md:text-[13px] whitespace-nowrap">
                  Category
                </th>
                {Year.map((year, index) => (
                  <th
                    key={index}
                    className="text-start border-b border-white/5 px-2 md:px-4 py-3 uppercase text-[11px] md:text-[13px] whitespace-nowrap"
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
                  highlightedRows.includes(category);

                return (
                  <tr
                    key={rowIndex}
                    className={`
                      ${isTotalSupply ? "bg-zinc-800/60" : ""}
                      ${
                        isTotalProductionOrDemand
                          ? "text-lime2 font-bold bg-zinc-800/40"
                          : "text-white/60"
                      }
                    `}
                  >
                    <td className="text-start border-b border-white/5 px-2 md:px-4 py-3 text-[11px] md:text-[13px] font-light whitespace-nowrap">
                      {category}
                    </td>
                    {data[category].map((value, colIndex) => (
                      <td
                        key={colIndex}
                        className="text-start border-b border-white/5 px-2 md:px-4 py-3 text-[11px] md:text-[13px] whitespace-nowrap"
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
