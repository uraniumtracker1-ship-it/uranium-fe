import React from "react";
import { citiBase } from "../citibase"; // Assuming this is the correct path to import the data

const CitiBaseTable = () => {
  const { Year, ...data } = citiBase.data;

  // List of rows to be highlighted
  const highlightedRows = [
    "Total Production",
    "Total Demand",
    "Total Supply from Existing Mines", // Include this row for special styling
  ];

  return (
    <div className="">
      {/* Heading */}
      <h1 className="font-bold frank text-white/95 text-start text-[16px] md:text-[25px] mt-3 py-1 w-fit">
        Citi Base Case Uranium Supply/Demand Model
      </h1>

      {/* Table */}
      <div className="overflow-x-auto bg-black1 borde border-[#373535] p-6 pb-10 rounded-lg w-full mt-6">
        <table className="min-w-full border-collapse text-start border-b border-white/5">
          <thead>
            <tr>
              <th className="text-start border-b border-white/5 px-4 py-3 uppercase text-[13px]">
                Category
              </th>
              {Year.map((year, index) => (
                <th
                  key={index}
                  className="text-start border-b border-white/5 px-4 py-3 uppercase text-[13px]"
                >
                  {year}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {Object.keys(data).map((category, rowIndex) => {
              // Check if the current category is "Total Supply from Existing Mines"
              const isTotalSupply =
                category === "Total Supply from Existing Mines";
              const isTotalProductionOrDemand =
                category === "Total Production" || category === "Total Demand";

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
                  <td className="text-start border-b border-white/5 px-4 py-3 text-[13px] font-light">
                    {category}
                  </td>
                  {data[category].map((value, colIndex) => (
                    <td
                      key={colIndex}
                      className="text-start border-b border-white/5 px-4 py-3 text-[13px]"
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
  );
};

export default CitiBaseTable;
