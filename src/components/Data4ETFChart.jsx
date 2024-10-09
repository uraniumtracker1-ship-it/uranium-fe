import React from "react";

const Data4ETFChart = ({ data }) => {
  if (!data || !Array.isArray(data) || data.length === 0) {
    return <div className="text-white">Loading data...</div>;
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8 py-16 md:py-24">
      {data.slice(1, 5).map((etfData, index) => {
        const {
          headers = {},
          top_10_holdings: topHoldings = [],
          sector_weightings: sectorWeightings = [],
          portfolio_composition: portfolioComposition = {},
          equity_holdings: equityHoldings = {},
          description = {},
          overview = {},
        } = etfData || {};

        return (
          <div key={index} className="bg- y-6 rounded-lg bg-black1 p-6 px-8">
            {/* ETF Overview */}
            <h2 className="flex items-center text-[1rem] md:text-[1.6rem] ml-[-7px] frank mb-6 lg:mb-6 font-semibold text-lime1 capitalize">
              <i className="ri-color-filter-fill text-lime1 mr-2 ml-2"></i>
              {headers["ETF Name"] || "ETF Name Not Available"}
            </h2>
            <p className="text-md text-white font-semibold mb-1">
              Price:{" "}
              <strong className="text-white/80 font-semibold">
                ${headers.Price || "N/A"}
              </strong>{" "}
              {headers["Price Change"] || ""}{" "}
              {headers["Price Change Percent"] || ""}
            </p>
            <p className="text-sm mb-3 text-white/35 text-[10px]">
              {headers["Market Time"] || "Market Time Not Available"}
            </p>

            <p className="text-md font-semibold mb-3">
              {headers["Exchange Info"] || "Exchange Info Not Available"}
            </p>
            <h2 className=" font-semibold mb-1">ETF Summary</h2>
            <p className=" text-white/40 text-[15px] md:text-[14px] leading-6 mt-1 font-light mb-4 md:mb-6">
              {description["ETF Summary"] || "ETF Summary Not Available"}
            </p>

            <div className="mt-3">
              {/* Top 10 Holdings Table */}
              <div className="overflow-x-auto bg-zinc-800/2 p-6 rounded-md border border-[#373535]">
                <h2 className="text-md font-semibold mb-4">Top 10 Holdings</h2>
                {topHoldings.length > 0 ? (
                  <table className="w-full border-collapse text-start border-b border-white/5 mt-2">
                    <thead>
                      <tr>
                        <th className="text-start border-b border-white/5 px-4 py-2 uppercase text-[13px]">
                          Symbol
                        </th>
                        <th className="text-start border-b border-white/5 px-4 py-2 uppercase text-[13px]">
                          Company
                        </th>
                        <th className="text-start border-b border-white/5 px-4 py-2 uppercase text-[13px]">
                          % Assets
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {topHoldings.map((holding, index) => (
                        <tr
                          key={index}
                          className="text-start border-b border-white/5"
                        >
                          <td className="px-4 py-2 text-[13px] text-white/40 font-light">
                            {holding.Symbol || "N/A"}
                          </td>
                          <td className="px-4 py-2 text-[13px] text-white/40 font-light">
                            {holding.Company || "N/A"}
                          </td>
                          <td className="px-4 py-2 text-[13px] text-white/40 font-light">
                            {holding["% Assets"] || "N/A"}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                ) : (
                  <p className="text-white/50">
                    No Top 10 Holdings Data Available
                  </p>
                )}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default Data4ETFChart;
