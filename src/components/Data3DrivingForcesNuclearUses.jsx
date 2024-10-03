import React from "react";

const Data3DrivingForcesNuclearUses = () => {
  return (
    <div className="bg-zinc-800/2 border border-[#373535] rounded-lg shadow-md p-5 mt-14">
      <h1 className="font-bold text-white  text-lg lg:text-xl mt-4">4. Nuclear Uses Less Land</h1>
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
            <div className="w-20 h-4 bg-yellow-500 rounded-full"></div>
            <p className="ml-2 text-white/40 text-sm">
              Nuclear: 469 Square Miles
            </p>
          </div>
          <div className="flex items-center">
            <div className="w-20 h-4 bg-purple-500 rounded-full"></div>
            <p className="ml-2 text-white/40 text-sm">
              Natural Gas: 1,564 Square Miles
            </p>
          </div>
          <div className="flex items-center">
            <div className="w-20 h-4 bg-gray-500 rounded-full"></div>
            <p className="ml-2 text-white/40 text-sm">
              Coal: 23,456 Square Miles
            </p>
          </div>
          <div className="flex items-center">
            <div className="w-20 h-4 bg-blue-500 rounded-full"></div>
            <p className="ml-2 text-white/40 text-sm">
              Wind: 154,008 Square Miles
            </p>
          </div>
          <div className="flex items-center">
            <div className="w-20 h-4 bg-green-500 rounded-full"></div>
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
