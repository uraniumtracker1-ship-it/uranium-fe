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
//               <th className="text-start border-b border-date.10 px-4 py-[14px] whitespace-nowrap uppercase text-[13px]">
//                 Country
//               </th>
//               <th className="text-start border-b border-date.10 px-4 py-[14px] whitespace-nowrap uppercase text-[13px]">
//                 2022 Share (%)
//               </th>
//               <th className="text-start border-b border-date.10 px-4 py-[14px] whitespace-nowrap uppercase text-[13px]">
//                 2023 Share (%)
//               </th>
//               <th className="text-start border-b border-date.10 px-4 py-[14px] whitespace-nowrap uppercase text-[13px]">
//                 2022 Production (B kWh)
//               </th>
//               <th className="text-start border-b border-date.10 px-4 py-[14px] whitespace-nowrap uppercase text-[13px]">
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
//                 <td className="px-4 py-[14px] whitespace-nowrap text-black1/90">{countryData.country}</td>
//                 <td className="px-4 py-[14px] whitespace-nowrap">
//                   {countryData.nuclear_share_percentage[2022] || "N/A"}
//                 </td>
//                 <td className="px-4 py-[14px] whitespace-nowrap">
//                   {countryData.nuclear_share_percentage[2023] || "N/A"}
//                 </td>
//                 <td className="px-4 py-[14px] whitespace-nowrap">
//                   {countryData.nuclear_production_billion_kwh[2022] || "N/A"}
//                 </td>
//                 <td className="px-4 py-[14px] whitespace-nowrap">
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
//                 className="border-b border-date/20 border-r px-4 py-[14px] text-left uppercase text-[13px]"
//               >
//                 Country
//               </th>
//               <th
//                 colSpan={11}
//                 className="border-b border-date/20 border-r  px-4 py-[14px] text-left uppercase text-[13px]"
//               >
//                 Nuclear Share of Electricity (%)
//               </th>
//               <th
//                 colSpan={2}
//                 className="border-b border-date/20 px-4 py-[14px] text-left uppercase text-[13px]"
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
//                     className={`border-b border-date/20 px-4 py-[14px] text-center uppercase text-[13px] ${
//                       index === array.length - 1
//                         ? "border-r border-date/10"
//                         : ""
//                     }`}
//                   >
//                     {year}
//                   </th>
//                 )
//               )}
//               <th className="border-b border-date/20 border-r  px-4 py-[14px] text-center uppercase text-[13px]">
//                 2022
//               </th>
//               <th className="border-b border-date/20 px-4 py-[14px] text-center uppercase text-[13px]">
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
//                 <td className="px-4 py-[14px] border-r border-date/10 whitespace-nowrap text-black1/90">
//                   {countryData.country}
//                 </td>
//                 {/* Nuclear Share of Electricity Data */}
//                 {Object.values(countryData.nuclear_share_percentage).map(
//                   (share, idx, array) => (
//                     <td
//                       key={idx}
//                       className={`px-4 py-[14px] whitespace-nowrap text-center ${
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
//                 <td className="px-4 py-[14px] border-r border-date/10 whitespace-nowrap text-center">
//                   {countryData.nuclear_production_billion_kwh[2022] || 0}
//                 </td>
//                 <td className="px-4 py-[14px] whitespace-nowrap text-center">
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
  showFullTable = false, // Control whether to show the full table
  visibleRows = 5, // Number of rows to display if not showing full table
}) => {
  // Determine which rows to display
  const rowsToDisplay = showFullTable
    ? data.nuclear_data
    : data.nuclear_data.slice(0, visibleRows);

  return (
    <div className="overflow-x-auto py-10 w-full px-6 md:px-20">
      {/* Heading */}
      <h1 className="flex frank items-center text-[1rem] md:text-[1.3rem] font-bold text-black1/80 capitalize mb-4">
        Nuclear Generation By Country
      </h1>

      <div className="overflow-x-auto bg-zinc-800/2 border border-date/20 p-6 rounded-lg">
        <table className="min-w-full border-collapse text-start border-b border-date/10">
          <thead>
            {/* Main Headers */}
            <tr>
              <th
                rowSpan={2}
                className="border-b border-date/20 border-r px-4 py-[14px] text-left uppercase text-[13px]"
              >
                Country
              </th>
              <th
                colSpan={11}
                className="border-b border-date/20 border-r px-4 py-[14px] text-left uppercase text-[13px]"
              >
                Nuclear Share of Electricity (%)
              </th>
              <th
                colSpan={2}
                className="border-b border-date/20 px-4 py-[14px] text-left uppercase text-[13px]"
              >
                Nuclear Electricity Production (Billion kWh)
              </th>
            </tr>
            {/* Year Sub-Headers */}
            <tr>
              {Object.keys(data.nuclear_data[0].nuclear_share_percentage).map(
                (year, index, array) => (
                  <th
                    key={year}
                    className={`border-b border-date/20 px-4 py-[14px] text-center uppercase text-[13px] ${
                      index === array.length - 1
                        ? "border-r border-date/10"
                        : ""
                    }`}
                  >
                    {year}
                  </th>
                )
              )}
              <th className="border-b border-date/20 border-r px-4 py-[14px] text-center uppercase text-[13px]">
                2022
              </th>
              <th className="border-b border-date/20 px-4 py-[14px] text-center uppercase text-[13px]">
                2023
              </th>
            </tr>
          </thead>
          <tbody className="bg-bg text-date font-normal">
            {/* Table Rows */}
            {rowsToDisplay.map((countryData, index) => (
              <tr
                key={index}
                className={`border-b border-date/20 text-[13px] ${
                  index % 2 === 0 ? "bg-green/10" : "bg-white"
                }`}
              >
                {/* Country Name */}
                <td className="px-4 py-[14px] border-r border-date/10 whitespace-nowrap text-black1/90">
                  {countryData.country}
                </td>
                {/* Nuclear Share of Electricity Data */}
                {Object.values(countryData.nuclear_share_percentage).map(
                  (share, idx, array) => (
                    <td
                      key={idx}
                      className={`px-4 py-[14px] whitespace-nowrap text-center ${
                        idx === array.length - 1
                          ? "border-r border-date/10"
                          : ""
                      }`}
                    >
                      {share || 0}
                    </td>
                  )
                )}
                {/* Nuclear Production Data */}
                <td className="px-4 py-[14px] border-r border-date/10 whitespace-nowrap text-center">
                  {countryData.nuclear_production_billion_kwh[2022] || 0}
                </td>
                <td className="px-4 py-[14px] whitespace-nowrap text-center">
                  {countryData.nuclear_production_billion_kwh[2023] || 0}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Additional Information */}
        <p className="mt-4 text-[13px] text-date text-center">
          Source:{" "}
          <a
            href="https://world-nuclear.org/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-green2 hover:underline"
          >
            World Nuclear Association
          </a>
        </p>
      </div>
    </div>
  );
};

export default Data5SupplyNuclearGenerationCountry;
