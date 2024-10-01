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
    <div className="bg-black1 p-4 sm:p-6 sm:px-8 rounded-sm w-full">
      <h1 className="font-bold text-white frank">Other Demand Factors</h1>
      {/* <Data2ReactorOperable data={reactorOperableData} /> */}
      <Data2ODFElectricityDemand data={electricityDemandData} />
      <Data2ODFNationsCommitting data={nationsCommittingData} />
      <Data2ODFGlobalPolicy data={globalPolicyData} />
      <Data2ODFAiDataCenter data={aiDataCenterData} />
    </div>
  );
};

export default Data2OtherDemandFactors;
