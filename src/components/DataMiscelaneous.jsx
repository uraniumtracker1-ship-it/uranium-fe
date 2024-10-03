import React from "react";
import Data3DrivingForces from "./Data3DrivingForces";
import Data3SmallModularReactor from "./Data3SmallModularReactor";

const DataMiscelaneous = ({ nationsCommittingData }) => {
  return (
    <div id="miscelaneous" className="border-b border-white/10 pb-20 pt-8 rounded-md">
      <h2 className="flex items-center text-[1rem] md:text-[1.4rem] ml-[-7px] frank mb-6 lg:mb-12 font-medium text-white capitalize">
        <i className="ri-menu-4-fill text-lime1 text-bold text-xl mr-2"></i>
        Miscelaneous
      </h2>

      {/* charts */}
      <div className="grid grid-cols-1 sm:grid-cols-1 gap-7">
        <Data3DrivingForces nationsCommittingData={nationsCommittingData} />
        <Data3SmallModularReactor />
      </div>
    </div>
  );
};

export default DataMiscelaneous;
