import React from "react";

const HomeLAdBSD1 = () => {
  return (
    <div className="bg-gradient-to-br from-green/10 to-green/20 border border-green/20 rounded-lg p-6 max-w-md mx-auto text-center">
      <div className="flex gap-x-3">
        {/* Logo Section */}
        <div>
          <div className="text-7xl font-bold text-green2">BSD</div>
          <div className="text-lg font-medium text-yellow-500 tracking-wide">
            BuySide Digest
          </div>
        </div>

        {/* Text Section */}
        <div className="mt-4 text-xl font-semibold text-green2">
          Unlock the Wisdom of the Markets One <br />
          <span className="text-yellow-500">
            Quarterly Investor <br /> Letter
          </span>{" "}
          at a Time
          {/* Button Section */}
          <button className="mt-6 bg-green transition-all duration-200 hover:bg-green2 text-gray-200 px-4 py-2 font-medium text-sm rounded">
            Learn More
          </button>
        </div>
      </div>
    </div>
  );
};

export default HomeLAdBSD1;
