import React from "react";
import Data2AgeOfReactorsChart from "./Data2AgeOfReactorsChart";

const Data2AgeOfReactors = () => {
  return (
    <div className="bg-white px-6 md:px-20 rounded-sm w-full mt-10">
      <h2 className="flex frank items-center text-[1rem] md:text-[1.4rem] font-bold text-black1/80 capitalize border-b border-black1/20 pb-2 mb-6 lg:mb-4">
        Age Of Reactors
      </h2>
      <p className="text-lightgray text-[15px] md:text-[16.5px] leading-7 mt-4 font-normal mb-3 md:mb-10">
        There is no overall age-related decline in nuclear reactor performance,
        although there is some variation, with lower average capacity factors
        for those reactors between 25 and 35 years of operation and higher than
        average capacity factors for those reactors exceeding 45 years of
        operation.
      </p>

      <a href="/age-of-reactors">
        <Data2AgeOfReactorsChart />
      </a>
    </div>
  );
};

export default Data2AgeOfReactors;
