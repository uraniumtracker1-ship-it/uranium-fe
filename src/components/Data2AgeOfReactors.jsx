import React from "react";
import Data2AgeOfReactorsChart from "./Data2AgeOfReactorsChart";

const Data2AgeOfReactors = () => {
  return (
    <div className="bg-black1 px-1 md:px-20 rounded-sm w-full mt-20">
      <h1 className="font-bold text-black1 text-start text-xl mt-3 bg-gradient-to-r from-lime2 via-lime2/60 to-transparent py-1 pl-4 pr-14 w-fit">
        Age Of Reactors
      </h1>
      <p className="text-white/35 text-[14px] mt-2">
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
