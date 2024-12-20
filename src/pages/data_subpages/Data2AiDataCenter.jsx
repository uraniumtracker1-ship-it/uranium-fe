import React from "react";
import UraniumLiveSpotPrice from "../../components/UraniumLiveSpotPrice";
import DataBreadcrumb from "../../components/DataBreadcrumb";
import Data2ODFAiChart1 from "../../components/Data2ODFAiChart1";

const Data2AiDataCenter = () => {
  return (
    <>
      <DataBreadcrumb
        link={"/ai-datacenter-demand"}
        title={"AI and Data Center Demand"}
      />
      <UraniumLiveSpotPrice />
      <div className="py-10 px-4 md:px-20 md:pb-28 md:pt-7 grid gap-y-8">
        {/* Detail */}
        <div className="md:px-20">
          <h1 className="text-2xl font-bold text-green mb-5">
            AI and Data Center Demand
          </h1>

          <p className="text-lightgray font-normal">
            The rapid growth of artificial intelligence and data centers is
            driving a surge in electricity demand worldwide. With AI
            technologies requiring immense computational power and data centers
            operating 24/7, their energy consumption is becoming a significant
            factor in global electricity usage. This increasing demand
            underscores the importance of reliable and efficient energy sources,
            such as nuclear power, to sustain the digital economy while
            minimizing environmental impact. The chart highlights the
            accelerating trend of energy consumption linked to AI and data
            center expansion.
          </p>
          <br />
        </div>
        {/* Chart */}
        <div className="mt-5 md:px-20">
          <Data2ODFAiChart1 />
        </div>
      </div>
    </>
  );
};

export default Data2AiDataCenter;
