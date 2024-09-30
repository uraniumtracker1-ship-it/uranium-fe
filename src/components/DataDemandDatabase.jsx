import Data2AgeOfReactors from "./Data2AgeOfReactors";
import Data2NuclearElectricity from "./Data2NuclearElectricity";
import Data2NuclearReactor from "./Data2NuclearReactor";
import Data2OtherDemandFactors from "./Data2OtherDemandFactors";
import Data2Reactors from "./Data2Reactors";
import Data2UpcomingReactors from "./Data2UpcomingReactors";

const DataDemandDatabase = ({
  reactorNuclearData,
  reactorOperableData,
  electricityDemandData,
  nationsCommittingData,
  globalPolicyData,
  aiDataCenterData,
  nucleaReactorData,
}) => {
  console.log(aiDataCenterData);
  return (
    <div
      id="demanddatabase"
      className="bg-zinc-800/30 p-3 sm:p-8 mt-2 md:mt-5 mb-8 rounded-md"
    >
      <h2 className="flex items-center text-[1rem] md:text-[1.4rem] ml-[-7px] frank mb-6 lg:mb-12 font-medium text-white capitalize">
        <i className="ri-menu-4-fill text-lime1 text-bold text-xl mr-2"></i>
        Demand Database
      </h2>

      {/* charts */}
      <div className="grid grid-cols-1 sm:grid-cols-1 gap-2 sm:gap-7">
        <Data2NuclearElectricity />
        <Data2NuclearReactor data={nucleaReactorData} />
        <Data2Reactors reactorOperableData={reactorOperableData} />
        <Data2UpcomingReactors reactorNuclearData={reactorNuclearData} />
        <Data2OtherDemandFactors
          electricityDemandData={electricityDemandData}
          nationsCommittingData={nationsCommittingData}
          globalPolicyData={globalPolicyData}
          aiDataCenterData={aiDataCenterData}
        />
        <Data2AgeOfReactors/>
      </div>
    </div>
  );
};

export default DataDemandDatabase;
