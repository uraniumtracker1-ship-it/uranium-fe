import Data2ReactorNuclear from "./Data2ReactorNuclear";

const Data2UpcomingReactors = ({ reactorNuclearData }) => {
  return (
    <div className="bg-black1  rounded-sm w-full mt-20">
      <h1 className="font-bold text-black1 text-start text-xl mt-3 bg-gradient-to-r from-lime2 via-lime2/70 to-transparent py-1 pl-4 pr-14 w-fit">
        Upcoming Reactor
      </h1>
      <p className="text-white/40 text-[16px] mt-2 font-light mb-8">
        This chart represents the gross megawatt electrical (MWe) capacity of
        various nuclear reactors. Displayed as a smooth wave-like area chart, it
        visually captures the capacity of each reactor in an elegant,
        minimalistic design. The use of a gradient fill creates a soft, flowing
        effect, emphasizing changes in capacity across the reactors. The dark
        theme enhances readability, with clean, unobtrusive grid lines and
        light-colored text for labels. The chart provides a clear comparison of
        the gross MWe values, making it easy to identify the reactors with the
        highest and lowest capacities while maintaining a modern and streamlined
        aesthetic.
      </p>
      {/* Make div full width */}
      <a href="/upcoming-reactor">
        <Data2ReactorNuclear data={reactorNuclearData} />
      </a>
    </div>
  );
};

export default Data2UpcomingReactors;
