// import React from "react";
// import {
//   FaLeaf,
//   FaWater,
//   FaSun,
//   FaWind,
//   FaFire,
//   // FaGasPump,
// } from "react-icons/fa"; // Importing icons from React Icons
// import { IoIosNuclear } from "react-icons/io";
// import { GiCoalWagon } from "react-icons/gi";
// import { FaOilWell } from "react-icons/fa6";

// const HomeNeedForCleanEnergy = () => {
//   const energyData = [
//     {
//       source: "Nuclear",
//       value: 3,
//       icon: <IoIosNuclear className="w-6 h-6 text-gray-400" />,
//     },
//     {
//       source: "Wind",
//       value: 4,
//       icon: <FaWind className="w-6 h-6 text-gray-400" />,
//     },
//     {
//       source: "Solar",
//       value: 5,
//       icon: <FaSun className="w-5 h-5 text-gray-400" />,
//     },
//     {
//       source: "Hydro",
//       value: 34,
//       icon: <FaWater className="w-6 h-6 text-gray-400" />,
//     },
//     {
//       source: "Biomass",
//       value: 154,
//       icon: <FaLeaf className="w-6 h-6 text-gray-400" />,
//     },
//     {
//       source: "Natural Gas",
//       value: 490,
//       icon: <FaFire className="w-6 h-6 text-gray-400" />,
//     },
//     {
//       source: "Oil",
//       value: 720,
//       icon: <FaOilWell className="w-5 h-5 text-gray-400" />,
//     },
//     {
//       source: "Coal",
//       value: 820,
//       icon: <GiCoalWagon className="w-5 h-5 text-gray-400" />,
//     },
//   ];

//   return (
//     <div className="w-full max-w-4xl bg-black1 text-gray-100 rounded-lg p-6">
//       <div className="p-3 rounded-lg mb-8">
//         <h2 className="text-lg font-semibold  frank">
//           Nuclear has the Lowest Full-Cycle Carbon Footprint
//         </h2>
//       </div>

//       <div className="space-y-5">
//         {energyData.map((item) => (
//           <div key={item.source} className="flex items-center">
//             <div className="w-28 text-sm text-gray-400 frank">
//               {item.source}
//             </div>
//             <div className="flex-1 flex items-center">
//               <div
//                 className="h-8 bg-emerald-700 frank"
//                 style={{
//                   width: `${(item.value / 820) * 100}%`,
//                 }}
//               />
//               <span className="text-sm text-gray-400 ml-3 mr-3 frank">
//                 {item.value}
//               </span>
//               {item.icon}
//             </div>
//           </div>
//         ))}
//       </div>

//       <div className="mt-6 text-sm text-gray-500 text-center frank">
//         CO₂ Equivalent Emissions per Gigawatt-Hour
//       </div>
//     </div>
//   );
// };

// export default HomeNeedForCleanEnergy;

import React from "react";
import { FaLeaf, FaWater, FaSun, FaWind, FaFire } from "react-icons/fa";
import { IoIosNuclear } from "react-icons/io";
import { GiCoalWagon } from "react-icons/gi";
import { FaOilWell } from "react-icons/fa6";

const HomeNeedForCleanEnergy = () => {
  const energyData = [
    {
      source: "Nuclear",
      value: 3,
      icon: <IoIosNuclear className="w-6 h-6 text-gray-400" />,
    },
    {
      source: "Wind",
      value: 4,
      icon: <FaWind className="w-6 h-6 text-gray-400" />,
    },
    {
      source: "Solar",
      value: 5,
      icon: <FaSun className="w-5 h-5 text-gray-400" />,
    },
    {
      source: "Hydro",
      value: 34,
      icon: <FaWater className="w-6 h-6 text-gray-400" />,
    },
    {
      source: "Biomass",
      value: 154,
      icon: <FaLeaf className="w-6 h-6 text-gray-400" />,
    },
    {
      source: "Natural Gas",
      value: 490,
      icon: <FaFire className="w-6 h-6 text-gray-400" />,
    },
    {
      source: "Oil",
      value: 720,
      icon: <FaOilWell className="w-5 h-5 text-gray-400" />,
    },
    {
      source: "Coal",
      value: 820,
      icon: <GiCoalWagon className="w-5 h-5 text-gray-400" />,
    },
  ];

  return (
    <div className="border border-[#373535] rounded-lg shadow-md p-7 px-7">
      <h1 className="font-bold text-white text-lg mt-3 frank">
        Nuclear has the Lowest Full-Cycle Carbon Footprint
      </h1>
      <p className="text-white/35 text-[14px] mt-2 frank">
        Nuclear energy produces the least CO₂ equivalent emissions versus other
        energy forms,helping solidify its place in global decarbonization goals.
      </p>

      <div className="space-y-5 mt-12">
        {energyData.map((item) => (
          <div key={item.source} className="flex items-center">
            <div className="w-28 text-sm text-gray-400 frank">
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

      <div className="mt-6 text-sm text-gray-500 text-center frank">
        CO₂ Equivalent Emissions per Gigawatt-Hour
      </div>
    </div>
  );
};

export default HomeNeedForCleanEnergy;
