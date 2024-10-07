import Data5SupplyAvailabilityOfUranium from "./Data5SupplyAvailabilityOfUranium";
import Data5SupplyPerformanceTable from "./Data5SupplyPerformanceTable";
import Data5SupplyUraniumProduction from "./Data5SupplyUraniumProduction";
import Data5SupplyUraniumProjects from "./Data5SupplyUraniumProjects";

const DataSupply = () => {
  return (
    <div id="supply" className="border- border-white/10  pt-8 rounded-md">
      <h2 className="flex items-center text-[1rem] md:text-[1.4rem] frank mb-2 lg:mb-3 font-medium text-white capitalize">
        <i className="ri-menu-4-fill text-lime1 text-bold text-xl mr-2"></i>
        Supply
      </h2>
      <p className="text-white/40 text-[16px] mt-2 font-light mb-3 md:mb-12">
        Explore comprehensive data on uranium availability and production across
        leading countries, offering key insights into global supply trends. Stay
        informed with up-to-date statistics shaping the future of the uranium
        industry.
      </p>

      {/* charts */}
      <div className="grid grid-cols-1 sm:grid-cols-1 gap-7">
        <Data5SupplyAvailabilityOfUranium />
        <Data5SupplyUraniumProduction />
        <Data5SupplyPerformanceTable />
        <Data5SupplyUraniumProjects />
      </div>
    </div>
  );
};

export default DataSupply;
