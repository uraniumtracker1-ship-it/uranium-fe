import React from "react";
import Data2AgeOfReactorsChart from "./Data2AgeOfReactorsChart";

const Data2AgeOfReactors = () => {
  return (
    <div className="bg-white  rounded-sm w-full pr-8">
      <h2 className="font-semibold text-black1/90 text-lg lg:text-xl mt-2">
        Age Of Reactors
      </h2>
      <p className="text-lightgray text-[15px] mt-2 font-normal">
        There is no overall age-related decline in nuclear reactor performance,
        although there is some variation, with lower average capacity factors
        for those reactors between 25 and 35 years of operation and higher than
        average capacity factors for those reactors exceeding 45 years of
        operation.
      </p>

      <a href="/age-of-reactors">
        <Data2AgeOfReactorsChart fontSize={1} />
      </a>
    </div>
  );
};

export default Data2AgeOfReactors;
