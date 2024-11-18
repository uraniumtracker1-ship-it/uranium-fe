import React from "react";

const HomeLAdBSD2 = () => {
  return (
    <div className="md:-mt-10 flex justify-between gap-x-4 w-full rounded-lg p-3 py-4 border-[3px] border-[#0D3E6F] bg-[#0D3E6F]/15">
      {/* Logo Section */}
      <div>
        <div className="text-7xl font-extrabold text-[#0D3E6F] frank">BSD</div>
        <div className="text-lg font-semibold frank text-[#9C5600] tracking-wide">
          BuySide Digest
        </div>
      </div>
      <div>
        <p className="text-[14px] font-semibold leading-4">
          Dive deep into the minds of leading hedge fund managers through their
          exclusive quarterly letters and stock pitches.
        </p>

        <ul className="text-[#9C5600] list-disc pl-4 mt-1 text-[13px] font-semibold">
          <li>Explore a vast repository of hedge fund letters</li>
          <li>Receive tailored alerts</li>
          <li>insightful weekly roundups</li>
        </ul>
        <p className="mt-1 uppercase raleway text-lg text-[#0D3E6F] font-extrabold mb-2">
          Absolutely Free!
        </p>
        <a
          href="https://www.buysidedigest.com/bsd/"
          className="bg-[#9C5600] hover:bg-[#0D3E6F] px-4 py-2 text-white font-semibold text-[13px] rounded-md"
        >
          Learn More
        </a>
      </div>
    </div>
  );
};

export default HomeLAdBSD2;
