import React from "react";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  BarElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
} from "chart.js";

ChartJS.register(BarElement, Tooltip, Legend, CategoryScale, LinearScale);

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

        const chartData = {
          labels: sectorWeightings.map((sector) => sector.Sector),
          datasets: [
            {
              label: "Sector Weightings",
              data: sectorWeightings.map((sector) => parseFloat(sector.Weight)),
              backgroundColor: [
                "#FF6384",
                "#36A2EB",
                "#FFCE56",
                "#4BC0C0",
                "#9966FF",
              ],
              borderColor: "#ffffff",
              borderWidth: 1,
            },
          ],
        };

        return (
          <div key={index} className="bg-black1 y-6 my-20 rounded-md">
            {/* ETF Overview */}
            <h2 className="flex items-center text-[1rem] md:text-[1.3rem] ml-[-7px] frank mb-6 lg:mb-12 font-medium text-lime1 capitalize">
              <i className="ri-color-filter-fill text-lime1 text-bold text-[22px] mr-2 ml-2"></i>
              {headers["ETF Name"]}
            </h2>
            <div className="flex flex-col md:flex-row md:justify-between mb-2 -mt-4">
              <p className="text-md text-white font-semibold">
                Price: <strong>${headers.Price}</strong>{" "}
                {headers["Price Change"]} {headers["Price Change Percent"]}
              </p>
              <p className="text-sm mb-4 text-white/35">
                {headers["Market Time"]}
              </p>
            </div>
            <p className="text-md font-semibold mb-4">
              {headers["Exchange Info"]}
            </p>
            <h2 className=" font-semibold mb-2">ETF Summary</h2>
            <p className="mb-6 text-white/35">{description["ETF Summary"]}</p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
              {/* Top 10 Holdings Table */}
              <div className="overflow-x-auto bg-zinc-800/20 p-6 rounded-sm">
                <h2 className="text-md font-semibold mb-4">Top 10 Holdings</h2>
                <table className="min-w-full border-collapse text-start border-b border-white/5">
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
              <div className="overflow-x-auto bg-zinc-800/20 p-6 rounded-sm">
                <h2 className="text-md font-semibold mb-4">Equity Holdings</h2>
                <table className="min-w-full border-collapse text-start border-b border-white/5">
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

              {/* Sector Weightings Bar Chart */}
              <div className="bg-zinc-800/20 p-6 rounded-sm">
                <h2 className="text-md font-semibold mb-4">
                  Sector Weightings
                </h2>
                <div className="h-[300px]">
                  <Bar data={chartData} options={{ responsive: true }} />
                </div>
              </div>

              {/* Portfolio Composition and ETF Overview Details */}
              <div className="bg-zinc-800/20 p-6 rounded-sm col-span-1 md:col-span-1">
                {/* Portfolio Composition */}
                <div>
                  <h2 className="text-md font-semibold mb-2 flex items-center">
                    <i className="ri-square-fill mr-[6px]"></i>
                    Portfolio Composition
                  </h2>
                  <p className="text-sm mb-[2px] pl-[4%]">
                    <strong>Bonds:</strong>{" "}
                    <span className="text-white/50">
                      {portfolioComposition.Bonds}
                    </span>
                  </p>
                  <p className="text-sm mb-[2px] pl-[4%]">
                    <strong>Stocks:</strong>{" "}
                    <span className="text-white/50">
                      {portfolioComposition.Stocks}
                    </span>
                  </p>
                </div>

                {/* ETF Overview Details */}
                <div>
                  <h2 className="text-md font-semibold mb-2 mt-10 flex items-center">
                    <i className="ri-square-fill mr-[6px]"></i>
                    ETF Overview
                  </h2>
                  <p className="font-semibold mb-1 pl-[4%]">
                    Category {overview.Category}
                  </p>
                  <p className="text-sm mb-[2px] pl-[4%]">
                    <strong>Net Assets:</strong>{" "}
                    <span className="text-white/50">
                      {overview["Net Assets"]}
                    </span>
                  </p>
                  <p className="text-sm mb-[2px] pl-[4%]">
                    <strong>YTD Daily Total Return:</strong>{" "}
                    <span className="text-white/50">
                      {overview["YTD Daily Total Return"]}
                    </span>
                  </p>
                  <p className="text-sm mb-[2px] pl-[4%]">
                    <strong>Yield:</strong>{" "}
                    <span className="text-white/50">{overview.Yield}</span>
                  </p>
                  <p className="text-sm mb-[2px] pl-[4%]">
                    <strong>Fund Family:</strong>{" "}
                    <span className="text-white/50">
                      {overview["Fund Family"]}
                    </span>
                  </p>
                  <p className="text-sm mb-[2px] pl-[4%]">
                    <strong>Legal Type:</strong>{" "}
                    <span className="text-white/50">
                      {overview["Legal Type"]}
                    </span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default Data4ETFChart;
