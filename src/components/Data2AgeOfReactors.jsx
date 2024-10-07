import React from "react";
import Data2AgeOfReactorsChart from "./Data2AgeOfReactorsChart";

const Data2AgeOfReactors = () => {
  return (
    <div className="bg-black1 px-1 md:px-20 rounded-sm w-full mt-20">
      <h1 className="font-bold frank text-white text-start text-[16px] md:text-[27px] mt-3 py-1 w-fit">
        Age Of Reactors
      </h1>
      <p className="text-white/90 text-[15px] md:text-[16.5px] leading-7 mt-4 font-light mb-3 md:mb-16">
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
