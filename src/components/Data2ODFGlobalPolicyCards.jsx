// import React, { useState } from "react";
// import { TiArrowSortedDown } from "react-icons/ti";
// import { TiArrowSortedUp } from "react-icons/ti";

// const Data2ODFGlobalPolicyCards = ({ data }) => {
//   return (
//     <div className=" rounded-md w-full ">
//       <div className="mt-  grid grid-cols-1 md:grid-cols-2 gap-4">
//         {data.nuclearPolicyChart.regions.map((regionData, index) => (
//           <PolicyCard key={index} regionData={regionData} />
//         ))}
//       </div>
//     </div>
//   );
// };

// const PolicyCard = ({ regionData }) => {
//   const [isOpen, setIsOpen] = useState(false);

//   return (
//     <div className="bg-zinc-800/20 rounded-lg shadow-lg p-4">
//       <div
//         className="flex justify-between items-center cursor-pointer"
//         onClick={() => setIsOpen(!isOpen)}
//       >
//         <h2 className="text-[16px] font-bold text-white">
//           {regionData.region}
//         </h2>
//         <button
//           className={`text-white font-semibold ${
//             isOpen ? "text-red-400" : "text-green-400"
//           }`}
//         >
//           {isOpen ? <TiArrowSortedUp /> : <TiArrowSortedDown />}
//         </button>
//       </div>
//       {isOpen && (
//         <ul className=" list-disc list-inside text-white/70 mt-2">
//           {regionData.initiatives.map((initiative, i) => (
//             <li key={i} className="mb-1">
//               {initiative}
//             </li>
//           ))}
//         </ul>
//       )}
//     </div>
//   );
// };

// export default Data2ODFGlobalPolicyCards;
import React, { useState } from "react";
import { FaPlus, FaTimes } from "react-icons/fa";

const Data2ODFGlobalPolicyCards = ({ data }) => {
  return (
    <div className="rounded-md w-full">
      <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
        {data.nuclearPolicyChart.regions.map((regionData, index) => (
          <PolicyCard key={index} regionData={regionData} />
        ))}
      </div>
    </div>
  );
};

const PolicyCard = ({ regionData }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="bg-zinc-800/20 rounded-lg shadow-lg p-4">
      <div
        className="flex justify-between items-center cursor-pointer"
        onClick={() => setIsOpen(!isOpen)}
      >
        <h2 className="text-[16px] font-bold text-white">
          {regionData.region}
        </h2>
        <div className="relative">
          <button
            className={`text-white font-semibold transition-transform duration-300 ${
              isOpen ? "rotate-30" : "rotate-0"
            }`}
          >
            {isOpen ? (
              <FaTimes className="opacity-100" />
            ) : (
              <FaPlus className="opacity-100" />
            )}
          </button>
        </div>
      </div>
      <div
        className={`overflow-hidden transition-all duration-300 ease-in-out ${
          isOpen ? "max-h-screen" : "max-h-0"
        }`}
      >
        <ul className="list-disc list-inside text-white/70 mt-2">
          {regionData.initiatives.map((initiative, i) => (
            <li key={i} className="mb-1">
              {initiative}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Data2ODFGlobalPolicyCards;
