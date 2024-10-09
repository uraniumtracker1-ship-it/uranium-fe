import React from "react";
import Data4ETFChart from "./Data4ETFChart";
import TableETF from "./TableETF";
import ETFCharts from "./ETFCharts";
import ETFCombineChart from "./ETFCombineChart";

const DataETF = ({ etfData, etfChartData }) => {
  return (
    <div id="etf" className="border- border-white/10 pb-0 pt-8 mb-[-6.9rem] rounded-md">
      <h2 className="flex items-center px-1 md:px-20 text-[1rem] md:text-[1.6rem] frank mb-2 lg:mb-3 font-semibold text-white capitalize">
        <i className="ri-menu-4-fill text-lime1 mr-[7px]"></i>
        ETF/Trust Holdings
      </h2>
      <p className="text-white/90 px-1 md:px-20 text-[15px] md:text-[16.5px] leading-7 mt-4 font-light mb-3 md:mb-16">
        The ETF/Trust Holdings charts provide a comprehensive overview of key
        financial data and performance metrics for investors. Starting with the
        ETF price information, the data reflects the real-time market movements,
        including fluctuations on major exchanges such as NYSEArca. The ETF
        summary offers a snapshot of essential details like asset size, average
        daily volume, and expense ratios, helping investors understand the
        overall market positioning and liquidity of the ETF.
      </p>

      {/* charts */}
      <div className="">
        {/* <TableETF /> */}
        {/* <ETFCharts data={etfChartData} /> */}
        <div className="px-1 md:px-20 pb-10 md:pb-28">
          <ETFCombineChart data={etfChartData} />
        </div>

        <div className="bg-zinc-800/20 py-16 md:py-28 px-1 md:px-20">
          <Data4ETFChart data={etfData} />
        </div>
      </div>
    </div>
  );
};

export default DataETF;
