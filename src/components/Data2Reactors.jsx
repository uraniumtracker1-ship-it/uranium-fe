import Data2ReactorOperable from "./Data2ReactorOperable";

const Data2Reactors = ({ reactorOperableData }) => {
  return (
    <div className="bg-black1  rounded-sm w-full mt-20">
      <h1 className="font-bold text-black1 text-start text-xl mt-3 bg-gradient-to-r from-lime2 via-lime2/50 to-transparent py-1 pl-4 pr-14 w-fit">
        Reactor
      </h1>
      <p className="text-white/40 text-[16px] mt-2 font-light">
        These three graphs provide a comprehensive overview of the nuclear
        energy landscape. They not only highlight recent advancements in grid
        connections and operational capacities but also showcase the efficiency
        and contributions of top-performing reactors in energy generation.
        Together, they offer valuable insights for stakeholders, including
        policymakers, energy planners, and industry experts, as they navigate
        the complex dynamics of nuclear energy production and its role in
        sustainable development.
      </p>
      <Data2ReactorOperable data={reactorOperableData} />
    </div>
  );
};

export default Data2Reactors;
