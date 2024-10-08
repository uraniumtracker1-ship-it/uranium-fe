import React from "react";

const Data4ETFChart = ({ data }) => {
  if (!data || !Array.isArray(data) || data.length === 0) {
    return <div className="text-white">Loading data...</div>;
  }

  return (
    <div className="overflow-x-auto">
      {data.slice(1, 5).map((etfData, index) => {
        const {
          headers,
          top_10_holdings: topHoldings,
          sector_weightings: sectorWeightings,
          portfolio_composition: portfolioComposition,
          equity_holdings: equityHoldings,
          description,
          overview,
        } = etfData;

        return (
          <div key={index} className="bg- y-6 my-28 rounded-md ">
            {/* ETF Overview */}
            <h2 className="flex items-center text-[1rem] md:text-[1.6rem] ml-[-7px] frank mb-6 lg:mb-12 font-semibold text-lime1 capitalize">
              <i className="ri-color-filter-fill text-lime1 mr-2 ml-2"></i>
              {headers["ETF Name"]}
            </h2>
            <div className="flex flex-col md:flex-row md:justify-between mb-2 -mt-6">
              <p className="text-md text-white font-semibold">
                Price:{" "}
                <strong className="text-white/80 font-semibold">
                  ${headers.Price}
                </strong>{" "}
                {headers["Price Change"]} {headers["Price Change Percent"]}
              </p>
              <p className="text-sm mb-3 text-white/35">
                {headers["Market Time"]}
              </p>
            </div>
            <p className="text-md font-semibold mb-3">
              {headers["Exchange Info"]}
            </p>
            <h2 className=" font-semibold mb-1">ETF Summary</h2>
            <p className=" text-white/90 text-[15px] md:text-[16.5px] leading-7 mt-4 font-light mb-4 md:mb-6">{description["ETF Summary"]}</p>

            <div className="mt-3 grid grid-cols-1 md:grid-cols-3 gap-7">
              {/* Top 10 Holdings Table */}
              <div className="overflow-x-auto bg-zinc-800/2 p-6 rounded-md border border-[#373535]">
                <h2 className="text-md font-semibold mb-4">Top 10 Holdings</h2>
                <table className="min-w-full border-collapse text-start border-b border-white/5 mt-2">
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
                        <td className="text-start border-b border-white/5 px-4 py-2 text-[13px] text-white/40 font-light">
                          {holding.Symbol}
                        </td>
                        <td className="text-start border-b border-white/5 px-4 py-2 text-[13px] text-white/40 font-light">
                          {holding.Company}
                        </td>
                        <td className="text-start border-b border-white/5 px-4 py-2 text-[13px] text-white/40 font-light">
                          {holding["% Assets"]}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Equity Holdings Table */}
              <div className="overflow-x-auto bg-zinc-800/2 p-6 rounded-md border border-[#373535]">
                <h2 className="text-md font-semibold mb-4">Equity Holdings</h2>
                <table className="min-w-full border-collapse text-start border-b border-white/5 mt-2">
                  <thead>
                    <tr>
                      <th className="text-start border-b border-white/5 px-4 py-2 uppercase text-[13px]">
                        Metric
                      </th>
                      <th className="text-start border-b border-white/5 px-4 py-2 uppercase text-[13px]">
                        Value
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {Object.entries(equityHoldings).map(
                      ([key, value], index) => (
                        <tr
                          key={index}
                          className="text-start border-b border-white/5"
                        >
                          <td className="text-start border-b border-white/5 px-4 py-2 text-[13px] text-white/40 font-light">
                            {key}
                          </td>
                          <td className="text-start border-b border-white/5 px-4 py-2 text-[13px] text-white/40 font-light">
                            {value}
                          </td>
                        </tr>
                      )
                    )}
                  </tbody>
                </table>
              </div>

              {/* Sector Weightings Table */}
              <div className="overflow-x-auto bg-zinc-800/2 p-6 rounded-md border border-[#373535]">
                <h2 className="text-md font-semibold mb-4">
                  Sector Weightings
                </h2>
                <table className="min-w-full border-collapse text-start border-b border-white/5 mt-2">
                  <thead>
                    <tr>
                      <th className="text-start border-b border-white/5 px-4 py-2 uppercase text-[13px]">
                        Sector
                      </th>
                      <th className="text-start border-b border-white/5 px-4 py-2 uppercase text-[13px]">
                        Weight
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {sectorWeightings.map((sector, index) => (
                      <tr
                        key={index}
                        className="text-start border-b border-white/5"
                      >
                        <td className="text-start border-b border-white/5 px-4 py-2 text-[13px] text-white/40 font-light">
                          {sector.Sector}
                        </td>
                        <td className="text-start border-b border-white/5 px-4 py-2 text-[13px] text-white/40 font-light">
                          {sector.Weight}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Portfolio Composition */}
              <div className="p-6 rounded-md border border-[#373535]">
                <h2 className="text-md font-semibold mb-4 flex items-center ">
                  <i className="ri-triangle-fill mr-[6px]"></i>
                  Portfolio Composition
                </h2>
                <p className="text-sm mb-[2px] pl-[4%]">
                  <strong className="text-white/80 font-semibold">
                    Bonds:
                  </strong>{" "}
                  <span className="text-white/50">
                    {portfolioComposition.Bonds}
                  </span>
                </p>
                <p className="text-sm mb-[2px] pl-[4%]">
                  <strong className="text-white/80 font-semibold">
                    Stocks:
                  </strong>{" "}
                  <span className="text-white/50">
                    {portfolioComposition.Stocks}
                  </span>
                </p>
              </div>

              {/* ETF Overview Details */}
              <div className="p-6 rounded-md border border-[#373535]">
                <h2 className="text-md font-semibold mb-4 flex items-center ">
                  <i className="ri-triangle-fill mr-[6px]"></i>
                  ETF Overview
                </h2>
                <p className="font-semibold mb-1 pl-[4%]">
                  Category {overview.Category}
                </p>
                <p className="text-sm mb-[2px] pl-[4%]">
                  <strong className="text-white/80 font-semibold">
                    Net Assets:
                  </strong>{" "}
                  <span className="text-white/50">
                    {overview["Net Assets"]}
                  </span>
                </p>
                <p className="text-sm mb-[2px] pl-[4%]">
                  <strong className="text-white/80 font-semibold">
                    YTD Daily Total Return:
                  </strong>{" "}
                  <span className="text-white/50">
                    {overview["YTD Daily Total Return"]}
                  </span>
                </p>
                <p className="text-sm mb-[2px] pl-[4%]">
                  <strong className="text-white/80 font-semibold">
                    Yield:
                  </strong>{" "}
                  <span className="text-white/50">{overview.Yield}</span>
                </p>
                <p className="text-sm mb-[2px] pl-[4%]">
                  <strong className="text-white/80 font-semibold">
                    Fund Family:
                  </strong>{" "}
                  <span className="text-white/50">
                    {overview["Fund Family"]}
                  </span>
                </p>
                <p className="text-sm mb-[2px] pl-[4%]">
                  <strong className="text-white/80 font-semibold">
                    Legal Type:
                  </strong>{" "}
                  <span className="text-white/50">
                    {overview["Legal Type"]}
                  </span>
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default Data4ETFChart;
