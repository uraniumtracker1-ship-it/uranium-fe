// import { data } from "../nuclear_generation_by_country";

// const Data5SupplyNuclearGenerationCountry = () => {
//   return (
//     <div className="overflow-x-auto py-10 w-full px-6 md:px-20">
//       {/* Heading */}
//       <h1 className="flex frank items-center text-[1rem] md:text-[1.3rem] font-bold text-black1/80 capitalize">
//         Nuclear Generation By Country
//       </h1>

//       <div className="overflow-x-auto bg-zinc-800/2 border border-date/20 p-6 rounded-lg mt-7">
//         <table className="min-w-full border-collapse text-start border-b border-date/10">
//           <thead className=" border-b border-date/20">
//             <tr>
//               <th className="text-start border-b border-date.10 px-4 py-[13.5px] whitespace-nowrap uppercase text-[13px]">
//                 Country
//               </th>
//               <th className="text-start border-b border-date.10 px-4 py-[13.5px] whitespace-nowrap uppercase text-[13px]">
//                 2022 Share (%)
//               </th>
//               <th className="text-start border-b border-date.10 px-4 py-[13.5px] whitespace-nowrap uppercase text-[13px]">
//                 2023 Share (%)
//               </th>
//               <th className="text-start border-b border-date.10 px-4 py-[13.5px] whitespace-nowrap uppercase text-[13px]">
//                 2022 Production (B kWh)
//               </th>
//               <th className="text-start border-b border-date.10 px-4 py-[13.5px] whitespace-nowrap uppercase text-[13px]">
//                 2023 Production (B kWh)
//               </th>
//             </tr>
//           </thead>
//           <tbody className="bg-bg text-date font-normal">
//             {data.nuclear_data.map((countryData, index) => (
//               <tr
//                 key={index}
//                 className={` border-b border-date/20 text-[13px] ${
//                   index % 2 === 0 ? "bg-green/10" : "bg-white"
//                 }`}
//               >
//                 <td className="px-4 py-[13.5px] whitespace-nowrap text-black1/90">{countryData.country}</td>
//                 <td className="px-4 py-[13.5px] whitespace-nowrap">
//                   {countryData.nuclear_share_percentage[2022] || "N/A"}
//                 </td>
//                 <td className="px-4 py-[13.5px] whitespace-nowrap">
//                   {countryData.nuclear_share_percentage[2023] || "N/A"}
//                 </td>
//                 <td className="px-4 py-[13.5px] whitespace-nowrap">
//                   {countryData.nuclear_production_billion_kwh[2022] || "N/A"}
//                 </td>
//                 <td className="px-4 py-[13.5px] whitespace-nowrap">
//                   {countryData.nuclear_production_billion_kwh[2023] || "N/A"}
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// };

// export default Data5SupplyNuclearGenerationCountry;

// import { data } from "../nuclear_generation_by_country";

// const Data5SupplyNuclearGenerationCountry = () => {
//   return (
//     <div className="overflow-x-auto py-10 w-full px-6 md:px-20">
//       {/* Heading */}
//       <h1 className="flex frank items-center text-[1rem] md:text-[1.3rem] font-bold text-black1/80 capitalize">
//         Nuclear Generation By Country
//       </h1>

//       <div className="overflow-x-auto bg-zinc-800/2 border border-date/20 p-6 rounded-lg mt-7">
//         <table className="min-w-full border-collapse text-start border-b border-date/10">
//           <thead>
//             {/* Main Headers */}
//             <tr>
//               <th
//                 rowSpan={2}
//                 className="border-b border-date/20 border-r px-4 py-[13.5px] text-left uppercase text-[13px]"
//               >
//                 Country
//               </th>
//               <th
//                 colSpan={11}
//                 className="border-b border-date/20 border-r  px-4 py-[13.5px] text-left uppercase text-[13px]"
//               >
//                 Nuclear Share of Electricity (%)
//               </th>
//               <th
//                 colSpan={2}
//                 className="border-b border-date/20 px-4 py-[13.5px] text-left uppercase text-[13px]"
//               >
//                 Nuclear Electricity Production (Billion kWh)
//               </th>
//             </tr>
//             {/* Year Sub-Headers */}
//             <tr>
//               {Object.keys(data.nuclear_data[0].nuclear_share_percentage).map(
//                 (year, index, array) => (
//                   <th
//                     key={year}
//                     className={`border-b border-date/20 px-4 py-[13.5px] text-center uppercase text-[13px] ${
//                       index === array.length - 1
//                         ? "border-r border-date/10"
//                         : ""
//                     }`}
//                   >
//                     {year}
//                   </th>
//                 )
//               )}
//               <th className="border-b border-date/20 border-r  px-4 py-[13.5px] text-center uppercase text-[13px]">
//                 2022
//               </th>
//               <th className="border-b border-date/20 px-4 py-[13.5px] text-center uppercase text-[13px]">
//                 2023
//               </th>
//             </tr>
//           </thead>
//           <tbody className="bg-bg text-date font-normal">
//             {/* Table Rows */}
//             {data.nuclear_data.map((countryData, index) => (
//               <tr
//                 key={index}
//                 className={`border-b border-date/20 text-[13px] ${
//                   index % 2 === 0 ? "bg-green/10" : "bg-white"
//                 }`}
//               >
//                 {/* Country Name */}
//                 <td className="px-4 py-[13.5px] border-r border-date/10 whitespace-nowrap text-black1/90">
//                   {countryData.country}
//                 </td>
//                 {/* Nuclear Share of Electricity Data */}
//                 {Object.values(countryData.nuclear_share_percentage).map(
//                   (share, idx, array) => (
//                     <td
//                       key={idx}
//                       className={`px-4 py-[13.5px] whitespace-nowrap text-center ${
//                         idx === array.length - 1
//                           ? "border-r border-date/10"
//                           : ""
//                       }`}
//                     >
//                       {share || 0}
//                     </td>
//                   )
//                 )}
//                 {/* Nuclear Production Data */}
//                 <td className="px-4 py-[13.5px] border-r border-date/10 whitespace-nowrap text-center">
//                   {countryData.nuclear_production_billion_kwh[2022] || 0}
//                 </td>
//                 <td className="px-4 py-[13.5px] whitespace-nowrap text-center">
//                   {countryData.nuclear_production_billion_kwh[2023] || 0}
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// };

// export default Data5SupplyNuclearGenerationCountry;

import React from "react";
import { data } from "../nuclear_generation_by_country";

const Data5SupplyNuclearGenerationCountry = ({
  showFullTable = false,
  visibleRows = 2,
}) => {
  const rowsToDisplay = showFullTable
    ? data.nuclear_data
    : data.nuclear_data.slice(0, visibleRows);

  // Determine which years to display when not in full table mode
  const yearKeys = showFullTable
    ? Object.keys(data.nuclear_data[0].nuclear_share_percentage)
    : [Object.keys(data.nuclear_data[0].nuclear_share_percentage).pop()];

  return (
    <div className="rounded-lg group">
      <div className="">
        {/* Scrollable container for the table */}
        <div className="w-full overflow-y-scroll bg-green/10 group-hover:bg-green/20 border-date/20 p-2 rounded-md">
          <table className="min-w-full border-collapse text-start text-[13px]">
            <thead className="border-b border-date/10 uppercase text-[13px]">
              <tr>
                <th
                  rowSpan={2}
                  className="border-b border-date/20 border-r px-4 py-[8px] text-left"
                >
                  Country
                </th>
                <th
                  colSpan={yearKeys.length}
                  className="border-b border-date/20 border-r px-4 py-[8px] text-left"
                >
                  Nuclear Share of Electricity (%)
                </th>
                <th
                  colSpan={2}
                  className="border-b border-date/20 px-4 py-[8px] text-left"
                >
                  Nuclear Electricity Production (Billion kWh)
                </th>
              </tr>
              <tr>
                {yearKeys.map((year, index, array) => (
                  <th
                    key={year}
                    className={`border-b border-date/20 px-4 py-[13.5px] text-center ${
                      index === array.length - 1
                        ? "border-r border-date/10"
                        : ""
                    }`}
                  >
                    {year}
                  </th>
                ))}
                <th className="border-b border-date/20 border-r px-4 py-[13.5px] text-center">
                  2022
                </th>
                <th className="border-b border-date/20 px-4 py-[13.5px] text-center">
                  2023
                </th>
              </tr>
            </thead>
            <tbody className="bg-bg text-date font-normal">
              {rowsToDisplay.map((countryData, index) => (
                <tr key={index} className="border-b border-date/10 ">
                  <td className="px-4 py-[13.5px] border-r border-date/10 whitespace-nowrap">
                    {countryData.country}
                  </td>
                  {yearKeys.map((year, idx, array) => (
                    <td
                      key={year}
                      className={`px-4 py-[13.5px] text-center ${
                        idx === array.length - 1
                          ? "border-r border-date/10"
                          : ""
                      }`}
                    >
                      {countryData.nuclear_share_percentage[year] || 0}
                    </td>
                  ))}
                  <td className="px-4 py-[13.5px] border-r border-date/10 text-center">
                    {countryData.nuclear_production_billion_kwh[2022] || 0}
                  </td>
                  <td className="px-4 py-[13.5px] text-center">
                    {countryData.nuclear_production_billion_kwh[2023] || 0}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <div className="mt-4">
        <h1 className="font-medium group-hover:underline text-black1/90 text-start text-[15px] md:text-[20px]">
          Nuclear Generation By Country
        </h1>
        <p className="mt-1 font-medium text-date text-sm">
          Source:{" "}
          <a
            target="_blank"
            className="text-date hover:text-green transition-all duration-200"
            href="https://world-nuclear.org/"
          >
            World Nuclear Association
          </a>
        </p>
        <p className="mt-1.5 text-black1/70 text-sm">
          This chart highlights the contribution of nuclear energy to
          electricity generation across various...
        </p>
      </div>
    </div>
  );
};

export default Data5SupplyNuclearGenerationCountry;
