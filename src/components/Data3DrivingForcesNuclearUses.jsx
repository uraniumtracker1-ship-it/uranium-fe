import React from "react";

const Data3DrivingForcesNuclearUses = () => {
  return (
    <div className=" border border-[#373535] rounded-lg shadow-md p-5 mt-10">
      <h1 className="font-bold text-white  text-lg lg:text-xl mt-4">
        4. Nuclear Uses Less Land
      </h1>
      <ul className="text-white/35 text-[14px] mt-1 list-disc pl-4">
        <li>
          Nuclear energy uses the least land relative to the amount of energy
          generated
        </li>
        <li>
          If solar and wind were to power the entire U.S., it would need an area
          the size of Texas
        </li>
      </ul>
      <p className="mt-1 font-light text-white/70 text-sm">
        source:{" "}
        <a
          target="_blank"
          className="text-white/50 hover:text-lime2 transition-all duration-200"
          href="https://www.washingtonpost.com/climate-environment/interactive/2023/renewable-energy-land-use-wind-solar/"
        >
          washingtonpost.com
        </a>
      </p>

      {/* Horizontal Bar Chart */}
      <div className="flex flex-col items-start justify-center p-7 mt-6 bg-black1  w-fit ">
        <h2 className="text-white text-[16px] capitalize">
          Nuclear has the lowest land footprint
        </h2>
        <h2 className="text-white/35 text-[14px] mt-1 mb-6">
          Square Miles to Power 2022 U.S. Electricity Consumption, 4.05 Trillion
          KWh
        </h2>
        <div className="flex flex-col space-y-4 justify-start">
          <div className="flex items-center">
            <div className="w-20 h-4 bg-[#1DA77C] rounded-full"></div>
            <p className="ml-2 text-white/40 text-sm">
              Nuclear: 469 Square Miles
            </p>
          </div>
          <div className="flex items-center">
            <div className="w-20 h-4 bg-[#20634e] rounded-full"></div>
            <p className="ml-2 text-white/40 text-sm">
              Natural Gas: 1,564 Square Miles
            </p>
          </div>
          <div className="flex items-center">
            <div className="w-20 h-4 bg-[#64cfad] rounded-full"></div>
            <p className="ml-2 text-white/40 text-sm">
              Coal: 23,456 Square Miles
            </p>
          </div>
          <div className="flex items-center">
            <div className="w-20 h-4 bg-[#104937] rounded-full"></div>
            <p className="ml-2 text-white/40 text-sm">
              Wind: 154,008 Square Miles
            </p>
          </div>
          <div className="flex items-center">
            <div className="w-20 h-4 bg-[#96c4b6] rounded-full"></div>
            <p className="ml-2 text-white/40 text-sm">
              Solar: 29,711 Square Miles
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Data3DrivingForcesNuclearUses;
