import React from "react";
import Data6SMR from "./Data6SMR";
import Data6SMRMarketSizeChart from "./Data6SMRMarketSizeChart";
import Data3SmallModularReactor from "./Data3SmallModularReactor";

const DataSMR = () => {
  return (
    <div
      id="smr"
      className="border- border-white/10  pt-8 rounded-md md:-mb-28"
    >
      <div className="flex md:flex-row flex-col items-center md:space-x-4 px-6 md:px-20">
        <h2 className="text-xl text-center md:text-start md:text-2xl w-auto md:w-[490px] font-bold text-black1/90 frank">
          Small Modular Reactors(SMRs)
        </h2>
        <div className="w-full h-[4px] rounded-lg bg-green/70 mt-1 md:mt-0"></div>{" "}
        {/* Green Border Line with 50% width */}
      </div>
      <p className="text-lightgray px-6 md:px-20 text-[15px] md:text-[16.5px] leading-7 mt-4 font-normal mb-3 md:mb-0">
        Small modular reactors offer a lower initial capital investment, greater
        scalability, and siting flexibility for locations unable to accommodate
        more traditional larger reactors. They also have the potential for
        enhanced safety and security compared to earlier designs. Deployment of
        advanced SMRs can help drive economic growth.
      </p>

      <div className="mb-[14rem]">
        <Data3SmallModularReactor />;
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-1 gap-7 px-6 md:px-20 ">
        <Data6SMR />
        <div className="mb-20">
          <a href="/smr-market-size-chart">
            <Data6SMRMarketSizeChart />
          </a>
        </div>
      </div>
    </div>
  );
};

export default DataSMR;
