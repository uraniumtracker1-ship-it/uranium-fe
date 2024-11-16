import React from "react";
import uraniumProduction from "../uranium_production";

const Data5SupplyUraniumProduction = () => {
  // Extract the years to use as table headers dynamically
  const years = Object.keys(uraniumProduction["Kazakhstan"]); // Assuming all countries have data for the same years

  return (
    <div className="bg-green/10 py-16 md:py-22 md:pb-24 px-6 md:px-20">
      {/* Heading */}

      <h2 className="flex frank items-center text-[1rem] md:text-[1.3rem] font-bold text-black1/80 capitalize  mb- ">
        Uranium Production
      </h2>
      <p className="mt-1 font-normal text-date text-sm">
        source:{" "}
        <a
          target="_blank"
          className="text-date hover:text-green transition-all duration-200"
          href="https://world-nuclear.org/"
        >
          world-nuclear.org
        </a>
      </p>

      {/* Table */}
      <div className="overflow-x-auto bg-zinc-800/2 border border-date/20 p-6 rounded-lg w-full mt-7">
        {/* <table className="min-w-full border-collapse text-start border-b border-date/10">
          <thead>
            <tr>
              <th className="text-start border-b border-date/10 px-4 py-2 uppercase text-[13px]">
                Country
              </th>
              {years.map((year) => (
                <th
                  key={year}
                  className="text-start border-b border-date/10 px-4 py-2 uppercase text-[13px]"
                >
                  {year}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className=" text-white/60 font-light">
            {Object.entries(uraniumProduction).map(([country, data]) => (
              <tr key={country}>
                <td className="text-start border-b border-date/10 px-4 py-2 text-[13px] text-date font-normal">
                  {country}
                </td>
                {years.map((year) => (
                  <td
                    key={year}
                    className="text-start border-b border-date/10 px-4 py-2 text-[13px] text-date font-normal"
                  >
                    {country === "% of world demand"
                      ? `${data[year] || "0"}%`
                      : data[year] || "0"}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table> */}
        <table className="min-w-full border-collapse text-start border-b border-date/10">
          <thead>
            <tr>
              <th className="text-start border-b border-date/10 px-4 py-2 uppercase text-[13px]">
                Country
              </th>
              {years.map((year) => (
                <th
                  key={year}
                  className="text-start border-b border-date/10 px-4 py-2 uppercase text-[13px]"
                >
                  {year}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className=" text-lightgray font-light">
            {Object.entries(uraniumProduction).map(([country, data]) => (
              <tr key={country}>
                <td className="text-start border-b border-date/10 px-4 py-2 text-[13px] text-date font-normal">
                  {country}
                </td>
                {years.map((year) => (
                  <td
                    key={year}
                    className="text-start border-b border-date/10 px-4 py-2 text-[13px] text-date font-normal"
                  >
                    {country === "% of world demand"
                      ? `${data[year] || "0"}%`
                      : data[year]
                      ? Number(data[year]).toLocaleString() // Apply commas if it's a number
                      : "0"}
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
