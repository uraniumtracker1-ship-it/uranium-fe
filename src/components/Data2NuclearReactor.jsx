import React from "react";
import map from "../assets/DataPage_Img/Nuclear-reactor-transparent.png";

const Data2NuclearReactorTable = ({ data }) => {
  const regions = Object.keys(data.regional_breakdown);

  return (
    <div className="bg-zinc-800/2  border-date/20 rounded-lg">
      <div>
        <h1 className="font-semibold text-black1/90 text-lg lg:text-xl mt-2">
          Nuclear Reactor by Region
        </h1>
        <p className="text-lightgray text-sm lg:text-[15px] mt-2 font-normal">
          {data.title}. <br /> The table below shows the number of operational,
          under-construction, and planned nuclear reactors across various
          regions.
        </p>

        <p className="mt-2 font-medium text-date text-xs lg:text-sm">
          source:{" "}
          <a
            target="_blank"
            className="text-date hover:text-green transition-all duration-200"
            href="https://world-nuclear.org/"
          >
            world-nuclear.org
          </a>
        </p>
      </div>

      {/* Table scrollable on small screens */}
      {/* <div className="mt-4 overflow-x-auto">
        <table className="w-full text-white/60 text-xs lg:text-sm min-w-[600px]">
          <thead>
            <tr className="border-b border-white/30">
              <th className="text-start border-b border-white/5 px-2 lg:px-4 py-3 uppercase text-[11px] lg:text-[13px]">
                Region
              </th>
              <th className="text-start border-b border-white/5 px-2 lg:px-4 py-3 uppercase text-[11px] lg:text-[13px]">
                Operational
              </th>
              <th className="text-start border-b border-white/5 px-2 lg:px-4 py-3 uppercase text-[11px] lg:text-[13px]">
                Under Construction
              </th>
              <th className="text-start border-b border-white/5 px-2 lg:px-4 py-3 uppercase text-[11px] lg:text-[13px]">
                Planned
              </th>
            </tr>
          </thead>
          <tbody>
            {regions.map((region) => (
              <tr key={region} className="border-b border-white/10">
                <td className="text-start px-2 lg:px-4 py-3 text-[11px] lg:text-[14px] text-white/60 font-light">
                  {region.replace(/_/g, " ")}
                </td>
                <td className="text-start px-2 lg:px-4 py-3 text-[11px] lg:text-[14px] text-white/60 font-light">
                  {data.regional_breakdown[region].operational}
                </td>
                <td className="text-start px-2 lg:px-4 py-3 text-[11px] lg:text-[14px] text-white/60 font-light">
                  {data.regional_breakdown[region].under_construction}
                </td>
                <td className="text-start px-2 lg:px-4 py-3 text-[11px] lg:text-[14px] text-white/60 font-light">
                  {data.regional_breakdown[region].planned}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div> */}

      {/* Responsive image */}
      <div className="mt- h-[300px]  md:h-[470px] w-full">
        <img
          className="w-full h-full object-contain"
          src={map}
          alt="Nuclear Reactor Map"
        />
      </div>
    </div>
  );
};

export default Data2NuclearReactorTable;
