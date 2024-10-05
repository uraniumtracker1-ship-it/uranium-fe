import React from "react";
import Data3DrivingForces from "./Data3DrivingForces";
import Data3SmallModularReactor from "./Data3SmallModularReactor";

const DataMiscelaneous = ({ nationsCommittingData }) => {
  return (
    <div
      id="miscelaneous"
      className="border-b border-white/10 pb-20 pt-8 rounded-md"
    >
      <h2 className="flex items-center text-[1rem] md:text-[1.4rem] frank mb-2 lg:mb-3 font-medium text-white capitalize">
        <i className="ri-menu-4-fill text-lime1 text-bold text-xl mr-2"></i>
        Miscelaneous
      </h2>
      <p className="text-white/40 text-[16px] mt-2 font-light mb-3 md:mb-12">
        Uranium is crucial for sustainable energy, offering low CO2 emissions
        essential for global decarbonization. With many countries committing to
        net-zero emissions, nuclear power's importance grows. It boasts the
        lowest mortality rate per terawatt hour (TWh) and significantly reduces
        radioactivity after use. Moreover, uranium requires less land than solar
        and wind energy, making it a more efficient option. Innovations such as
        small modular reactors (SMRs) enhance its scalability and flexibility,
        solidifying its role in the future energy landscape.
      </p>

      {/* charts */}
      <div className="grid grid-cols-1 sm:grid-cols-1 gap-7">
        <Data3DrivingForces nationsCommittingData={nationsCommittingData} />
        <Data3SmallModularReactor />
      </div>
    </div>
  );
};

export default DataMiscelaneous;
