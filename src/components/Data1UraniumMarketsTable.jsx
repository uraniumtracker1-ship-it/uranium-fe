import React from "react";
import { data } from "../uranium_markets_table";

const Data1UraniumMarketsTable = () => {
  return (
    <div className="px-2 md:px-20 bg-zinc-800/20 py-20 md:-mb-8">
      <div className="w-full max-w-full">
        {/* Heading */}
        <h1 className="font-bold frank text-white/95 text-start text-[16px] md:text-[25px] mt-3 py-1 w-full">
          Uranium Markets Table
        </h1>
        <p className="mt-2 font-light text-white/70 text-sm">
          source:{" "}
          <a
            target="_blank"
            className="text-white/50 hover:text-lime2 transition-all duration-200"
            // href="#"
          >
            Uranium Markets LLC
          </a>
        </p>

        {/* Table Container */}
        <div className="overflow-x-auto bg-black1 border border-[#373535] p-2 md:p-6 rounded-lg w-full mt-6">
          <div className="min-w-max">
            {data.data.map((market, index) => (
              <div key={index} className="mb-8">
                {/* Type Heading */}
                <h2 className="text-white text-sm md:text-lg font-semibold mb-4">
                  {market.type}
                </h2>

                {/* Table */}
                <table className="w-full border-collapse text-start border-b border-white/5">
                  <thead>
                    <tr className="text-white/80 text-sm">
                      <th className="text-start border-b border-white/5 px-2 md:px-4 py-3 uppercase text-[11px] md:text-[13px] whitespace-nowrap w-[150px]">
                        Bid
                      </th>
                      <th className="text-start border-b border-white/5 px-2 md:px-4 py-3 uppercase text-[11px] md:text-[13px] whitespace-nowrap w-[150px]">
                        Ask
                      </th>
                      <th className="text-start border-b border-white/5 px-2 md:px-4 py-3 uppercase text-[11px] md:text-[13px] whitespace-nowrap w-[150px]">
                        Delivery
                      </th>
                      <th className="text-start border-b border-white/5 px-2 md:px-4 py-3 uppercase text-[11px] md:text-[13px] whitespace-nowrap w-[150px]">
                        Quantity
                      </th>
                      <th className="text-start border-b border-white/5 px-2 md:px-4 py-3 uppercase text-[11px] md:text-[13px] whitespace-nowrap w-[150px]">
                        Unit
                      </th>
                      <th className="text-start border-b border-white/5 px-2 md:px-4 py-3 uppercase text-[11px] md:text-[13px] whitespace-nowrap w-[150px]">
                        Conditions
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {market.entries.map((entry, idx) => (
                      <tr key={idx} className="text-white/70 text-sm">
                        <td className="text-start border-b border-white/5 px-2 md:px-4 py-3 text-[11px] md:text-[13px] font-light whitespace-nowrap w-[150px]">
                          {entry.bid}
                        </td>
                        <td className="text-start border-b border-white/5 px-2 md:px-4 py-3 text-[11px] md:text-[13px] font-light whitespace-nowrap w-[150px]">
                          {entry.ask}
                        </td>
                        <td className="text-start border-b border-white/5 px-2 md:px-4 py-3 text-[11px] md:text-[13px] font-light whitespace-nowrap w-[150px]">
                          {entry.delivery}
                        </td>
                        <td className="text-start border-b border-white/5 px-2 md:px-4 py-3 text-[11px] md:text-[13px] font-light whitespace-nowrap w-[150px]">
                          {entry.quantity}
                        </td>
                        <td className="text-start border-b border-white/5 px-2 md:px-4 py-3 text-[11px] md:text-[13px] font-light whitespace-nowrap w-[150px]">
                          {entry.unit}
                        </td>
                        <td className="text-start border-b border-white/5 px-2 md:px-4 py-3 text-[11px] md:text-[13px] font-light whitespace-nowrap w-[150px]">
                          {entry.conditions}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Data1UraniumMarketsTable;
