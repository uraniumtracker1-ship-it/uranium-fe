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
        Lorem, ipsum dolor sit amet consectetur adipisicing elit. Molestias
        expedita id accusantium quos, repellendus, adipisci quibusdam quo vero,
        reiciendis suscipit temporibus eos officia odit harum repellat maxime
        nam possimus consectetur. Lorem ipsum dolor sit amet consectetur
        adipisicing elit. Laboriosam dignissimos inventore porro beatae at saepe
        nihil, magni error sint aspernatur consectetur odit aliquam, animi
        incidunt. Quam eum iusto iure alias?
      </p>

      {/* charts */}
      <div className="grid grid-cols-1 sm:grid-cols-1 gap-4 sm:gap-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-20">
          <Data2NuclearElectricity />
          <Data2NuclearReactor data={nucleaReactorData} />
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
