import Data2ReactorDatabase from "./Data2ReactorDatabase";
import Data2ReactorOperable from "./Data2ReactorOperable";

const Data2Reactors = ({ reactorOperableData }) => {
  return (
    <div className="bg-zinc-800/2 px-6 md:px-20 pb-28  rounded-sm w-full mt-">
      <h2 className="flex frank items-center text-[1rem] md:text-[1.4rem] font-bold text-black1/80 capitalize border-b border-black1/20 pb-2 mb-6 lg:mb-4">
        Reactors
      </h2>
      <p className="text-lightgray text-[15px] md:text-[16.5px] leading-7 mt-4 font-normal mb-3 md:mb-16">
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
