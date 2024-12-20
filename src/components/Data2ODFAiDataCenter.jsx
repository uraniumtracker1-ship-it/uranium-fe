import React from "react";
import Data2ODFAiChart1 from "./Data2ODFAiChart1";
import Data2ODFAiNewsitem from "./Data2ODFAiNewsitem";

const Data2ODFAiDataCenter = ({ data }) => {
  return (
    <div className="border border-date/20 rounded-lg p-7 px-7 mt-14">
      <h1 className="font-bold text-black1/90 text-xl">
        3. ⁠AI and Data Center Demand
      </h1>
      {/* <p className="text-white/35 text-[14px] mt-2">{data.headline}</p> */}

      {/* chart  */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-10 mt-8 w-full">
        <a href="/ai-datacenter-demand">
          <Data2ODFAiChart1 data={data} />
        </a>

        <a href="/ai-data-center">
          <Data2ODFAiNewsitem data={data} />{" "}
        </a>
      </div>
    </div>
  );
};

export default Data2ODFAiDataCenter;
