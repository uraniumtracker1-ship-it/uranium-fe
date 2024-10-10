import Data2AgeOfReactors from "./Data2AgeOfReactors";
import Data2NuclearElectricity from "./Data2NuclearElectricity";
import Data2NuclearElectricity2 from "./Data2NuclearElectricity2";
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
      className="border- border-white/10  py-8 rounded-md"
    >
      <h2 className="flex px-1 md:px-20 items-center text-[1rem] md:text-[1.6rem] frank mb-2 lg:mb-3 font-semibold text-white capitalize">
        <i className="ri-menu-4-fill text-lime1 mr-[7px]"></i>
        Demand Database
      </h2>
      <p className="text-white/90 px-1 md:px-20 text-[15px] md:text-[16.5px] leading-7 mt-4 font-light mb-3 md:mb-16">
        A detailed overview of key nuclear energy metrics and reactor data. It
        features several charts, including global Nuclear Electricity
        Generation, showing a modest recovery in 2023 after previous declines,
        with France's contribution highlighted.
      </p>

      {/* charts */}
      <div className="grid grid-cols-1 sm:grid-cols-1 gap-4 sm:gap-10">
        <div className="grid grid-cols-1  sm:grid-cols-2 gap-6 sm:gap-20 px-1 md:px-20">
          <a href="/demand-nuclear-electricity">
            <Data2NuclearElectricity />
            {/* <Data2NuclearElectricity2 /> */}
          </a>

          <a href="/demand-nuclear-reactor">
            <Data2NuclearReactor data={nucleaReactorData} />
          </a>
        </div>
        <Data2Reactors reactorOperableData={reactorOperableData} />
        <Data2UpcomingReactors reactorNuclearData={reactorNuclearData} />
        <Data2OtherDemandFactors
          electricityDemandData={electricityDemandData}
          nationsCommittingData={nationsCommittingData}
          globalPolicyData={globalPolicyData}
          aiDataCenterData={aiDataCenterData}
        />
        <Data2AgeOfReactors />
      </div>
    </div>
  );
};

export default DataDemandDatabase;
