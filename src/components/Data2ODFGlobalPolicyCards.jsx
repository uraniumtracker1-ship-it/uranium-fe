// import React, { useState } from "react";
// import { FaPlus, FaTimes } from "react-icons/fa";

// const Data2ODFGlobalPolicyCards = ({ data }) => {
//   return (
//     <div className="rounded-md w-full">
//       <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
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
//     <div className="bg-white rounded-lg border border-date/10 p-4">
//       <div
//         className="flex justify-between items-center cursor-pointer"
//         onClick={() => setIsOpen(!isOpen)}
//       >
//         <h2 className="text-[16px] font-bold text-lightgray">
//           {regionData.region}
//         </h2>
//         <div className="relative">
//           <button
//             className={`text-date hover:text-lightgray font-semibold transition-transform duration-300 ${
//               isOpen ? "rotate-30" : "rotate-0"
//             }`}
//           >
//             {isOpen ? (
//               <FaTimes className="opacity-100" />
//             ) : (
//               <FaPlus className="opacity-100" />
//             )}
//           </button>
//         </div>
//       </div>
//       <div
//         className={`overflow-hidden transition-all duration-300 ease-in-out ${
//           isOpen ? "max-h-screen" : "max-h-0"
//         }`}
//       >
//         <ul className="list-disc list-inside text-date mt-2">
//           {regionData.initiatives.map((initiative, i) => (
//             <li key={i} className="mb-1">
//               {initiative}
//             </li>
//           ))}
//         </ul>
//       </div>
//     </div>
//   );
// };

// export default Data2ODFGlobalPolicyCards;

import React, { useState } from "react";
import { FaPlus, FaTimes } from "react-icons/fa";

const PolicyCards = ({ data }) => {
  return (
    <div className="rounded-md grid grid-cols-1 md:grid-cols-1 gap-4">
      {data.nuclearPolicyChart.regions.map((regionData, index) => (
        <PolicyCard key={index} regionData={regionData} />
      ))}
    </div>
  );
};

const PolicyCard = ({ regionData }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div
      className={`bg-white rounded-lg border border-date/10 p-3 transition-all duration-300 ease-in-out ${
        isOpen ? "h-auto" : "h-[48px]"
      }`}
    >
      <div
        className="flex justify-between items-center cursor-pointer"
        onClick={() => setIsOpen(!isOpen)}
      >
        <h2 className="text-[15px] font-bold text-lightgray">
          {regionData.region}
        </h2>
        <div className="relative">
          <button
            className={`text-date hover:text-lightgray font-semibold transition-transform duration-300 ${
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
          isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <ul className="list-disc list-inside text-date mt-2">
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

export default PolicyCards;
