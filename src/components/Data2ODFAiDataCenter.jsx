import React from "react";
import Data2ODFAiChart1 from "./Data2ODFAiChart1";
import Data2ODFAiNewsitem from "./Data2ODFAiNewsitem";

const Data2ODFAiDataCenter = ({ data }) => {
  return (
    <div className="border border-date/20 rounded-lg p-7 px-7">
      <h1 className="font-bold text-black1/90 text-xl">
        ⁠AI and Data Center Demand
      </h1>
      <p className="text-lightgray text-[14px] mt-2">
        The rapid growth of AI and data centers is driving a significant rise in
        global electricity demand. Their 24/7 operations and high computational
        needs highlight the need for reliable, efficient energy sources like
        nuclear power to support the digital economy while reducing
        environmental impact. The chart emphasizes the accelerating energy
        consumption trend from AI and data center expansion.
      </p>

      {/* chart  */}

      <div className="mt-14 grid grid-cols-1 sm:grid-cols-1 gap-7 ">
        <a href="/ai-datacenter-demand">
          <Data2ODFAiChart1 data={data} fontSize={10} />
        </a>
      </div>
    </div>
  );
};

export default Data2ODFAiDataCenter;
