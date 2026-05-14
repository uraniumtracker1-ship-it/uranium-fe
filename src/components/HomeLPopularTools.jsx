import React from "react";
import { BsArrowUpRight } from "react-icons/bs";

const HomeLPopularTools = () => {
  return (
    <div className="border border-black/10 p-3 rounded-lg">
      {/* heading  */}
      <div className="flex justify-between border-b border-black1/20 pb-2 mb-4">
        <h2 className="flex items-center text-[1rem] md:text-[1.1rem] font-bold  text-black1/80 capitalize frank ">
          Popular Tools
        </h2>

        <a
          href="/investments"
          className="text-green hover:text-green2 text-sm font-bold"
        >
          view all &nbsp; &gt;
        </a>
      </div>

      {/* cards  */}
      <div className="flex flex-col gap-y-3">
        {/* c 1  */}
        <a href="/investments?tab=investment">
          <div className="w-full bg-gray-100 p-4 py-7 border border-gray-300 rounded-sm relative group hover:bg-green/5 hover:scale-[1.02] transition-all duration-200">
            <h1 className="text-[1.2rem] font-medium frank text-black1/80 mb-2 group-hover:text-green2">
              Uranium Stock Screener
            </h1>
            <p className="text-[16px] font-light text-black1/90 group-hover:text-black1/70">
              Identify and filter uranium-focused companies based on key
              factors, financial metrics, and market performance.
            </p>
            <span className="absolute top-4 right-4 text-gray-400/80 font-extrabold text-[1.6rem] group-hover:text-green/60">
              <BsArrowUpRight />
            </span>
          </div>
        </a>

        {/* c 2  */}
        <a href="/investments?tab=insiderTransactions">
          <div className="w-full bg-gray-100 p-4 py-7 border border-gray-300 rounded-sm relative group hover:bg-green/5 hover:scale-[1.02] transition-all duration-200">
            <h1 className="text-[1.2rem] font-medium frank text-black1/80 mb-2 group-hover:text-green2">
              Uranium Insider Trading Screener
            </h1>
            <p className="text-[16px] font-light text-black1/90 group-hover:text-black1/70">
              Track insider transactions in the Uranium space to gain valuable
              insights each Uranium company.
            </p>
            <span className="absolute top-4 right-4 text-gray-400/80 font-extrabold text-[1.6rem] group-hover:text-green/60">
              <BsArrowUpRight />
            </span>
          </div>
        </a>

        {/* c 3  */}
        <a href="/investments?tab=sput">
          <div className="w-full bg-gray-100 p-4 py-7 border border-gray-300 rounded-sm relative group hover:bg-green/5 hover:scale-[1.02] transition-all duration-200">
            <h1 className="text-[1.2rem] font-medium frank text-black1/80 mb-2 group-hover:text-green2">
              SPUT Tracker
            </h1>
            <p className="text-[16px] font-light text-black1/90 group-hover:text-black1/70">
              View up to date holdings and return profiles for Uranium ETFs and
              track daily SPUT Uranium purchases and valuation metrics.
            </p>
            <span className="absolute top-4 right-4 text-gray-400/80 font-extrabold text-[1.6rem] group-hover:text-green/60">
              <BsArrowUpRight />
            </span>
          </div>
        </a>
      </div>
    </div>
  );
};

export default HomeLPopularTools;
