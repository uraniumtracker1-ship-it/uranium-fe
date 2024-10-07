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
    <div className="bg-black1 px-1 md:px-20 rounded-sm w-full mt-20">
      <h1 className="font-bold text-black1 text-start text-xl mt-3 bg-gradient-to-r from-lime2 via-lime2/70 to-transparent py-1 pl-4 pr-14 w-fit">
        Other Demand Factors
      </h1>
      <p className="text-white/40 text-[16px] mt-2 font-light mb-8">
        The Other Demand Factors section explores key drivers of future power
        demand, including a projected 165% increase in electricity demand by
        2050 and the widespread adoption of Net-Zero Emissions Targets. Nuclear
        energy is gaining support through Global Policy Initiatives for its
        carbon-free benefits. Additionally, the growth of AI and Data Centers is
        expected to further increase electricity consumption, highlighting
        nuclear power's pivotal role in meeting future energy needs.
      </p>
      {/* <Data2ReactorOperable data={reactorOperableData} /> */}

      <div className="grid grid-col-1 sm:grid-cols-2 gap-4 sm:gap-10">
        <a href="/projected-electricity-demand">
          <Data2ODFElectricityDemand data={electricityDemandData} />
        </a>
      </div>

      <Data2ODFNationsCommitting data={nationsCommittingData} />
      <Data2ODFGlobalPolicy data={globalPolicyData} />
      <Data2ODFAiDataCenter data={aiDataCenterData} />
    </div>
  );
};

export default Data2OtherDemandFactors;
