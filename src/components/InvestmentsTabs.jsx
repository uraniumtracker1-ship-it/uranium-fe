import React from "react";

const InvestmentTabs = ({ activeTab, setActiveTab, tabs }) => {
  return (
    <div className="flex flex-wrap justify-center sm:justify-start gap-3 py-8 border-white/10 items-center mb-6 rounded-md mt-24">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => setActiveTab(tab.id)}
          className={`border border-white/45 rounded-full px-5 py-2 text-center  ${
            activeTab === tab.id
              ? "bg-lime2 text-black1 font-semibold"
              : "text-white/90 hover:bg-zinc-800/50"
          } flex items-center justify-center transition-all`}
          // style={{ minWidth: "90px" }} // Fixed width for tabs
        >
          <span
            className={`${
              activeTab === tab.id ? "text-black1 " : ""
            } frank text-[12px] sm:text-[13px] md:text-[13.4px]`} // Adjust font size for small and larger screens
          >
            {tab.label}
          </span>
        </button>
      ))}
    </div>
  );
};

export default InvestmentTabs;
