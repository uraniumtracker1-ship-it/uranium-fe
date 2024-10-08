import React from "react";
import Data3DrivingForces from "./Data3DrivingForces";
import Data3SmallModularReactor from "./Data3SmallModularReactor";

const DataMiscelaneous = ({ nationsCommittingData }) => {
  return (
    <div
      id="miscelaneous"
      className="border-  border-white/10 pb- pt-8 rounded-md"
    >
      <h2 className="flex px-1 md:px-20 items-center text-[1rem] md:text-[1.6rem] frank mb-2 lg:mb-3 font-semibold text-white capitalize">
        <i className="ri-menu-4-fill text-lime1 mr-[7px]"></i>
        Miscelaneous
      </h2>
      <p className="text-white/90 px-1 md:px-20 text-[15px] md:text-[16.5px] leading-7 mt-4 font-light mb-3 md:mb-16">
        Uranium is crucial for sustainable energy, offering low CO2 emissions
        essential for global decarbonization. With many countries committing to
        net-zero emissions, nuclear power's importance grows. It boasts the
        lowest mortality rate per terawatt hour (TWh) and significantly reduces
        radioactivity after use. Moreover, uranium requires less land than solar
        and wind energy, making it a more efficient option.
      </p>

      {/* charts */}
      <div className="grid grid-cols-1 sm:grid-cols-1 gap-7">
        <div className="px-1 md:px-20 pb-10">
          <Data3DrivingForces nationsCommittingData={nationsCommittingData} />
        </div>
        <Data3SmallModularReactor />
      </div>
    </div>
  );
};

export default DataMiscelaneous;
