import React from "react";
import { data } from "../nuclear";

const Data2ReactorMostRecentConstructionStarts = () => {
  return (
    <div className="rounded-lg shadow-md p-4 bg-zinc-800/4">
      <h1 className="font-medium text-white/80 text-start text-[15px] md:text-[20px]">
        Most Recent Construction Starts
      </h1>
      <p className="mt-1 font-light text-white/70 text-sm">
        source:{" "}
        <a
          target="_blank"
          className="text-white/50 hover:text-lime2 transition-all duration-200"
          href="https://world-nuclear.org/"
        >
          world-nuclear.org
        </a>
      </p>
      <div className="mt-4">
        {/* Scrollable container for the table */}
        <div className="w-full overflow-y-scroll bg-black1 border border-[#373535] p-2 rounded-md">
          {/* Table displaying Most Recent Grid Connections */}
          <table className="w-full text-[10.2px] text-left text-white/60">
            <thead className="border-b border-white/5 uppercase text-[13px]">
              <tr>
                <th className="px-4 py-2">Reactor Name</th>
                <th className="px-4 py-2">Model</th>
                <th className="px-4 py-2">Process</th>
                <th className="px-4 py-2">Net Capacity (MWe)</th>
                <th className="px-4 py-2">Construction Start</th>
                <th className="px-4 py-2">Location</th>
              </tr>
            </thead>
            <tbody>
              {data.most_recent_construction_starts.map((connection, index) => (
                <tr key={index} className="border-b border-white/5">
                  <td className="px-4 py-2 text-[13px] text-white/60 font-light">
                    {connection.name}
                  </td>
                  <td className="px-4 py-2 text-[13px] text-white/60 font-light">
                    {connection.model}
                  </td>
                  <td className="px-4 py-2 text-[13px] text-white/60 font-light">
                    {connection.type}
                  </td>
                  <td className="px-4 py-2 text-[13px] text-white/60 font-light">
                    {connection.capacity} MWe
                  </td>
                  <td className="px-4 py-2 text-[13px] text-white/60 font-light">
                    {connection.date}
                  </td>
                  <td className="px-4 py-2 text-[13px] text-white/60 font-light">
                    {connection.country}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Data2ReactorMostRecentConstructionStarts;
