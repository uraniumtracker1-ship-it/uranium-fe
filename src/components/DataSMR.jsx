import React from "react";
import Data6SMR from "./Data6SMR";
import Data6SMRMarketSizeChart from "./Data6SMRMarketSizeChart";

const DataSMR = () => {
  return (
    <div
      id="smr"
      className="border- border-white/10  pt-8 rounded-md md:-mb-28"
    >
      <h2 className="flex items-center px-6 md:px-20 text-[1rem] md:text-[1.6rem] frank mb-2 lg:mb-3 font-semibold text-white capitalize">
        <i className="ri-menu-4-fill text-lime1 mr-[7px]"></i>
        Small Modular Reactors(SMRs)
      </h2>
      <p className="text-white/90 px-6 md:px-20 text-[15px] md:text-[16.5px] leading-7 mt-4 font-light mb-3 md:mb-0">
        Small modular reactors offer a lower initial capital investment, greater
        scalability, and siting flexibility for locations unable to accommodate
        more traditional larger reactors. They also have the potential for
        enhanced safety and security compared to earlier designs. Deployment of
        advanced SMRs can help drive economic growth.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-1 gap-7 px-6 md:px-20">
        <Data6SMR />
        <div className="mb-20">
          <Data6SMRMarketSizeChart />
        </div>
      </div>
    </div>
  );
};

export default DataSMR;
