import React from "react";
import Data2ReactorMostRecentGridConnection from "./Data2ReactorMostRecentGridConnection";
import Data2ReactorCountryVoltageData from "./Data2ReactorCountryVoltageData";
import Data2ReactorTopGeneration from "./Data2ReactorTopGeneration";

const Data2ReactorOperable = ({ data }) => {
  return (
    <div className="mt- w-full">
      {/* Charts */}

      <div className="py-3 mt-5 grid grid-cols-1 sm:grid-cols-1 gap-6 sm:gap-20">
        {/* <a href="/reactor-grid-connections">
          <Data2ReactorMostRecentGridConnection data={data} />
        </a> */}

        {/* <a href="/reactor-top-generation">
          <Data2ReactorTopGeneration data={data} />
        </a> */}

        <a href="/reactor-country-voltage">
          <Data2ReactorCountryVoltageData data={data} />
        </a>

        <Data2ReactorMostRecentGridConnection data={data} />
        <Data2ReactorTopGeneration data={data} />
      </div>
    </div>
  );
};

export default Data2ReactorOperable;
