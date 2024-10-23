import Data2ReactorDatabase from "./Data2ReactorDatabase";
import Data2ReactorOperable from "./Data2ReactorOperable";

const Data2Reactors = ({ reactorOperableData }) => {
  return (
    <div className="bg-zinc-800/20 px-6 md:px-20 py-20 pb-28  rounded-sm w-full mt-20">
      <h1 className="font-bold frank text-white text-start text-[16px] md:text-[25px] mt-3 py-1 w-fit">
        Reactor
      </h1>
      <p className="text-white/90 text-[15px] md:text-[16.5px] leading-7 mt-4 font-light mb-3 md:mb-16">
        These three graphs provide a comprehensive overview of the nuclear
        energy landscape. They not only highlight recent advancements in grid
        connections and operational capacities but also showcase the efficiency
        and contributions of top-performing reactors in energy generation.
        Together, they offer valuable insights for stakeholders, including
        policymakers, energy planners, and industry experts, as they navigate
        the complex dynamics of nuclear energy production and its role in
        sustainable development.
      </p>
      {/* reactor database  */}
      <div>
        <Data2ReactorDatabase />
      </div>

      <div className="mt-20">
        <Data2ReactorOperable data={reactorOperableData} />
      </div>
    </div>
  );
};

export default Data2Reactors;
