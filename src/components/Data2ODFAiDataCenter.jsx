import React from "react";
import Data2ODFAiChart1 from "./Data2ODFAiChart1";
import Data2ODFAiNewsitem from "./Data2ODFAiNewsitem";

const Data2ODFAiDataCenter = ({ data }) => {
  return (
    <div className="bg-zinc-800/4 border border-[#373535] rounded-lg shadow-md p-7 px-7 mt-14">
      <h1 className="font-bold text-white text-xl">4. {data.title}</h1>
      {/* <p className="text-white/35 text-[14px] mt-2">{data.headline}</p> */}

      {/* chart  */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-10 mt-8 w-full">
        <Data2ODFAiChart1 data={data} />

        <a href="/ai-data-center">
          <Data2ODFAiNewsitem data={data} />{" "}
        </a>
      </div>
    </div>
  );
};

export default Data2ODFAiDataCenter;
