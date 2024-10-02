import React from "react";
// import Data4ETFChart from "./Data4ETFChart";
import TableETF from "./TableETF";

const DataETF = ({ etfData }) => {
  return (
    <div id="etf" className="bg-zinc-800/30 p-8 mt-14 mb-8 rounded-md">
      <h2 className="flex items-center text-[1rem] md:text-[1.4rem] ml-[-7px] frank mb-6 lg:mb-12 font-medium text-white capitalize">
        <i className="ri-menu-4-fill text-lime1 text-bold text-xl mr-2"></i>
        ETF/Trust Holdings
      </h2>

      {/* charts */}
      <div className="grid grid-cols-1 sm:grid-cols-1 gap-7 -mt-7">
        <TableETF />
        {/* <Data4ETFChart data={etfData} /> */}
      </div>
    </div>
  );
};

export default DataETF;
