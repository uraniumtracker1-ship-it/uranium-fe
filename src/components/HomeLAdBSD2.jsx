import React from "react";

const HomeLAdBSD2 = () => {
  return (
    <div className="flex justify-between gap-x-4 w-full rounded-lg p-3 py-5 border-[3px] border-green bg-green/5">
      {/* Logo Section */}
      <div>
        <div className="text-7xl font-extrabold text-green2 frank">BSD</div>
        <div className="text-lg font-semibold frank text-yellow-500 tracking-wide">
          BuySide Digest
        </div>
      </div>
      <div>
        <p className="text-[14px] font-semibold leading-4">
          Dive deep into the minds of leading hedge fund managers through their
          exclusive quarterly letters and stock pitches.
        </p>

        <ul className="text-yellow-500 font-semibold list-disc pl-4 mt-1 text-sm">
          <li>Explore a vast repository of hedge fund letters</li>
          <li>Receive tailored alerts</li>
          <li>insightful weekly roundups</li>
        </ul>
        <p className="mt-1 uppercase raleway text-lg text-green font-extrabold mb-2">
          Absolutely Free!
        </p>
        <a
          href="#"
          className="bg-yellow-500 px-4 py-2 text-white font-semibold text-sm rounded-md"
        >
          Learn More
        </a>
      </div>
    </div>
  );
};

export default HomeLAdBSD2;
