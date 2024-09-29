import React from "react";
import Data2ODFAiChart1 from "./Data2ODFAiChart1";
import Data2ODFAiNewsitem from "./Data2ODFAiNewsitem";

const Data2ODFAiDataCenter = ({ data }) => {
  return (
    <div className="bg-zinc-800/20 p-6 w-full mt-10">
      <h1 className="font-bold text-white frank">{data.title}</h1>
      {/* <p className="text-white/35 text-[14px] mt-2">{data.headline}</p> */}

      {/* chart  */}
      <div className="grid grid-cols-1 sm:grid-cols-1 gap-7 w-full">
        <Data2ODFAiChart1 data={data} />
        <Data2ODFAiNewsitem data={data} />
      </div>
    </div>
  );
};

export default Data2ODFAiDataCenter;
