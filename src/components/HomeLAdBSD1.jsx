import React from "react";

const HomeLAdBSD1 = () => {
  return (
    <div className="bg-gradient-to-br from-green/10 to-green/20 border border-green/20 rounded-lg p-3 pb-4 max-w-md mx-auto text-center">
      <div className="flex gap-x-5">
        {/* Logo Section */}
        <div>
          <div className="text-7xl font-extrabold text-green2 frank">BSD</div>
          <div className="text-lg font-semibold frank text-yellow-500 tracking-wide">
            BuySide Digest
          </div>
        </div>

        {/* Text Section */}
        <div className="mt-4 text-[17px] font-semibold text-green">
          Unlock the Wisdom of the Markets One <br />
          <span className="text-yellow-500">
            Quarterly Investor <br /> Letter
          </span>{" "}
          at a Time
          <br />
          {/* Button Section */}
          <button className="mt-4 bg-green transition-all duration-200 hover:bg-green2 text-gray-200 px-4 py-[6px] font-semibold text-sm rounded">
            Learn More
          </button>
        </div>
      </div>
    </div>
  );
};

export default HomeLAdBSD1;
