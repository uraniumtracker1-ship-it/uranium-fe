import Data2ODFAiDataCenter from "./Data2ODFAiDataCenter";
import Data2ODFElectricityDemand from "./Data2ODFElectricityDemand";
import Data2ODFGlobalPolicy from "./Data2ODFGlobalPolicy";
import Data2ODFNationsCommitting from "./Data2ODFNationsCommitting";

const Data2OtherDemandFactors = ({
  electricityDemandData,
  nationsCommittingData,
  globalPolicyData,
  aiDataCenterData,
}) => {
  return (
    <div className="bg-black1 rounded-sm w-full mt-14">
      <h1 className="font-bold text-white text-xl">Other Demand Factors</h1>
      <p className="text-white/40 text-[16px] mt-2 font-light mb-8">
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Molestiae
        repellat expedita, odit esse ipsa explicabo possimus exercitationem
        voluptas blanditiis. Quasi repudiandae illum pariatur iure quisquam
        tempore, deleniti voluptates voluptate. Voluptatibus.
      </p>
      {/* <Data2ReactorOperable data={reactorOperableData} /> */}

      <div className="grid grid-col-1 sm:grid-cols-2 gap-4 sm:gap-10">
        <Data2ODFElectricityDemand data={electricityDemandData} />
      </div>

      <Data2ODFNationsCommitting data={nationsCommittingData} />
      <Data2ODFGlobalPolicy data={globalPolicyData} />
      <Data2ODFAiDataCenter data={aiDataCenterData} />
    </div>
  );
};

export default Data2OtherDemandFactors;
