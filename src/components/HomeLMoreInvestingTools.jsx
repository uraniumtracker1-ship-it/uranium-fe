import React from "react";

const options = [
  { label: "Uranium Company Screener", link: "/investments" },
  {
    label: "Uranium Insider Screener",
    link: "/investments?tab=insiderTransactions",
  },
  // { label: "Popular Uranium Stocks", link: "/popular-uranium-stocks" },
  { label: "Uranium ETF Holdings", link: "/investments?tab=etf" },
  { label: "SPUT Tracker", link: "/investments?tab=sput" },
  { label: "UTracker Indexes", link: "/investments?tab=uraniumTrackerIndexes" },
  { label: "Event Calender", link: "/calendar" },
  { label: "Uranium Reactors", link: "/data" },
  // { label: "Uranium Price", link: "/investments" },
  // { label: "Investment Case", link: "/investment-case" },
  { label: "Uranium 101", link: "/essentials" },
];

const HomeLMoreInvestingTools = () => {
  return (
    <div>
      <div className="flex justify-between border-b border-black1/20 pb-2 mb-4">
        <h2 className="flex items-center text-[1rem] md:text-[1.1rem] font-bold text-black1/80 capitalize">
          More Investing Tools
        </h2>

        <a
          href="#"
          className="text-green hover:text-green2 text-sm font-bold frank"
        >
          calendar and tools &nbsp; >
        </a>
      </div>

      {/* tabs */}
      <div className="flex flex-wrap gap-1">
        {options.map((option, index) => (
          <a
            key={index}
            href={option.link}
            className={`px-4 text-sm py-[6px] rounded-full font ${
              index === 0 ? "bg-green text-white" : "text-black1/70"
            } border border-green hover:transition-all ease-in-out hover:bg-green2 hover:text-white hover:duration-200`}
          >
            {option.label}
          </a>
        ))}
      </div>
    </div>
  );
};

export default HomeLMoreInvestingTools;
