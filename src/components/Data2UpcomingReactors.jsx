import Data2ReactorNuclear from "./Data2ReactorNuclear";

const Data2UpcomingReactors = ({ reactorNuclearData }) => {
  return (
    <div className="bg-black1  rounded-sm w-full">
      <h1 className="font-bold text-white text-xl mt-14">Upcoming Reactor</h1>
      <p className="text-white/40 text-[16px] mt-2 font-light mb-8">
        These three graphs provide a comprehensive overview of the nuclear
        energy landscape. They not only highlight recent advancements in grid
        connections and operational capacities but also showcase the efficiency
        and contributions of top-performing reactors in energy generation.
        Together, they offer valuable insights for stakeholders, including
        policymakers, energy planners, and industry experts, as they navigate
        the complex dynamics of nuclear energy production and its role in
        sustainable development.
      </p>
      {/* Make div full width */}
      <Data2ReactorNuclear data={reactorNuclearData} />
    </div>
  );
};

export default Data2UpcomingReactors;
