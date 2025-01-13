import Data2OtherDemandFactors from "./Data2OtherDemandFactors";
import Data2PrimaryEnergyConsumption from "./Data2PrimaryEnergyConsumption";

const DataDemandDatabase = () => {
  return (
    <div
      id="demanddatabase"
      className="border- border-white/10  py-8 rounded-md"
    >
      <div className="flex md:flex-row flex-col items-center md:space-x-4 px-6 md:px-20">
        <h2 className="text-xl text-center md:text-start md:text-2xl w-auto md:w-[280px] font-bold text-black1/90 frank">
          Demand Database
        </h2>
        <div className="w-full h-[4px] rounded-lg bg-green/70 mt-1 md:mt-0"></div>{" "}
        {/* Green Border Line with 50% width */}
      </div>
      <p className="text-lightgray px-6 md:px-20 text-[15px] md:text-[16.5px] leading-7 mt-4 font-normal mb-3 md:mb-8">
        A detailed overview of key nuclear energy metrics and reactor data. It
        features several charts, including global Nuclear Electricity
        Generation, showing a modest recovery in 2023 after previous declines,
        with France's contribution highlighted.
      </p>

      {/* charts */}
      <div className="grid grid-cols-1 sm:grid-cols-1 gap-4 sm:gap-10">
        <Data2OtherDemandFactors />
        <Data2PrimaryEnergyConsumption />
      </div>
    </div>
  );
};

export default DataDemandDatabase;
