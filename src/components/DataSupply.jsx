import Data1CitiBaseTable from "./Data1CitiBaseTable";
import Data5SupplyAvailabilityMap from "./Data5SupplyAvailabilityMap";
import Data5SupplyNuclearGenerationCountry from "./Data5SupplyNuclearGenerationCountry";
import Data5SupplyPowerplant from "./Data5SupplyPowerplant";
import Data5SupplySecondQuarter from "./Data5SupplySecondQuarter";
import Data5SupplyUraniumProduction from "./Data5SupplyUraniumProduction";
import ScrollToTopLink from "./ScrollToTopLink";
import SEO from "./SEO";

const DataSupply = () => {
  return (
    <div
      id="supply"
      className="border- border-white/10  pt-8 rounded-md md:-mb-28"
    >
      <SEO
        title="Uranium Supply Data | Production, Reserves & Global Availability"
        description="Get insights into uranium supply, including global production, reserves, mining operations, country-specific supply data, and market availability trends."
        keywords="Uranium supply, Uranium production, Uranium reserves, Global uranium availability, Uranium mining, Country supply data, Uranium resource distribution"
        path="/data#supply"
      />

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
        <div className=" grid grid-cols-1 md:grid-cols-2  xl:grid-cols-3 gap-y-16 gap-12 mt-16 px-4 md:px-16">
          <a
            href="/supply-sources-of-uranium-us-power-plants"
            className="block"
          >
            <Data5SupplyPowerplant
              fontSize={10}
              desc="The United States sources uranium for its nuclear power plants from
            both domestic production and imports..."
            />
          </a>
          <a href="/supply-uranium-production">
            <Data5SupplySecondQuarter
              fontSize={10}
              desc="Uranium production in the United States has experienced significant
            changes over the decades, with output influenced..."
            />
          </a>

          <a href="/supply-availability-map">
            <Data5SupplyAvailabilityMap
              desc="This chart highlights the global distribution of uranium resources,
          showcasing the availability of this..."
            />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2  xl:grid-cols-3 gap-10 px-3 md:px-20 mb-28 mt-10">
          <ScrollToTopLink to="/table/nuclear-gen-country">
            <Data5SupplyNuclearGenerationCountry
              initialVisibleColumns={2}
              desc="This chart highlights the contribution of nuclear energy to
          electricity generation across various..."
            />
          </ScrollToTopLink>
          <ScrollToTopLink to="/table/uranium-production">
            <Data5SupplyUraniumProduction
              desc="This chart highlights uranium production by country, showcasing the
          leading producers that..."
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
