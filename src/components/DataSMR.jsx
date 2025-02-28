import Data6SMR from "./Data6SMR";
import Data6SMRMarketSizeChart from "./Data6SMRMarketSizeChart";
import Data3SmallModularReactor from "./Data3SmallModularReactor";
import SEO from "./SEO";
const DataSMR = () => {
  return (
    <div
      id="smr"
      className="border- border-white/10  pt-8 rounded-md md:-mb-28"
    >
      <SEO
        title="Small Modular Reactors (SMRs) | Future of Nuclear Energy & Uranium Demand"
        description="Discover insights into Small Modular Reactors (SMRs), their role in the future of nuclear energy, uranium demand, technological advancements, and global adoption trends."
        keywords="Small Modular Reactors, SMRs, Advanced nuclear technology, Next-generation reactors, Uranium demand, Nuclear energy future, Modular reactor benefits, SMR deployment"
        path="/data#smr"
      />

      <div className="flex md:flex-row flex-col items-center md:space-x-4 px-6 md:px-20">
        <h2 className="text-xl text-center md:text-start md:text-2xl w-auto md:w-[495px] font-bold text-black1/90 frank">
          Small Modular Reactors (SMRs)
        </h2>
        <div className="w-full h-[4px] rounded-lg bg-green/70 mt-1 md:mt-0"></div>{" "}
        {/* Green Border Line with 50% width */}
      </div>
      <p className="text-lightgray px-6 md:px-20 text-[15px] md:text-[16.5px] leading-7 mt-4 font-normal mb-3 md:mb-0">
        Small Modular Reactors (SMRs) represent a transformative innovation in
        nuclear energy, designed to address the growing global demand for clean,
        reliable, and efficient power. Unlike traditional large-scale nuclear
        reactors, SMRs are compact and scalable, offering the flexibility to
        power small communities, industrial facilities, or large-scale grids by
        combining multiple units. Their modular nature allows for streamlined
        manufacturing processes and on-site assembly, significantly reducing
        construction times and costs.
      </p>

      <div className="mb-[14rem]">
        <Data3SmallModularReactor />;
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-1 gap-7 px-6 md:px-20 ">
        <Data6SMR />
        <div className="mb-20">
          <a href="/smr-market-size-chart">
            <Data6SMRMarketSizeChart
              desc="Small Modular Reactors (SMRs) represent a transformative innovation
            in nuclear energy, designed to address the growing global demand for
            clean, reliable, and efficient power. Unlike traditional large-scale
            nuclear reactors, SMRs are compact and scalable, offering the
            flexibility to power small communities, industrial facilities, or
            large-scale grids by combining multiple units. Their modular nature
            allows for streamlined manufacturing processes and on-site assembly,
            significantly reducing construction times and costs..."
            />
          </a>
        </div>
      </div>
    </div>
  );
};

export default DataSMR;
