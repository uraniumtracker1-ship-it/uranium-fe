import Data1CitiBaseTable from "./Data1CitiBaseTable";
import Data5SupplyAvailabilityMap from "./Data5SupplyAvailabilityMap";
import Data5SupplyAvailabilityOfUranium from "./Data5SupplyAvailabilityOfUranium";
import Data5SupplyNuclearGenerationCountry from "./Data5SupplyNuclearGenerationCountry";
import Data5SupplyPerformanceTable from "./Data5SupplyPerformanceTable";
import Data5SupplyPowerplant from "./Data5SupplyPowerplant";
import Data5SupplySecondQuarter from "./Data5SupplySecondQuarter";
import Data5SupplyUraniumProduction from "./Data5SupplyUraniumProduction";
import Data5SupplyUraniumProjects from "./Data5SupplyUraniumProjects";
import { Link } from "react-router-dom";
import ScrollToTopLink from "./ScrollToTopLink";

const DataSupply = () => {
  return (
    <div
      id="supply"
      className="border- border-white/10  pt-8 rounded-md md:-mb-28"
    >
      <div className="flex md:flex-row flex-col items-center md:space-x-4 px-6 md:px-20">
        <h2 className="text-xl text-center md:text-start md:text-2xl w-auto md:w-[80px] font-bold text-black1/90 frank">
          Supply
        </h2>
        <div className="w-full h-[4px] rounded-lg bg-green/70 mt-1 md:mt-0"></div>{" "}
        {/* Green Border Line with 50% width */}
      </div>
      <p className="text-lightgray px-6 md:px-20 text-[15px] md:text-[16.5px] leading-7 mt-4 font-normal mb-3 md:mb-0">
        Explore comprehensive data on uranium availability and production across
        leading countries, offering key insights into global supply trends. Stay
        informed with up-to-date statistics shaping the future of the uranium
        industry.
      </p>

      {/* charts */}
      <div className="grid grid-cols-1 sm:grid-cols-1 gap-7">
        {/* <div className="mt-5">
          <ScrollToTopLink to="/table/nuclear-gen-country">
            <Data5SupplyNuclearGenerationCountry
              showFullTable={false}
              visibleRows={3}
            />
          </ScrollToTopLink>
        </div> */}

        <div className=" grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-y-16 gap-12 mt-16 px-4 md:px-16 -mb-24">
          <a href="/supply-sources-of-uranium-us-pp" className="block">
            <Data5SupplyPowerplant fontSize={1} />
          </a>
          <a href="/supply-uranium-production">
            <Data5SupplySecondQuarter fontSize={1} />
          </a>

          <a
            href="https://datawrapper.dwcdn.net/Evbfc/1/"
            target="_blank"
            // href="/supply-availability-map"
          >
            <Data5SupplyAvailabilityMap />
          </a>
        </div>

        {/* <Data5SupplyAvailabilityOfUranium /> */}

        {/* <Data5SupplyPerformanceTable /> */}
        {/* <Data5SupplyUraniumProduction /> */}
        {/* <Data5SupplyUraniumProjects /> */}
        {/* <Data1CitiBaseTable /> */}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 px-3 md:px-20 mb-28 ">
          <ScrollToTopLink to="/table/nuclear-gen-country">
            <Data5SupplyNuclearGenerationCountry initialVisibleColumns={2} />
          </ScrollToTopLink>
          <ScrollToTopLink to="/table/uranium-production">
            <Data5SupplyUraniumProduction
              showFullTable={false}
              visibleRows={5}
            />
          </ScrollToTopLink>
          <ScrollToTopLink to="/table/citi-base-table">
            <Data1CitiBaseTable showFullTable={false} visibleRows={3} />
          </ScrollToTopLink>
        </div>
      </div>
    </div>
  );
};

export default DataSupply;
