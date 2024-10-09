import React from "react";

const Data2ReactorMostRecentGridConnectionTable = ({ data }) => {
  return (
    <div className="bg-zinc-800/4 borde border-[#373535] rounded-lg shadow-md p- px-">
      <div className="-ml-[16px] pr-2">
        {/* Scrollable container for the table */}
        <div className="w-[90%] h-[20rem] overflow-y-scroll border border-[#373535] p-2 rounded-md">
          {/* Table displaying Most Recent Grid Connections */}
          <table className="w-full text-[10.2px] text-left text-white/60">
            <thead className="text-white/90 border-b border-white/10">
              <tr>
                <th className="px-2 py-2">Reactor Name</th>
                <th className="px-2 py-2">Model</th>
                <th className="px-2 py-2">Process</th>
                <th className="px-2 py-2">Net Capacity (MWe)</th>
                <th className="px-2 py-2">Grid Connection Date</th>
                <th className="px-2 py-2">Location</th>
              </tr>
            </thead>
            <tbody>
              {data.Most_Recent_Grid_Connections.map((connection, index) => (
                <tr key={index} className="text-white/60 border-b border-white/10">
                  <td className="px-2 py-2">{connection.Reactor_Name}</td>
                  <td className="px-2 py-2">{connection.Model}</td>
                  <td className="px-2 py-2">{connection.Process}</td>
                  <td className="px-2 py-2">{connection.Net_Capacity_MWe}</td>
                  <td className="px-2 py-2">{connection.Grid_Connection_Date}</td>
                  <td className="px-2 py-2">{connection.Location}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <h1 className="font-medium text-white/80 text-start text-[14px] lg:text-[16px] mt-2 -ml-4">
        Most Recent Grid Connections
      </h1>
      <p className="mt-1 font-light text-white/70 text-sm -ml-4">
        source:{" "}
        <a
          target="_blank"
          className="text-white/50 hover:text-lime2 transition-all duration-200"
          href="https://world-nuclear.org/"
        >
          world-nuclear.org
        </a>
      </p>
    </div>
  );
};

export default Data2ReactorMostRecentGridConnectionTable;
