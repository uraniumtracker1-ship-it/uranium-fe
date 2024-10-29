import React from "react";
import HomeBoxTable from "./HomeBoxTable";
import HomeBoxIntraday from "./HomeBoxIntraday";
import HomeBoxPressRelease from "./HomeBoxPressRelease";

const HomeBoxSection = () => {
  return (
    <div className="pt-20 mt-10 bg-black1">
      {/* Container for the boxes */}
      <div className="flex flex-col md:flex-row justify-between w-[90%] md:w-[85%] mx-auto border-2 border-white/10 p-2 md:p-6 py-3 md:py-7 rounded-xl shadow-xl gap-6">
        {/* Each box with responsive width and margin adjustments */}
        <HomeBoxTable />
        <HomeBoxIntraday />
        <HomeBoxPressRelease />
      </div>
    </div>
  );
};

export default HomeBoxSection;
