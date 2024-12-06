// import React from "react";
// import uraniumProduction from "../uranium_production";

// const Data5SupplyUraniumProduction = () => {
//   // Extract the years to use as table headers dynamically
//   const years = Object.keys(uraniumProduction["Kazakhstan"]); // Assuming all countries have data for the same years

//   return (
//     <div className="bg-green/10 py-16 md:py-22 md:pb-24 px-6 md:px-20">
//       {/* Heading */}

//       <h2 className="flex frank items-center text-[1rem] md:text-[1.3rem] font-bold text-black1/80 capitalize  mb- ">
//         Uranium Production
//       </h2>
//       <p className="mt-1 font-normal text-date text-sm">
//         source:{" "}
//         <a
//           target="_blank"
//           className="text-date hover:text-green transition-all duration-200"
//           href="https://world-nuclear.org/"
//         >
//           world-nuclear.org
//         </a>
//       </p>

//       {/* Table */}
//       <div className="overflow-x-auto bg-zinc-800/2 border border-date/20 p-6 rounded-lg w-full mt-7">
//         {/* <table className="min-w-full border-collapse text-start border-b border-date/10">
//           <thead>
//             <tr>
//               <th className="text-start border-b border-date/10 px-4 py-2 uppercase text-[13px]">
//                 Country
//               </th>
//               {years.map((year) => (
//                 <th
//                   key={year}
//                   className="text-start border-b border-date/10 px-4 py-2 uppercase text-[13px]"
//                 >
//                   {year}
//                 </th>
//               ))}
//             </tr>
//           </thead>
//           <tbody className=" text-white/60 font-light">
//             {Object.entries(uraniumProduction).map(([country, data]) => (
//               <tr key={country}>
//                 <td className="text-start border-b border-date/10 px-4 py-2 text-[13px] text-date font-normal">
//                   {country}
//                 </td>
//                 {years.map((year) => (
//                   <td
//                     key={year}
//                     className="text-start border-b border-date/10 px-4 py-2 text-[13px] text-date font-normal"
//                   >
//                     {country === "% of world demand"
//                       ? `${data[year] || "0"}%`
//                       : data[year] || "0"}
//                   </td>
//                 ))}
//               </tr>
//             ))}
//           </tbody>
//         </table> */}
//         <table className="min-w-full border-collapse text-start border-b border-date/10">
//           <thead>
//             <tr>
//               <th className="text-start border-b border-date/10 px-4 py-2 uppercase text-[13px]">
//                 Country
//               </th>
//               {years.map((year) => (
//                 <th
//                   key={year}
//                   className="text-start border-b border-date/10 px-4 py-2 uppercase text-[13px]"
//                 >
//                   {year}
//                 </th>
//               ))}
//             </tr>
//           </thead>
//           <tbody className=" text-lightgray font-light">
//             {Object.entries(uraniumProduction).map(([country, data]) => (
//               <tr key={country}>
//                 <td className="text-start border-b border-date/10 px-4 py-2 text-[13px] text-date font-normal">
//                   {country}
//                 </td>
//                 {years.map((year) => (
//                   <td
//                     key={year}
//                     className="text-start border-b border-date/10 px-4 py-2 text-[13px] text-date font-normal"
//                   >
//                     {country === "% of world demand"
//                       ? `${data[year] || "0"}%`
//                       : data[year]
//                       ? Number(data[year]).toLocaleString() // Apply commas if it's a number
//                       : "0"}
//                   </td>
//                 ))}
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// };

// export default Data5SupplyUraniumProduction;

// import React, { useState } from "react";
// import uraniumProduction from "../uranium_production";

// const Data5SupplyUraniumProduction = ({
//   showFullTable = false, // Control whether to show the full table
//   visibleRows = 5, // Number of rows to display if not showing full table
// }) => {
//   // Extract the years to use as table headers dynamically
//   const years = Object.keys(uraniumProduction["Kazakhstan"]); // Assuming all countries have data for the same years

//   // Determine which rows to display
//   const countries = Object.keys(uraniumProduction);
//   const rowsToDisplay = showFullTable
//     ? countries
//     : countries.slice(0, visibleRows);

//   return (
//     <div className="bg-green/10 py-16 md:py-22 md:pb-24 px-6 md:px-20">
//       {/* Heading */}
//       <h2 className="flex frank items-center text-[1rem] md:text-[1.3rem] font-bold text-black1/80 capitalize mb-2">
//         Uranium Production
//       </h2>
//       <p className="mt-1 font-normal text-date text-sm">
//         source:{" "}
//         <a
//           target="_blank"
//           className="text-date hover:text-green transition-all duration-200"
//           href="https://world-nuclear.org/"
//         >
//           world-nuclear.org
//         </a>
//       </p>

//       {/* Table */}
//       <div className="overflow-x-auto bg-zinc-800/2 border border-date/20 p-6 rounded-lg w-full mt-7">
//         <table className="min-w-full border-collapse text-start border-b border-date/10">
//           <thead>
//             <tr>
//               <th className="text-start border-b border-date/10 px-4 py-2 uppercase text-[13px]">
//                 Country
//               </th>
//               {years.map((year) => (
//                 <th
//                   key={year}
//                   className="text-start border-b border-date/10 px-4 py-2 uppercase text-[13px]"
//                 >
//                   {year}
//                 </th>
//               ))}
//             </tr>
//           </thead>
//           <tbody className="text-lightgray font-light">
//             {rowsToDisplay.map((country) => (
//               <tr
//                 key={country}
//                 className={`border-b border-date/10 ${
//                   rowsToDisplay.indexOf(country) % 2 === 0
//                     ? "bg-green/10"
//                     : "bg-white"
//                 }`}
//               >
//                 <td className="text-start px-4 py-2 text-[13px] text-date font-normal">
//                   {country}
//                 </td>
//                 {years.map((year) => (
//                   <td
//                     key={year}
//                     className="text-start px-4 py-2 text-[13px] text-date font-normal"
//                   >
//                     {country === "% of world demand"
//                       ? `${uraniumProduction[country][year] || "0"}%`
//                       : uraniumProduction[country][year]
//                       ? Number(
//                           uraniumProduction[country][year]
//                         ).toLocaleString()
//                       : "0"}
//                   </td>
//                 ))}
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// };

// export default Data5SupplyUraniumProduction;

// import React from "react";
// import uraniumProduction from "../uranium_production";

// const Data5SupplyUraniumProduction = ({
//   showFullTable = false, // Control whether to show the full table
//   visibleRows = 5, // Number of rows to display if not showing full table
//   visibleColumns = 5, // Number of columns to display if not showing full table
// }) => {
//   // Extract the years to use as table headers dynamically
//   const allYears = Object.keys(uraniumProduction["Kazakhstan"]); // Assuming all countries have data for the same years

//   // Determine which columns to display
//   const yearsToDisplay = showFullTable
//     ? allYears
//     : allYears.slice(0, visibleColumns);

//   // Determine which rows to display
//   const countries = Object.keys(uraniumProduction);
//   const rowsToDisplay = showFullTable
//     ? countries
//     : countries.slice(0, visibleRows);

//   return (
//     <div className=" py-16 md:py-14 md:pb-24">
//       {/* Heading */}
//       <h2 className="flex frank items-center text-[1rem] md:text-[1.3rem] font-bold text-black1/80 capitalize mb-2">
//         Uranium Production
//       </h2>
//       <p className="mt-1 font-normal text-date text-sm">
//         source:{" "}
//         <a
//           target="_blank"
//           className="text-date hover:text-green transition-all duration-200"
//           href="https://world-nuclear.org/"
//         >
//           world-nuclear.org
//         </a>
//       </p>

//       {/* Table */}
//       <div className="overflow-x-auto bg-zinc-800/2 border border-date/20 p-6 rounded-lg w-full mt-7">
//         <table className="min-w-full border-collapse text-start border-b border-date/10">
//           <thead>
//             <tr>
//               <th className="text-start border-b border-date/10 px-4 py-2 uppercase text-[13px]">
//                 Country
//               </th>
//               {yearsToDisplay.map((year) => (
//                 <th
//                   key={year}
//                   className="text-start border-b border-date/10 px-4 py-2 uppercase text-[13px]"
//                 >
//                   {year}
//                 </th>
//               ))}
//             </tr>
//           </thead>
//           <tbody className="text-lightgray font-light">
//             {rowsToDisplay.map((country) => (
//               <tr
//                 key={country}
//                 className={`border-b border-date/10 ${
//                   rowsToDisplay.indexOf(country) % 2 === 0
//                     ? "bg-green/10"
//                     : "bg-white"
//                 }`}
//               >
//                 <td className="text-start px-4 py-2 text-[13px] text-date font-normal">
//                   {country}
//                 </td>
//                 {yearsToDisplay.map((year) => (
//                   <td
//                     key={year}
//                     className="text-start px-4 py-2 text-[13px] text-date font-normal"
//                   >
//                     {country === "% of world demand"
//                       ? `${uraniumProduction[country][year] || "0"}%`
//                       : uraniumProduction[country][year]
//                       ? Number(
//                           uraniumProduction[country][year]
//                         ).toLocaleString()
//                       : "0"}
//                   </td>
//                 ))}
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// };

// export default Data5SupplyUraniumProduction;

import React from "react";
import uraniumProduction from "../uranium_production";

const Data5SupplyUraniumProduction = ({
  showFullTable = false, // Control whether to show the full table
  visibleRows = 3, // Number of rows to display if not showing full table
  visibleColumns = 3, // Number of columns to display if not showing full table
}) => {
  // Extract the years to use as table headers dynamically
  const allYears = Object.keys(uraniumProduction["Kazakhstan"]); // Assuming all countries have data for the same years

  // Determine which columns to display
  const yearsToDisplay = showFullTable
    ? allYears
    : allYears.slice(0, visibleColumns);

  // Determine which rows to display
  const countries = Object.keys(uraniumProduction);
  const rowsToDisplay = showFullTable
    ? countries
    : countries.slice(0, visibleRows);

  return (
    <div className="rounded-lg group">
      <h1 className="font-medium group-hover:underline text-black1/90 text-start text-[15px] md:text-[20px]">
        Uranium Production
      </h1>
      <p className="mt-1 font-medium text-date text-sm">
        Source:{" "}
        <a
          target="_blank"
          className="text-date hover:text-lime2 transition-all duration-200"
          href="https://world-nuclear.org/"
        >
          world-nuclear.org
        </a>
      </p>

      <div className="mt-4">
        <div className="w-full overflow-y-scroll bg-green/10 group-hover:bg-green/20 border-date/20 p-2 rounded-md">
          <table className="w-full text-[10.2px] text-left text-lightgray">
            <thead className="border-b border-date/10 uppercase text-[13px]">
              <tr>
                <th className="px-4 py-2">Country</th>
                {yearsToDisplay.map((year) => (
                  <th key={year} className="px-4 py-2">
                    {year}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rowsToDisplay.map((country, index) => (
                <tr key={index} className="border-b border-date/10">
                  <td className="px-4 py-2 text-[13px] text-date font-normal">
                    {country}
                  </td>
                  {yearsToDisplay.map((year) => (
                    <td
                      key={year}
                      className="px-4 py-2 text-[13px] text-date font-normal"
                    >
                      {country === "% of world demand"
                        ? `${uraniumProduction[country][year] || "0"}%`
                        : uraniumProduction[country][year]
                        ? Number(
                            uraniumProduction[country][year]
                          ).toLocaleString()
                        : "0"}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Data5SupplyUraniumProduction;
