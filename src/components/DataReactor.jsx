import Data2NuclearReactor from "./Data2NuclearReactor";
import Data2ReactorOperable from "./Data2ReactorOperable";
import Data2ReactorDatabase from "./Data2ReactorDatabase";
import SEO from "./SEO";

const DataReactor = () => {
  return (
    <div>
      <div
        id="reactor"
        className="border- border-white/10 pt-8 rounded-md md:-mb-28"
      >
        <SEO
          title="Uranium Reactors Data | Global Nuclear Power & SMR Insights"
          description="Explore comprehensive data on nuclear reactors, including operational and planned reactors, SMRs, global capacity, fuel requirements, and market impact."
          keywords="Nuclear reactors, Uranium reactors, SMR data, Global nuclear power, Reactor fuel demand, Nuclear energy market, Reactor capacity, Uranium fuel cycle"
          path="/data#reactor"
        />

        <div className="flex md:flex-row flex-col items-center md:space-x-4 px-6 md:px-20">
          <h2 className="text-xl text-center md:text-start md:text-2xl w-auto md:w-[100px] font-bold text-black1/90 frank">
            Reactors
          </h2>
          <div className="w-full h-[4px] rounded-lg bg-green/70 mt-1 md:mt-0"></div>
        </div>
        <p className="text-lightgray px-6 md:px-20 text-[15px] md:text-[16.5px] leading-7 mt-4 font-normal mb-3 md:mb-0">
          These three graphs provide a comprehensive overview of the nuclear
          energy landscape. They not only highlight recent advancements in grid
          connections and operational capacities but also showcase the
          efficiency and contributions of top-performing reactors in energy
          generation. Together, they offer valuable insights for stakeholders,
          including policymakers, energy planners, and industry experts, as they
          navigate the complex dynamics of nuclear energy production and its
          role in sustainable development.
        </p>
      </div>

      <div className="mt-[9rem] px-3 md:px-20 flex flex-col gap-y-10 border-b-2 border-lightgray/5 pb-20">
        <Data2ReactorDatabase />
        <Data2ReactorOperable />
      </div>

      <div className="mt-[5rem]  pb-10 grid grid-cols-1 md:grid-cols-1 px-3 md:px-20 space-x-12">
        <Data2NuclearReactor />
      </div>
    </div>
  );
};

export default DataReactor;
