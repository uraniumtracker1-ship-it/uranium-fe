import Data2ReactorNuclear from "./Data2ReactorNuclear";

const Data2UpcomingReactors = ({ reactorNuclearData }) => {
  return (
    <div className="bg-black1 px-1 md:px-20  rounded-sm w-full mt-20">
      <h1 className="font-bold frank text-white text-start text-[16px] md:text-[25px] mt-3 py-1 w-fit">
        Upcoming Reactor
      </h1>
      <p className="text-white/90 text-[15px] md:text-[16.5px] leading-7 mt-4 font-light">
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
      <p className="mt-2 font-light text-white/70 text-sm  mb-3 md:mb-16">
        source:{" "}
        <a
          target="_blank"
          className="text-white/50 hover:text-lime2 transition-all duration-200"
          href="https://world-nuclear.org/"
        >
          world-nuclear.org
        </a>
      </p>
      {/* Make div full width */}
      <a href="/upcoming-reactor">
        <Data2ReactorNuclear data={reactorNuclearData} />
      </a>
    </div>
  );
};

export default Data2UpcomingReactors;
