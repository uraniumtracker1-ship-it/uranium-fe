// import React from "react";
// import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
// import { FaGasPump } from "react-icons/fa";
// import {
//   faLeaf,
//   faWater,
//   faWind,
//   faSun,
//   faFire,
//   faAtom,
// } from "@fortawesome/free-solid-svg-icons";

// const Data2PrimaryEnergyConsumption = () => {
//   return (
//     <div className=" px-6 md:px-20 rounded-sm w-full mt-16 py-10 frank">
//       <h2 className="font-bold frank text-white text-start text-[16px] md:text-[25px] mt-3 py-1 w-fit mb-10">
//         U.S. Primary Energy Consumption By Source, 2022
//       </h2>
//       <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
//         <div className="bg-zinc-800/20 p-6 rounded-sm">
//           <div className="flex items-start">
//             <FontAwesomeIcon
//               icon={faLeaf}
//               className="text-lime1 mt-[3px] text-[23px] mr-4"
//               size="2x"
//             />
//             <div>
//               <h3 className="text-lime1 font-bold text-[19px] -mb-[2px]">
//                 Biomass
//               </h3>
//               <p className="text-[15px] md:text-[19px] mt-1 font-semibold text-white/50 lato">
//                 4.9%
//               </p>
//               <p className="text-white/60 font-light text-[12px] md:text-[13px] mt-[1px]">
//                 renewable heating, electricity, transportation
//               </p>
//             </div>
//           </div>
//         </div>
//         <div className="bg-zinc-800/20 p-6 rounded-sm">
//           <div className="flex items-start">
//             <FaGasPump
//               icon={FaGasPump}
//               className="text-lime1 mt-[3px] text-[23px] mr-4"
//               // size="2x"
//             />
//             <div>
//               <h3 className="text-lime1 font-bold text-[19px] -mb-[2px]">
//                 Petroleum
//               </h3>
//               <p className="text-[15px] md:text-[19px] mt-1 font-semibold text-white/50 lato">
//                 35.7%
//               </p>
//               <p className="text-white/60 font-light text-[12px] md:text-[13px] mt-[1px]">
//                 nonrenewable transportation, manufacturing, electricity
//               </p>
//             </div>
//           </div>
//         </div>
//         <div className="bg-zinc-800/20 p-6 rounded-sm">
//           <div className="flex items-start">
//             <FontAwesomeIcon
//               icon={faWater}
//               className="text-lime1 mt-[3px] text-[23px] mr-4"
//               // size="2x"
//             />
//             <div>
//               <h3 className="text-lime1 font-bold text-[19px] -mb-[2px]">
//                 Hydropower
//               </h3>
//               <p className="text-[15px] md:text-[19px] mt-1 font-semibold text-white/50 lato">
//                 2.3%
//               </p>
//               <p className="text-white/60 font-light text-[12px] md:text-[13px] mt-[1px]">
//                 renewable electricity
//               </p>
//             </div>
//           </div>
//         </div>
//         <div className="bg-zinc-800/20 p-6 rounded-sm">
//           <div className="flex items-start">
//             <FontAwesomeIcon
//               icon={faSun}
//               className="text-lime1 mt-[3px] text-[23px] mr-4"
//               size="2x"
//             />
//             <div>
//               <h3 className="text-lime1 font-bold text-[19px] -mb-[2px]">
//                 Natural gas
//               </h3>
//               <p className="text-[15px] md:text-[19px] mt-1 font-semibold text-white/50 lato">
//                 33.3%
//               </p>
//               <p className="text-white/60 font-light text-[12px] md:text-[13px] mt-[1px]">
//                 nonrenewable heating, manufacturing, electricity, transportation
//               </p>
//             </div>
//           </div>
//         </div>
//         <div className="bg-zinc-800/20 p-6 rounded-sm">
//           <div className="flex items-start">
//             <FontAwesomeIcon
//               icon={faWind}
//               className="text-lime1 mt-[3px] text-[23px] mr-4"
//               size="2x"
//             />
//             <div>
//               <h3 className="text-lime1 font-bold text-[19px] -mb-[2px]">
//                 Wind
//               </h3>
//               <p className="text-[15px] md:text-[19px] mt-1 font-semibold text-white/50 lato">
//                 3.8%
//               </p>
//               <p className="text-white/60 font-light text-[12px] md:text-[13px] mt-[1px]">
//                 renewable electricity
//               </p>
//             </div>
//           </div>
//         </div>
//         <div className="bg-zinc-800/20 p-6 rounded-sm">
//           <div className="flex items-start">
//             <FontAwesomeIcon
//               icon={faLeaf}
//               className="text-lime1 mt-[3px] text-[23px] mr-4"
//               size="2x"
//             />
//             <div>
//               <h3 className="text-lime1 font-bold text-[19px] -mb-[2px]">
//                 Coal
//               </h3>
//               <p className="text-[15px] md:text-[19px] mt-1 font-semibold text-white/50 lato">
//                 9.8%
//               </p>
//               <p className="text-white/60 font-light text-[12px] md:text-[13px] mt-[1px]">
//                 nonrenewable electricity, manufacturing
//               </p>
//             </div>
//           </div>
//         </div>
//         <div className="bg-zinc-800/20 p-6 rounded-sm">
//           <div className="flex items-start">
//             <FontAwesomeIcon
//               icon={faSun}
//               className="text-lime1 mt-[3px] text-[23px] mr-4"
//               size="2x"
//             />
//             <div>
//               <h3 className="text-lime1 font-bold text-[19px] -mb-[2px]">
//                 Solar
//               </h3>
//               <p className="text-[15px] md:text-[19px] mt-1 font-semibold text-white/50 lato">
//                 1.9%
//               </p>
//               <p className="text-white/60 font-light text-[12px] md:text-[13px] mt-[1px]">
//                 renewable heating, electricity
//               </p>
//             </div>
//           </div>
//         </div>
//         <div className="bg-zinc-800/20 p-6 rounded-sm">
//           <div className="flex items-start">
//             <FontAwesomeIcon
//               icon={faFire}
//               className="text-lime1 mt-[3px] text-[23px] mr-4"
//               size="2x"
//             />
//             <div>
//               <h3 className="text-lime1 font-bold text-[19px] -mb-[2px]">
//                 Nuclear (from uranium)
//               </h3>
//               <p className="text-[15px] md:text-[19px] mt-1 font-semibold text-white/50 lato">
//                 8.0%
//               </p>
//               <p className="text-white/60 font-light text-[12px] md:text-[13px] mt-[1px]">
//                 nonrenewable electricity
//               </p>
//             </div>
//           </div>
//         </div>
//         <div className="bg-zinc-800/20 p-6 rounded-sm">
//           <div className="flex items-start">
//             <FontAwesomeIcon
//               icon={faLeaf}
//               className="text-lime1 mt-[3px] text-[23px] mr-4"
//               size="2x"
//             />
//             <div>
//               <h3 className="text-lime1 font-bold text-[19px] -mb-[2px]">
//                 Geothermal
//               </h3>
//               <p className="text-[15px] md:text-[19px] mt-1 font-semibold text-white/50 lato">
//                 0.2%
//               </p>
//               <p className="text-white/60 font-light text-[12px] md:text-[13px] mt-[1px]">
//                 renewable heating, electricity
//               </p>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Data2PrimaryEnergyConsumption;

import React from "react";
import {
  FaLeaf,
  FaWater,
  FaSun,
  FaWind,
  FaFire,
  FaGasPump,
} from "react-icons/fa"; // Importing icons from React Icons
import { IoIosNuclear } from "react-icons/io";
import { GiCoalWagon } from "react-icons/gi";
import { MdEnergySavingsLeaf } from "react-icons/md";
const Data2PrimaryEnergyConsumption = () => {
  return (
    <div className="px-6 md:px-20 rounded-sm w-full mt-16 py-10 frank">
      <h2 className="font-bold frank text-white text-start text-[16px] md:text-[25px] mt-3 py-1 w-fit mb-10">
        U.S. Primary Energy Consumption By Source, 2022
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
        {/* Biomass */}
        <div className="bg-zinc-800/20 p-6 rounded-sm">
          <div className="flex items-start">
            <FaLeaf className="text-lime1 mt-[3px] text-[23px] mr-4" />
            <div>
              <h3 className="text-lime1 font-bold text-[19px] -mb-[2px]">
                Biomass
              </h3>
              <p className="text-[15px] md:text-[19px] mt-1 font-semibold text-white/50 lato">
                4.9%
              </p>
              <p className="text-white/60 font-light text-[12px] md:text-[13px] mt-[1px]">
                renewable heating, electricity, transportation
              </p>
            </div>
          </div>
        </div>

        {/* Petroleum */}
        <div className="bg-zinc-800/20 p-6 rounded-sm">
          <div className="flex items-start">
            <FaGasPump className="text-lime1 mt-[3px] text-[23px] mr-4" />
            <div>
              <h3 className="text-lime1 font-bold text-[19px] -mb-[2px]">
                Petroleum
              </h3>
              <p className="text-[15px] md:text-[19px] mt-1 font-semibold text-white/50 lato">
                35.7%
              </p>
              <p className="text-white/60 font-light text-[12px] md:text-[13px] mt-[1px]">
                nonrenewable transportation, manufacturing, electricity
              </p>
            </div>
          </div>
        </div>

        {/* Hydropower */}
        <div className="bg-zinc-800/20 p-6 rounded-sm">
          <div className="flex items-start">
            <FaWater className="text-lime1 mt-[3px] text-[23px] mr-4" />
            <div>
              <h3 className="text-lime1 font-bold text-[19px] -mb-[2px]">
                Hydropower
              </h3>
              <p className="text-[15px] md:text-[19px] mt-1 font-semibold text-white/50 lato">
                2.3%
              </p>
              <p className="text-white/60 font-light text-[12px] md:text-[13px] mt-[1px]">
                renewable electricity
              </p>
            </div>
          </div>
        </div>

        {/* Natural Gas */}
        <div className="bg-zinc-800/20 p-6 rounded-sm">
          <div className="flex items-start">
            <FaFire className="text-lime1 mt-[3px] text-[23px] mr-4" />
            <div>
              <h3 className="text-lime1 font-bold text-[19px] -mb-[2px]">
                Natural gas
              </h3>
              <p className="text-[15px] md:text-[19px] mt-1 font-semibold text-white/50 lato">
                33.3%
              </p>
              <p className="text-white/60 font-light text-[12px] md:text-[13px] mt-[1px]">
                nonrenewable heating, manufacturing, electricity, transportation
              </p>
            </div>
          </div>
        </div>

        {/* Wind */}
        <div className="bg-zinc-800/20 p-6 rounded-sm">
          <div className="flex items-start">
            <FaWind className="text-lime1 mt-[3px] text-[23px] mr-4" />
            <div>
              <h3 className="text-lime1 font-bold text-[19px] -mb-[2px]">
                Wind
              </h3>
              <p className="text-[15px] md:text-[19px] mt-1 font-semibold text-white/50 lato">
                3.8%
              </p>
              <p className="text-white/60 font-light text-[12px] md:text-[13px] mt-[1px]">
                renewable electricity
              </p>
            </div>
          </div>
        </div>

        {/* Coal */}
        <div className="bg-zinc-800/20 p-6 rounded-sm">
          <div className="flex items-start">
            <GiCoalWagon className="text-lime1 mt-[3px] text-[23px] mr-4" />
            <div>
              <h3 className="text-lime1 font-bold text-[19px] -mb-[2px]">
                Coal
              </h3>
              <p className="text-[15px] md:text-[19px] mt-1 font-semibold text-white/50 lato">
                9.8%
              </p>
              <p className="text-white/60 font-light text-[12px] md:text-[13px] mt-[1px]">
                nonrenewable electricity, manufacturing
              </p>
            </div>
          </div>
        </div>

        {/* Solar */}
        <div className="bg-zinc-800/20 p-6 rounded-sm">
          <div className="flex items-start">
            <FaSun className="text-lime1 mt-[3px] text-[23px] mr-4" />
            <div>
              <h3 className="text-lime1 font-bold text-[19px] -mb-[2px]">
                Solar
              </h3>
              <p className="text-[15px] md:text-[19px] mt-1 font-semibold text-white/50 lato">
                1.9%
              </p>
              <p className="text-white/60 font-light text-[12px] md:text-[13px] mt-[1px]">
                renewable heating, electricity
              </p>
            </div>
          </div>
        </div>

        {/* Nuclear */}
        <div className="bg-zinc-800/20 p-6 rounded-sm">
          <div className="flex items-start">
            <IoIosNuclear className="text-lime1 mt-[3px] text-[23px] mr-4" />
            <div>
              <h3 className="text-lime1 font-bold text-[19px] -mb-[2px]">
                Nuclear (from uranium)
              </h3>
              <p className="text-[15px] md:text-[19px] mt-1 font-semibold text-white/50 lato">
                8.0%
              </p>
              <p className="text-white/60 font-light text-[12px] md:text-[13px] mt-[1px]">
                nonrenewable electricity
              </p>
            </div>
          </div>
        </div>

        {/* Geothermal */}
        <div className="bg-zinc-800/20 p-6 rounded-sm">
          <div className="flex items-start">
            <MdEnergySavingsLeaf className="text-lime1 mt-[3px] text-[23px] mr-4" />
            <div>
              <h3 className="text-lime1 font-bold text-[19px] -mb-[2px]">
                Geothermal
              </h3>
              <p className="text-[15px] md:text-[19px] mt-1 font-semibold text-white/50 lato">
                0.2%
              </p>
              <p className="text-white/60 font-light text-[12px] md:text-[13px] mt-[1px]">
                renewable heating, electricity
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Data2PrimaryEnergyConsumption;
