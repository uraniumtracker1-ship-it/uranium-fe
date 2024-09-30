import React from "react";
import Data2ReactorMostRecentGridConnection from "./Data2ReactorMostRecentGridConnection";
import Data2ReactorCountryVoltageData from "./Data2ReactorCountryVoltageData";
import Data2ReactorTopGeneration from "./Data2ReactorTopGeneration";

const Data2ReactorOperable = ({ data }) => {
  return (
    <div className="mt-5 w-full">
      {/* Charts */}

      <div className="py-3 mt-10 grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-7">
        <Data2ReactorMostRecentGridConnection data={data} />
        <Data2ReactorCountryVoltageData data={data} />
        <Data2ReactorTopGeneration data={data} />
      </div>
    </div>
  );
};

export default Data2ReactorOperable;
