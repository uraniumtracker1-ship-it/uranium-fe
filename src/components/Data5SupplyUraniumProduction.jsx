import React from "react";
import uraniumProduction from "../uranium_production";

const Data5SupplyUraniumProduction = () => {
  // Extract the years to use as table headers dynamically
  const years = Object.keys(uraniumProduction["Kazakhstan"]); // Assuming all countries have data for the same years
  
  return (
    <div>
      {/* Heading */}
      <h1 className="font-bold text-black1 text-start text-xl bg-gradient-to-r from-lime2 via-lime2/80 to-transparent py-1 pl-4 pr-14 w-fit mb-4 mt-20">
        Uranium Production
      </h1>

      {/* Table */}
      <div className="overflow-x-auto bg-zinc-800/2 border border-[#373535] p-6 rounded-lg w-full mt-7">
        <table className="min-w-full border-collapse text-start border-b border-white/5">
          <thead>
            <tr>
              <th className="text-start border-b border-white/5 px-4 py-2 uppercase text-[13px]">Country</th>
              {years.map((year) => (
                <th key={year} className="text-start border-b border-white/5 px-4 py-2 uppercase text-[13px]">{year}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {Object.entries(uraniumProduction).map(([country, data]) => (
              <tr key={country}>
                <td className="text-start border-b border-white/5 px-4 py-2 text-[13px] text-white/40 font-light">{country}</td>
                {years.map((year) => (
                  <td key={year} className="text-start border-b border-white/5 px-4 py-2 text-[13px] text-white/40 font-light">
                    {country === "% of world demand" ? `${data[year] || "0"}%` : data[year] || "0"}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Data5SupplyUraniumProduction;
