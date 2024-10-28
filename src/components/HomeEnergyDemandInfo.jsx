import React from "react";
import { VscDebugBreakpointLog } from "react-icons/vsc";

const EnergyDemandInfo = () => {
  return (
    <div className="text-white space-y-4">
      <h1 className="font-bold text-white text-lg mb-10 mt-8">
        Electricity Demand Estimated To Increase by 165% By 2050
      </h1>
      <ul className="space-y-5 text-white/60 font-light text-md">
        <li className="flex items-center">
          <VscDebugBreakpointLog className="text-lime2 mr-3 flex-shrink-0 w-4 h-4" />
          <span>
            Evolving energy systems require more electricity, which depends on
            critical materials.
          </span>
        </li>
        <li className="flex items-center">
          <VscDebugBreakpointLog className="text-lime2 mr-3 flex-shrink-0 w-4 h-4" />
          <span>
            <strong>Surging Energy Consumption in the East:</strong> Driven by
            urbanization and industrialization in developing countries.
          </span>
        </li>
        <li className="flex items-center">
          <VscDebugBreakpointLog className="text-lime2 mr-3 flex-shrink-0 w-4 h-4" />
          <span>
            <strong>Surging Energy Consumption in the West:</strong> Driven by
            AI, data centers, electrification, and reshoring.
          </span>
        </li>
        <li className="flex items-center">
          <VscDebugBreakpointLog className="text-lime2 mr-3 flex-shrink-0 w-4 h-4" />
          <span>
            <strong>The Global Energy Transition:</strong> Electricity
            generation, transmission, and storage increasingly depend on
            critical materials.
          </span>
        </li>
      </ul>
    </div>
  );
};

export default EnergyDemandInfo;
