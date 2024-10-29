import React, { useState } from "react";
import { VscDebugBreakpointLog } from "react-icons/vsc";

const EnergyDemandInfo = () => {
  // State to handle visibility of the content
  const [isExpanded, setIsExpanded] = useState(false);

  // Toggle function
  const toggleContent = () => {
    setIsExpanded((prev) => !prev);
  };

  return (
    <div className="text-white space-y-2 pb-[14px]">
      <h2 className="text-[19px] font-bold text-white mb-2">
        01. Rising Worldwide Power and Electricity Demand
      </h2>

      {/* Content that should expand or collapse */}
      {isExpanded && (
        <div>
          <h1 className="font-bold text-white text-lg mt-2">
            Electricity Demand Estimated To Increase by 165% By 2050
          </h1>

          <ul className="space-y-5 text-white/50 font-light text-md mt-3">
            <li className="flex items-center">
              <VscDebugBreakpointLog className="text-lime2 mr-3 flex-shrink-0 w-4 h-4" />
              <span>
                Evolving energy systems require more electricity, which depends
                on critical materials.
              </span>
            </li>
            <li className="flex items-center">
              <VscDebugBreakpointLog className="text-lime2 mr-3 flex-shrink-0 w-4 h-4" />
              <span>
                <strong>Surging Energy Consumption in the East:</strong> Driven
                by urbanization and industrialization in developing countries.
              </span>
            </li>
            <li className="flex items-center">
              <VscDebugBreakpointLog className="text-lime2 mr-3 flex-shrink-0 w-4 h-4" />
              <span>
                <strong>Surging Energy Consumption in the West:</strong> Driven
                by AI, data centers, electrification, and reshoring.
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
      )}

      {/* Toggle button */}
      <button
        onClick={toggleContent}
        className="text-lime2 text-[14px] font-light -mt-[10px]"
      >
        {isExpanded ? "read less" : "read more"}
      </button>
    </div>
  );
};

export default EnergyDemandInfo;
