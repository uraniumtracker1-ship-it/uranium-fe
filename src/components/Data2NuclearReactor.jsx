// import React from "react";

// const Data2NuclearReactorTable = ({ data }) => {
//   const regions = Object.keys(data.regional_breakdown);

//   return (
//     <div className="bg-zinc-800/2 borde border-[#373535] rounded-lg shadow-md px-5 py-">
//       <table className="w-full mt-4 text-white/60 text-sm">
//         <thead>
//           <tr className="border-b border-white/30">
//             <th className="text-start border-b border-white/5 px-4 py-3 uppercase text-[13px]">Region</th>
//             <th className="text-start border-b border-white/5 px-4 py-3 uppercase text-[13px]">Operational</th>
//             <th className="text-start border-b border-white/5 px-4 py-3 uppercase text-[13px]">Under Construction</th>
//             <th className="text-start border-b border-white/5 px-4 py-3 uppercase text-[13px]">Planned</th>
//           </tr>
//         </thead>
//         <tbody>
//           {regions.map((region) => (
//             <tr key={region} className="border-b border-white/10">
//               <td className="text-start border-b border-white/5 px-4 py-3 text-[14px] text-white/60 font-light">{region.replace(/_/g, " ")}</td>
//               <td className="text-start border-b border-white/5 px-4 py-3 text-[14px] text-white/60 font-light">
//                 {data.regional_breakdown[region].operational}
//               </td>
//               <td className="text-start border-b border-white/5 px-4 py-3 text-[14px] text-white/60 font-light">
//                 {data.regional_breakdown[region].under_construction}
//               </td>
//               <td className="text-start border-b border-white/5 px-4 py-3 text-[14px] text-white/60 font-light">
//                 {data.regional_breakdown[region].planned}
//               </td>
//             </tr>
//           ))}
//         </tbody>
//       </table>

//       <h1 className="font-medium text-white text-lg lg:text-xl mt-10">
//         Nuclear Reactor by Region
//       </h1>
//       <p className="text-white/70 text-[15px] mt-2 font-light">
//         {data.title}. <br /> The table below shows the number of operational,
//         under-construction, and planned nuclear reactors across various regions.
//       </p>

//       <p className="mt-2 font-light text-white/70 text-sm">
//         source:{" "}
//         <a
//           target="_blank"
//           className="text-white/50 hover:text-lime2 transition-all duration-200"
//           href="https://world-nuclear.org/"
//         >
//           world-nuclear.org
//         </a>
//       </p>
//     </div>
//   );
// };

// export default Data2NuclearReactorTable;

import React from "react";

const Data2NuclearReactorTable = ({ data }) => {
  const regions = Object.keys(data.regional_breakdown);

  return (
    <div className="bg-zinc-800/2 border border-[#373535] rounded-lg shadow-md p-7 px-7 ">
      <div>
      <h1 className="font-medium text-white text-lg lg:text-xl">
        Nuclear Reactor by Region
      </h1>
      <p className="text-white/70 text-[15px] mt-2 font-light">
        {data.title}. <br /> The table below shows the number of operational,
        under-construction, and planned nuclear reactors across various regions.
      </p>

      <p className="mt-2 font-light text-white/70 text-sm">
        source:{" "}
        <a
          target="_blank"
          className="text-white/50 hover:text-lime2 transition-all duration-200"
          href="https://world-nuclear.org/"
        >
          world-nuclear.org
        </a>
      </p>
      </div>
      {/* Table scrollable on small screens */}
      <div className="mt-7 overflow-x-auto sm:overflow-x-hidden">
        <table className="w-full mt-4 text-white/60 text-sm min-w-[600px]">
          <thead>
            <tr className="border-b border-white/30">
              <th className="text-start border-b border-white/5 px-4 py-3 uppercase text-[13px]">
                Region
              </th>
              <th className="text-start border-b border-white/5 px-4 py-3 uppercase text-[13px]">
                Operational
              </th>
              <th className="text-start border-b border-white/5 px-4 py-3 uppercase text-[13px]">
                Under Construction
              </th>
              <th className="text-start border-b border-white/5 px-4 py-3 uppercase text-[13px]">
                Planned
              </th>
            </tr>
          </thead>
          <tbody>
            {regions.map((region) => (
              <tr key={region} className="border-b border-white/10">
                <td className="text-start border-b border-white/5 px-4 py-3 text-[14px] text-white/60 font-light">
                  {region.replace(/_/g, " ")}
                </td>
                <td className="text-start border-b border-white/5 px-4 py-3 text-[14px] text-white/60 font-light">
                  {data.regional_breakdown[region].operational}
                </td>
                <td className="text-start border-b border-white/5 px-4 py-3 text-[14px] text-white/60 font-light">
                  {data.regional_breakdown[region].under_construction}
                </td>
                <td className="text-start border-b border-white/5 px-4 py-3 text-[14px] text-white/60 font-light">
                  {data.regional_breakdown[region].planned}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      
    </div>
  );
};

export default Data2NuclearReactorTable;
