import React from "react";
import { data } from "../nuclear";

const Data2ReactorTopLifetimeGeneration = () => {
  return (
    <div className="rounded-lg p- bg-green/0 borde border-date/20">
      <h1 className="font-medium text-black1/90 text-start text-[15px] md:text-[20px]">
        Top Lifetime Generation (Up To 2023)
      </h1>
      <p className="mt-1 font-medium text-date text-sm">
        source:{" "}
        <a
          target="_blank"
          className="text-date hover:text-green transition-all duration-200"
          href="https://world-nuclear.org/"
        >
          world-nuclear.org
        </a>
      </p>
      <div className="mt-4">
        {/* Scrollable container for the table */}
        <div className="w-full overflow-y-scroll bg-green/10 border border-date/10 p-2 rounded-md">
          {/* Table displaying Most Recent Grid Connections */}
          <table className="w-full text-[10.2px] text-left text-lightgray">
            <thead className="border-b border-date/10 uppercase text-[13px]">
              <tr>
                <th className="px-4 py-2">Reactor Name</th>
                <th className="px-4 py-2">Model</th>
                <th className="px-4 py-2">Process</th>
                <th className="px-4 py-2">Net Capacity (MWe)</th>
                <th className="px-4 py-2">
                  Total Generation (to end 2023) (TWh)
                </th>
                <th className="px-4 py-2">Location</th>
              </tr>
            </thead>
            <tbody>
              {data.top_lifetime_generation.map((connection, index) => (
                <tr key={index} className="border-b border-date/10">
                  <td className="px-4 py-2 text-[13px] text-date font-normal">
                    {connection.name}
                  </td>
                  <td className="px-4 py-2 text-[13px] text-date font-normal">
                    {connection.model}
                  </td>
                  <td className="px-4 py-2 text-[13px] text-date font-normal">
                    {connection.type}
                  </td>
                  <td className="px-4 py-2 text-[13px] text-date font-normal">
                    {connection.capacity} MWe
                  </td>
                  <td className="px-4 py-2 text-[13px] text-date font-normal">
                    {connection.lifetime_generation}
                  </td>
                  <td className="px-4 py-2 text-[13px] text-date font-normal">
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

export default Data2ReactorTopLifetimeGeneration;
