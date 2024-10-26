import React from "react";
import { data } from "../uranium_markets_table";

// Component showing all data
export const FullUraniumMarketsTable = () => {
  return (
    <div className=" bg-zinc-800/20 py-20 md:-mb-8">
      <div className="w-full max-w-full">
        <h1 className="font-bold text-white/95 text-start text-[16px] md:text-[25px] mt-3 py-1 w-full">
          Complete Uranium Markets Table
        </h1>
        <p className="mt-2 font-light text-white/70 text-sm">
          source:{" "}
          <a className="text-white/50 hover:text-lime2 transition-all duration-200">
            Uranium Markets LLC
          </a>
        </p>

        <div className="overflow-x-auto bg-black1 border border-[#373535] p-2 md:p-6 rounded-lg w-full mt-6">
          <div className="min-w-max">
            {data.data.map((market, index) => (
              <div key={index} className="mb-8">
                <h2 className="text-white text-sm md:text-lg font-semibold mb-4">
                  {market.type}
                </h2>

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

// Component showing only first 5 rows of U3O8
export const LimitedU3O8Table = () => {
  // Find U3O8 data and limit to first 5 entries
  const u3o8Data = data.data.find((market) => market.type === "U3O8");
  const limitedEntries = u3o8Data ? u3o8Data.entries.slice(0, 5) : [];

  return (
    <div className=" bg-zinc-800/2">
      <div className="w-full max-w-full">
        <div className="overflow-x-auto bg-black1 border border-[#373535] p-2 md:p-6 -mt-2 rounded-lg w-full ">
          <div className="min-w-max">
            <div className="mb-8">
              <h2 className="text-white text-sm md:text-lg font-semibold mb-4">
                U3O8
              </h2>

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
                  {limitedEntries.map((entry, idx) => (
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
              <p className="mt-4 font-light text-white/70 text-sm -mb-7">
                source:{" "}
                <a className="text-white/50 hover:text-lime2 transition-all duration-200">
                  Uranium Markets LLC
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// --------------------------------------
// For the full data page:
// import { FullUraniumMarketsTable } from './path/to/components';

// For the limited U3O8 data page:
// import { LimitedU3O8Table } from './path/to/components';
