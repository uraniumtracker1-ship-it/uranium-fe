import React from "react";
import Data6SMRCards from "../components/Data6SMRCards";
import Data6SMRMap from "../components/Data6SMRMap";

const Data6SMR = () => {
  return (
    <div className="border border-date/20 rounded-lg  p-7 px-7 mt-14 mb-20">
      <h2 className="flex frank items-center text-[1rem] md:text-[1.4rem] font-bold text-black1/80 capitalize border-b border-black1/10 pb-2 mb-6 lg:mb-4">
        ⁠SMRs Worldwide
      </h2>
      <p className="text-lightgray text-[14px] mt-2">
        Small modular reactors offer a lower initial capital investment, greater
        scalability, and siting flexibility for locations unable to accommodate
        more traditional larger reactors. They also have the potential for
        enhanced safety and security compared to earlier designs. Deployment of
        advanced SMRs can help drive economic growth.
      </p>

      <div className="mt-1 grid grid-cols-1 sm:grid-cols-1 gap-3 ">
        <div>{/* map  */}</div>
        <Data6SMRMap />
        <div>
          <h2 className="flex frank items-center text-[1rem] md:text-[1.4rem] font-bold text-black1/80 capitalize border-b border-black1/10 pb-2 mb-6 lg:mb-4">
            ⁠Benefits of SMRs
          </h2>
          <Data6SMRCards />
        </div>
      </div>
    </div>
  );
};

export default Data6SMR;
