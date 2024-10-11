import React from "react";

const Data2ReactorMostRecentGridConnectionTable = ({ data }) => {
  return (
    <div className=" rounded-lg shadow-md p- px-">
      <h1 className="font-medium text-white/80 text-start text-[15px] md:text-[20px]">
        Most Recent Grid Connections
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
        <div className="w-full overflow-y-scroll bg-black1 borde  border-[#373535] p-2 rounded-md">
          {/* Table displaying Most Recent Grid Connections */}
          <table className="w-full text-[10.2px] text-left text-white/60">
            <thead className="text-start border-b border-white/5 px-4 py-2 uppercase text-[13px]">
              <tr>
                <th className="text-start border-b border-white/5 px-4 py-2 uppercase text-[13px]">
                  Reactor Name
                </th>
                <th className="text-start border-b border-white/5 px-4 py-2 uppercase text-[13px]">
                  Model
                </th>
                <th className="text-start border-b border-white/5 px-4 py-2 uppercase text-[13px]">
                  Process
                </th>
                <th className="text-start border-b border-white/5 px-4 py-2 uppercase text-[13px]">
                  Net Capacity (MWe)
                </th>
                <th className="text-start border-b border-white/5 px-4 py-2 uppercase text-[13px]">
                  Grid Connection Date
                </th>
                <th className="text-start border-b border-white/5 px-4 py-2 uppercase text-[13px]">
                  Location
                </th>
              </tr>
            </thead>
            <tbody>
              {data.Most_Recent_Grid_Connections.map((connection, index) => (
                <tr key={index} className="">
                  <td className="text-start border-b border-white/5 px-4 py-2 text-[13px] text-white/60 font-light">
                    {connection.Reactor_Name}
                  </td>
                  <td className="text-start border-b border-white/5 px-4 py-2 text-[13px] text-white/60 font-light">
                    {connection.Model}
                  </td>
                  <td className="text-start border-b border-white/5 px-4 py-2 text-[13px] text-white/60 font-light">
                    {connection.Process}
                  </td>
                  <td className="text-start border-b border-white/5 px-4 py-2 text-[13px] text-white/60 font-light">
                    {connection.Net_Capacity_MWe}
                  </td>
                  <td className="text-start border-b border-white/5 px-4 py-2 text-[13px] text-white/60 font-light">
                    {connection.Grid_Connection_Date}
                  </td>
                  <td className="text-start border-b border-white/5 px-4 py-2 text-[13px] text-white/60 font-light">
                    {connection.Location}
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

export default Data2ReactorMostRecentGridConnectionTable;
