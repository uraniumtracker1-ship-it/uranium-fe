import React from "react";
import Data4ETFChart from "./Data4ETFChart";
import TableETF from "./TableETF";
import ETFCharts from "./ETFCharts";
import ETFCombineChart from "./ETFCombineChart";

const DataETF = ({ etfData, etfChartData }) => {
  return (
    <div id="etf" className="border-b border-white/10 pb-20 pt-8 rounded-md">
      <h2 className="flex items-center text-[1rem] md:text-[1.4rem] ml-[-7px] frank mb-2 lg:mb-3 font-medium text-white capitalize">
        <i className="ri-menu-4-fill text-lime1 text-bold text-xl mr-2"></i>
        ETF/Trust Holdings
      </h2>
      <p className="text-white/40 text-[16px] mt-2 font-light mb-3 md:mb-12">
        The ETF/Trust Holdings charts provide a comprehensive overview of key
        financial data and performance metrics for investors. Starting with the
        ETF price information, the data reflects the real-time market movements,
        including fluctuations on major exchanges such as NYSEArca. The ETF
        summary offers a snapshot of essential details like asset size, average
        daily volume, and expense ratios, helping investors understand the
        overall market positioning and liquidity of the ETF. Moving on to the
        portfolio composition, the charts break down the allocation of assets
        across different sectors and asset types, giving a clear picture of the
        ETF’s diversification strategy. The ETF overview further highlights the
        fund's investment objectives, strategies, and performance benchmarks.
      </p>

      {/* charts */}
      <div className="grid grid-cols-1 sm:grid-cols-1 gap-7 mt-7">
        {/* <TableETF /> */}
        {/* <ETFCharts data={etfChartData} /> */}
        <ETFCombineChart data={etfChartData}/>
        <Data4ETFChart data={etfData} />
      </div>
    </div>
  );
};

export default DataETF;
