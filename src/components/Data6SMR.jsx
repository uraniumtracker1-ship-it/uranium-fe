import React from "react";
import Data6SMRCards from "../components/Data6SMRCards";
import Data6SMRMap from "../components/Data6SMRMap";

const Data6SMR = () => {
  return (
    <div className="border border-date/20 rounded-lg  p-7 px-7 mt-14 mb-20">
      <h1 className="flex frank items-center text-[1rem] md:text-[1.1rem] font-bold text-black1/80 capitalize">
        Benefits of Small Modular Reactors (SMRs)
      </h1>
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
        <Data6SMRCards />
      </div>
    </div>
  );
};

export default Data6SMR;
