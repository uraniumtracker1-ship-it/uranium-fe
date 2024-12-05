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
    <div className="bg-green/10 py-20 px-6 md:px-20 rounded-sm w-full -mt-10">
      <h2 className="flex frank items-center text-[1rem] md:text-[1.4rem] font-bold text-black1/80 capitalize border-b border-black1/20 pb-2 mb-6 lg:mb-4">
        Other Demand Factors
      </h2>
      <p className="text-lightgray text-[15px] md:text-[16.5px] leading-7 mt-4 font-light mb-3 md:mb-16">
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
        <Data2ODFGlobalPolicy data={globalPolicyData} />
      </div>

      {/* <Data2ODFNationsCommitting data={nationsCommittingData} /> */}
      {/* <Data2ODFGlobalPolicy data={globalPolicyData} /> */}
      <Data2ODFAiDataCenter data={aiDataCenterData} />
    </div>
  );
};

export default Data2OtherDemandFactors;
