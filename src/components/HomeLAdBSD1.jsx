import React from "react";

const HomeLAdBSD1 = () => {
  return (
    <div className="bg-gradient-to-br from-[#0D3E6F] to-[#0D3E6F] border border-[#0D3E6F]/20 rounded-lg p-3 pb-4 max-w-md mx-auto text-center">
      <div className="flex gap-x-5">
        {/* Logo Section */}
        <div>
          <div className="text-7xl font-extrabold text-[#ffffff] frank">
            BSD
          </div>
          <div className="text-lg font-semibold frank text-orange-500 tracking-wide">
            BuySide Digest
          </div>
        </div>

        {/* Text Section */}
        <div className="mt-4 text-[17px] font-semibold text-[#EAEFF3]">
          Unlock the Wisdom of the Markets One <br />
          <span className="text-orange-500 ">
            Quarterly Investor <br /> Letter
          </span>{" "}
          at a Time
          <br />
          <br />
          {/* Button Section */}
          <a
            href="https://www.buysidedigest.com/bsd/"
            className="mt-4 bg- border border-white transition-all duration-200 hover:bg-white hover:text-[#0D3E6F] text-white px-4 py-[6px] font-normal text-sm rounded"
          >
            Learn More
          </a>
        </div>
      </div>
    </div>
  );
};

export default HomeLAdBSD1;
