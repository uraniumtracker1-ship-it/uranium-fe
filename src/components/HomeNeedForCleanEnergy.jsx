import React, { useState } from "react";
import { FaLeaf, FaWater, FaSun, FaWind, FaFire } from "react-icons/fa";
import { IoIosNuclear } from "react-icons/io";
import { GiCoalWagon } from "react-icons/gi";
import { FaOilWell } from "react-icons/fa6";

const HomeNeedForCleanEnergy = () => {
  const [isExpanded, setIsExpanded] = useState(false);

  const energyData = [
    {
      source: "Nuclear",
      value: 3,
      icon: <IoIosNuclear className="w-4 h-4 text-white/25" />,
    },
    {
      source: "Wind",
      value: 4,
      icon: <FaWind className="w-4 h-4 text-white/25" />,
    },
    {
      source: "Solar",
      value: 5,
      icon: <FaSun className="w-4 h-4 text-white/25" />,
    },
    {
      source: "Hydro",
      value: 34,
      icon: <FaWater className="w-4 h-4 text-white/25" />,
    },
    {
      source: "Biomass",
      value: 154,
      icon: <FaLeaf className="w-4 h-4 text-white/25" />,
    },
    {
      source: "Natural Gas",
      value: 490,
      icon: <FaFire className="w-4 h-4 text-white/25" />,
    },
    {
      source: "Oil",
      value: 720,
      icon: <FaOilWell className="w-4 h-4 text-white/25" />,
    },
    {
      source: "Coal",
      value: 820,
      icon: <GiCoalWagon className="w-4 h-4 text-white/25" />,
    },
  ];

  const toggleContent = () => {
    setIsExpanded((prev) => !prev);
  };

  return (
    <div className="rounded-lg shadow-md pt-5 pb-[12px] p-1 md:px-5">
      <div className="space-y-[18px] mt-3">
        {energyData.map((item) => (
          <div key={item.source} className="flex items-center">
            <div className="w-28 text-[13px] text-white/40 frank">
              {item.source}
            </div>
            <div className="flex-1 flex items-center">
              <div
                className="h-5 bg-[#19A378]"
                style={{
                  width: `${(item.value / 820) * 100}%`,
                }}
              />
              <span className="text-sm text-gray-400 ml-3 mr-3 frank">
                {item.value}
              </span>
              {item.icon}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-[59px]">
        <h2 className="text-[19px] font-bold text-white mb-4">
          02. The Need for Clean Energy
        </h2>
        {/* Conditionally render the additional content */}
        {isExpanded && (
          <div>
            <h1 className="font-bold text-white text-lg frank">
              Nuclear has the Lowest Full-Cycle Carbon Footprint
            </h1>
            <p className="text-white/50 font-light text-md mt-3">
              Nuclear energy produces the least CO₂ equivalent emissions versus
              other energy forms, helping solidify its place in global
              decarbonization goals.
            </p>
          </div>
        )}

        {/* Toggle button */}
        <button
          onClick={toggleContent}
          className="text-lime2 text-[14px] font-light -mt-[3px]"
        >
          {isExpanded ? "read less" : "read more"}
        </button>
      </div>
    </div>
  );
};

export default HomeNeedForCleanEnergy;
