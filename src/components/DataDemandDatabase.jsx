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
      className="border-b border-white/10 pb-20 pt-8 rounded-md"
    >
      <h2 className="flex items-center text-[1rem] md:text-[1.4rem] ml-[-7px] frank mb-2 lg:mb-3 font-medium text-white capitalize">
        <i className="ri-menu-4-fill text-lime1 text-bold text-xl mr-2"></i>
        Demand Database
      </h2>
      <p className="text-white/40 text-[16px] mt-2 font-light mb-3 md:mb-12">
        A detailed overview of key nuclear energy metrics and reactor data. It
        features several charts, including global Nuclear Electricity
        Generation, showing a modest recovery in 2023 after previous declines,
        with France's contribution highlighted. The Nuclear Reactors by Region
        chart offers insights into the status of reactors worldwide, segmented
        by operational, under-construction, and planned units. Further charts
        explore the performance and efficiency of top reactors, as well as
        Upcoming Reactor Capacities, with a smooth, visually engaging design
        that compares reactor power output. Together, these data points give
        stakeholders a comprehensive understanding of nuclear energy demand and
        the evolving landscape of reactor development and performance.
      </p>

      {/* charts */}
      <div className="grid grid-cols-1 sm:grid-cols-1 gap-4 sm:gap-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-20">
          <a href="/demand-nuclear-electricity">
            <Data2NuclearElectricity />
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
