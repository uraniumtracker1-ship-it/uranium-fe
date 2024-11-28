import React, { useState } from "react";
import { FaPlus, FaTimes } from "react-icons/fa";

const smrData = {
  benefits: [
    {
      title: "Modularity",
      details: [
        "The term “modular” in the context of SMRs refers to the ability to fabricate major components of the nuclear steam supply system in a factory environment and ship to the point of use.  Even though current large nuclear power plants incorporate factory-fabricated components (or modules) into their designs, a substantial amount of field work is still required to assemble components into an operational power plant. SMRs are envisioned to require limited on-site preparation and substantially reduce the lengthy construction times that are typical of the larger units. SMRs provide simplicity of design, enhanced safety features, the economics and quality afforded by factory production, and more flexibility (financing, siting, sizing, and end-use applications) compared to larger nuclear power plants. Additional modules can be added incrementally as demand for energy increases.",
      ],
    },
    {
      title: "Lower Capital Investment",
      details: [
        "SMRs can reduce a nuclear plant owner’s capital investment due to the lower plant capital cost.  Modular components and factory fabrication can reduce construction costs and duration.",
      ],
    },
    {
      title: "Siting Flexibility",
      details: [
        "SMRs can provide power for applications where large plants are not needed or sites lack the infrastructure to support a large unit. This would include smaller electrical markets, isolated areas, smaller grids, sites with limited water and acreage, or unique industrial applications. SMRs are expected to be attractive options for the replacement or repowering of aging/retiring fossil plants, or to provide an option for complementing existing industrial processes or power plants with an energy source that does not emit greenhouse gases.  ",
      ],
    },
    {
      title: "Greater Efficiency",
      details: [
        "SMRs can be coupled with other energy sources, including renewables and fossil energy, to leverage resources and produce higher efficiencies and multiple energy end-products while increasing grid stability and security.  Some advanced SMR designs can produce a higher temperature process heat for either electricity generation or industrial applications.",
      ],
    },
    {
      title: "Safeguards & Security / Nonproliferation",
      details: [
        "SMR designs have the distinct advantage of factoring in current safeguards and security requirements. Facility protection systems, including barriers that can withstand design basis aircraft crash scenarios and other specific threats, are part of the engineering process being applied to new SMR design.  SMRs also provide safety and potential nonproliferation benefits to the United States and the wider international community.  Most SMRs will be built below grade for safety and security enhancements, addressing vulnerabilities to both sabotage and natural phenomena hazard scenarios. Some SMRs will be designed to operate for extended periods without refueling. These SMRs could be fabricated and fueled in a factory, sealed and transported to sites for power generation or process heat, and then returned to the factory for defueling at the end of the life cycle. This approach could help to minimize the transportation and handling of nuclear material.  Light water-based SMRs are expected to be fueled with low enriched uranium, i.e., approximately 5 percent U-235, similar to existing large nuclear power plants. The “security by design” concepts being applied to these technologies are expected to increase SMR resistance to theft and diversion of nuclear material. Also, reactor cores for these light water SMRs can be designed to burn plutonium as a mixed oxide (MOX) fuel. Further, SMRs based on non-light water reactor coolants could be more effective at dispositioning plutonium while minimizing the wastes requiring disposal.",
      ],
    },
    {
      title: "U.S. Industry, Manufacturing, And Job Growth",
      details: [
        "The case for SMR economic competitiveness is rooted in the concept that mass manufacture of modular parts and components will reduce the cost per kilowatt of electricity on par with current generating sources. There is both a domestic and international market for SMRs, and U.S. industry is well positioned to compete for these markets. DOE hopes that the development of standardized SMR designs will also result in an increased presence of U.S. companies in the global energy market. If a sufficient number of SMR units were ordered, it would provide the necessary incentive to develop the appropriate factory capacity to further grow domestic and international sales of SMR power plants. ",
      ],
    },
    {
      title: "Economic Development",
      details: [
        "SMR deployment to replace retiring electricity generation assets and meet growing generating needs would result in significant growth in domestic manufacturing, tax base, and high-paying factory, construction and operating jobs. A 2010[1] study  on economic and employment impacts of SMR deployment estimated that a prototypical 100 MWe SMR costing $500 million to manufacture and install would create nearly 7,000 jobs and generate $1.3 billion in sales, $404 million in earnings (payroll), and $35 million in indirect business taxes. The report examines these impacts for multiple SMR deployment rates, i.e., low (1-2 units/year), moderate (30 units/year), high (40 units/year), and disruptive (85 units/year). The study indicates significant economic impact would be realized by developing an SMR manufacturing enterprise at even moderate deployment levels.",
      ],
    },
  ],
};

// const BenefitCard = ({ benefit, isOpen, onClick }) => {
//   return (
//     <div className="bg-zinc-800/20 rounded-lg shadow- p-4">
//       <div
//         className="flex justify-between items-center cursor-pointer"
//         onClick={onClick}
//       >
//         <h2 className="text-[14px] md:text-[16px] font-semibold text-white">
//           {benefit.title}
//         </h2>
//         <button
//           className={`text-white font-semibold ${
//             isOpen ? "text-red-400" : "text-green-400"
//           }`}
//         >
//           {isOpen ? (
//             <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
//               <path d="M7 14l5-5 5 5z" />
//             </svg>
//           ) : (
//             <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
//               <path d="M7 10l5 5 5-5z" />
//             </svg>
//           )}
//         </button>
//       </div>
//       {isOpen && (
//         <div className="mt-2">
//           {benefit.details.map((detail, i) => (
//             <p key={i} className="text-white/70 font-light leading-relaxed">
//               {detail}
//             </p>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// };

// const Data6SMRCards = () => {
//   const [openIndex, setOpenIndex] = useState(null);

//   const handleToggle = (index) => {
//     // Toggle the accordion; if it's already open, close it
//     setOpenIndex(openIndex === index ? null : index);
//   };

//   return (
//     <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//       {smrData.benefits.map((benefit, index) => (
//         <BenefitCard
//           key={index}
//           benefit={benefit}
//           isOpen={openIndex === index}
//           onClick={() => handleToggle(index)}
//         />
//       ))}
//     </div>
//   );
// };

// export default Data6SMRCards;

// const BenefitCard = ({ benefit, isOpen, onClick }) => {
//   return (
//     <div className="bg-green/10 rounded-lg border border-date/10 p-4">
//       <div
//         className="flex justify-between items-center cursor-pointer"
//         onClick={onClick}
//       >
//         <h2 className="text-[14px] md:text-[16px] font-semibold text-black1/90">
//           {benefit.title}
//         </h2>
//         <button
//           className={`text-lightgray hover:text-black1/90 font-semibold transition-transform duration-300 ${
//             isOpen ? "rotate-30" : "rotate-0"
//           }`}
//         >
//           {isOpen ? (
//             <FaTimes className="opacity-100" />
//           ) : (
//             <FaPlus className=" opacity-100" />
//           )}
//         </button>
//       </div>
//       <div
//         className={`overflow-hidden transition-all duration-300 ease-in-out ${
//           isOpen ? "max-h-screen" : "max-h-0"
//         }`}
//       >
//         <div className="mt-2">
//           {benefit.details.map((detail, i) => (
//             <p key={i} className="text-date font-normal leading-relaxed">
//               {detail}
//             </p>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// };

// const Data6SMRCards = () => {
//   const [openIndex, setOpenIndex] = useState(null);

//   const handleToggle = (index) => {
//     // Toggle the accordion; if it's already open, close it
//     setOpenIndex(openIndex === index ? null : index);
//   };

//   return (
//     <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//       {smrData.benefits.map((benefit, index) => (
//         <BenefitCard
//           key={index}
//           benefit={benefit}
//           isOpen={openIndex === index}
//           onClick={() => handleToggle(index)}
//         />
//       ))}
//     </div>
//   );
// };

// export default Data6SMRCards;

const BenefitCard = ({ benefit, isOpen, onClick }) => {
  return (
    <div
      className={`bg-green/10 rounded-lg border border-date/10 p-4 transition-all duration-300 ease-in-out ${
        isOpen ? "h-auto" : "h-[60px]"
      }`}
    >
      <div
        className="flex justify-between items-center cursor-pointer"
        onClick={onClick}
      >
        <h2 className="text-[14px] md:text-[16px] font-semibold text-black1/90">
          {benefit.title}
        </h2>
        <button
          className={`text-lightgray hover:text-black1/90 font-semibold transition-transform duration-300 ${
            isOpen ? "rotate-30" : "rotate-0"
          }`}
        >
          {isOpen ? (
            <FaTimes className="opacity-100" />
          ) : (
            <FaPlus className=" opacity-100" />
          )}
        </button>
      </div>
      {isOpen && (
        <div className="mt-2">
          {benefit.details.map((detail, i) => (
            <p key={i} className="text-lightgray font-normal leading-relaxed">
              {detail}
            </p>
          ))}
        </div>
      )}
    </div>
  );
};

const Data6SMRCards = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const handleToggle = (index) => {
    // Toggle the accordion; if it's already open, close it
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {smrData.benefits.map((benefit, index) => (
        <BenefitCard
          key={index}
          benefit={benefit}
          isOpen={openIndex === index}
          onClick={() => handleToggle(index)}
        />
      ))}
    </div>
  );
};

export default Data6SMRCards;
