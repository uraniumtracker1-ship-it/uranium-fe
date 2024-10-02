import React from "react";
import Data2ReactorMostRecentGridConnection from "./Data2ReactorMostRecentGridConnection";
import Data2ReactorCountryVoltageData from "./Data2ReactorCountryVoltageData";
import Data2ReactorTopGeneration from "./Data2ReactorTopGeneration";

const Data2ReactorOperable = ({ data }) => {
  return (
    <div className="mt- w-full">
      {/* Charts */}

      <div className="py-3 mt-5 grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-10">
        <Data2ReactorMostRecentGridConnection data={data} />
        <Data2ReactorCountryVoltageData data={data} />
        <Data2ReactorTopGeneration data={data} />
      </div>
    </div>
  );
};

export default Data2ReactorOperable;
