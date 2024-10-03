import React from "react";
import Data3DrivingForces from "./Data3DrivingForces";
import Data3SmallModularReactor from "./Data3SmallModularReactor";

const DataMiscelaneous = ({ nationsCommittingData }) => {
  return (
    <div id="miscelaneous" className="border-b border-white/10 pb-20 pt-8 rounded-md">
      <h2 className="flex items-center text-[1rem] md:text-[1.4rem] frank mb-2 lg:mb-3 font-medium text-white capitalize">
        <i className="ri-menu-4-fill text-lime1 text-bold text-xl mr-2"></i>
        Miscelaneous
      </h2>
      <p className="text-white/40 text-[16px] mt-2 font-light mb-3 md:mb-12">
        Lorem, ipsum dolor sit amet consectetur adipisicing elit. Molestias
        expedita id accusantium quos, repellendus, adipisci quibusdam quo vero,
        reiciendis suscipit temporibus eos officia odit harum repellat maxime
        nam possimus consectetur. Lorem ipsum dolor sit amet consectetur adipisicing elit. Laboriosam dignissimos inventore porro beatae at saepe nihil, magni error sint aspernatur consectetur odit aliquam, animi incidunt. Quam eum iusto iure alias?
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
