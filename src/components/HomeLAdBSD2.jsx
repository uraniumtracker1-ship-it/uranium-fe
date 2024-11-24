import React from "react";

const HomeLAdBSD2 = () => {
  return (
    <div className="md:-mt-10 flex flex-col md:flex-row justify-between gap-4 w-full rounded-lg p-3 py-4 border-[3px] border-[#0D3E6F] bg-[#0D3E6F]/15">
      {/* Logo Section */}
      <div className="text-center md:text-left">
        <div className="text-5xl md:text-7xl font-extrabold text-[#0D3E6F] frank">
          BSD
        </div>
        <div className="text-lg font-semibold frank text-[#9C5600] tracking-wide">
          BuySide Digest
        </div>
      </div>

      {/* Text Section */}
      <div className="text-center md:text-left mt-4 md:mt-0">
        <p className="text-[13px] md:text-[14px] font-medium leading-5 md:leading-4 text-lightgray">
          Dive deep into the minds of leading hedge fund managers through their
          exclusive quarterly letters and stock pitches.
        </p>

        <ul className="text-[#9C5600] list-disc pl-4 mt-1 text-[12px] md:text-[13px] font-semibold">
          <li>Explore a vast repository of hedge fund letters</li>
          <li>Receive tailored alerts</li>
          <li>Insightful weekly roundups</li>
        </ul>

        <p className="mt-2 uppercase raleway text-lg md:text-xl text-[#0D3E6F] font-extrabold mb-2">
          Absolutely Free!
        </p>

        <a
          href="https://www.buysidedigest.com/bsd/"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-[#9C5600] hover:bg-[#0D3E6F] px-4 py-2 text-white font-semibold text-[12px] md:text-[13px] rounded-md"
        >
          Learn More
        </a>
      </div>
    </div>
  );
};

export default HomeLAdBSD2;
