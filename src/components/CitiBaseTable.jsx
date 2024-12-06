// import React from "react";
// import { citiBase } from "../citibase"; // Assuming this is the correct path to import the data

// const CitiBaseTable = () => {
//   const { Year, ...data } = citiBase.data;

//   // List of rows to be highnormaled
//   const highnormaledRows = [
//     "Total Production",
//     "Total Demand",
//     "Total Supply from Existing Mines",
//   ];

//   return (
//     <div className="w-full max-w-full">
//       {/* Heading */}
//       <h1 className="flex frank items-center text-[1rem] md:text-[1.3rem] font-bold text-black1/80 capitalize">
//         ⁠Uranium Supply/ Demand Model by Citibank
//       </h1>
//       <p className="mt-2 font-normal text-date text-sm">
//         source:{" "}
//         <a
//           target="_blank"
//           className="text-date hover:text-lime2 transition-all duration-200"
//           // href="#"
//         >
//           Citi Research
//         </a>
//       </p>

//       {/* Table Container */}
//       <div className="overflow-x-auto bg-white border border-date/20 p-2 md:p-6 rounded-lg w-full mt-6">
//         <div className="min-w-max">
//           <table className="w-full border-collapse text-start border-b border-date/10">
//             <thead>
//               <tr>
//                 <th className="text-start border-b border-date/10 px-2 md:px-4 py-3 uppercase text-[11px] md:text-[13px] whitespace-nowrap">
//                   Category
//                 </th>
//                 {Year.map((year, index) => (
//                   <th
//                     key={index}
//                     className="text-start border-b border-date/10 px-2 md:px-4 py-3 uppercase text-[11px] md:text-[13px] whitespace-nowrap"
//                   >
//                     {year}
//                   </th>
//                 ))}
//               </tr>
//             </thead>
//             <tbody>
//               {Object.keys(data).map((category, rowIndex) => {
//                 const isTotalSupply =
//                   category === "Total Supply from Existing Mines";
//                 const isTotalProductionOrDemand =
//                   highnormaledRows.includes(category);

//                 return (
//                   <tr
//                     key={rowIndex}
//                     className={`
//                       ${isTotalSupply ? "bg-green/50" : ""}
//                       ${
//                         isTotalProductionOrDemand
//                           ? "text-lightgray font-bold bg-green/50"
//                           : "text-date"
//                       }
//                     `}
//                   >
//                     <td className="text-start border-b border-date/10 px-2 md:px-4 py-3 text-[11px] md:text-[13px] font-normal whitespace-nowrap">
//                       {category}
//                     </td>
//                     {data[category].map((value, colIndex) => (
//                       <td
//                         key={colIndex}
//                         className="text-start border-b border-date/10 px-2 md:px-4 py-3 text-[11px] md:text-[13px] whitespace-nowrap"
//                       >
//                         {value}
//                       </td>
//                     ))}
//                   </tr>
//                 );
//               })}
//             </tbody>
//           </table>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default CitiBaseTable;

// import React, { useState } from "react";
// import { citiBase } from "../citibase"; // Assuming this is the correct path to import the data

// const CitiBaseTable = ({
//   showFullTable = false, // Control whether to show the full table
//   visibleRows = 3, // Number of rows to display if not showing full table
// }) => {
//   const { Year, ...data } = citiBase.data;

//   // List of rows to be highlighted
//   const highlightedRows = [
//     "Total Production",
//     "Total Demand",
//     "Total Supply from Existing Mines",
//   ];

//   // Determine which rows to display
//   const categories = Object.keys(data);
//   const rowsToDisplay = showFullTable
//     ? categories
//     : categories.slice(0, visibleRows);

//   return (
//     <div className="w-full max-w-full">
//       {/* Heading */}
//       <h1 className="flex frank items-center text-[1rem] md:text-[1.3rem] font-bold text-black1/80 capitalize">
//         Uranium Supply/ Demand Model by Citibank
//       </h1>
//       <p className="mt-2 font-normal text-date text-sm">
//         source:{" "}
//         <a
//           target="_blank"
//           className="text-date hover:text-lime2 transition-all duration-200"
//           // href="#"
//         >
//           Citi Research
//         </a>
//       </p>

//       {/* Table Container */}
//       <div className="overflow-x-auto bg-white border border-date/20 p-2 md:p-6 rounded-lg w-full mt-6">
//         <div className="min-w-max">
//           <table className="w-full border-collapse text-start border-b border-date/10">
//             <thead>
//               <tr>
//                 <th className="text-start border-b border-date/10 px-2 md:px-4 py-3 uppercase text-[11px] md:text-[13px] whitespace-nowrap">
//                   Category
//                 </th>
//                 {Year.map((year, index) => (
//                   <th
//                     key={index}
//                     className="text-start border-b border-date/10 px-2 md:px-4 py-3 uppercase text-[11px] md:text-[13px] whitespace-nowrap"
//                   >
//                     {year}
//                   </th>
//                 ))}
//               </tr>
//             </thead>
//             <tbody>
//               {rowsToDisplay.map((category, rowIndex) => {
//                 const isTotalSupply =
//                   category === "Total Supply from Existing Mines";
//                 const isTotalProductionOrDemand =
//                   highlightedRows.includes(category);

//                 return (
//                   <tr
//                     key={rowIndex}
//                     className={`
//                       ${rowIndex % 2 === 0 ? "bg-green/10" : "bg-white"}
//                       ${isTotalSupply ? "bg-green/50" : ""}
//                       ${
//                         isTotalProductionOrDemand
//                           ? "text-lightgray font-bold bg-green/50"
//                           : "text-date"
//                       }
//                     `}
//                   >
//                     <td className="text-start border-b border-date/10 px-2 md:px-4 py-3 text-[11px] md:text-[13px] font-normal whitespace-nowrap">
//                       {category}
//                     </td>
//                     {data[category].map((value, colIndex) => (
//                       <td
//                         key={colIndex}
//                         className="text-start border-b border-date/10 px-2 md:px-4 py-3 text-[11px] md:text-[13px] whitespace-nowrap"
//                       >
//                         {value}
//                       </td>
//                     ))}
//                   </tr>
//                 );
//               })}
//             </tbody>
//           </table>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default CitiBaseTable;

// import React from "react";
// import { citiBase } from "../citibase"; // Assuming this is the correct path to import the data

// const CitiBaseTable = ({
//   showFullTable = false, // Control whether to show the full table
//   visibleRows = 4, // Number of rows to display if not showing full table
//   visibleColumns = 4, // Number of columns to display if not showing full table
// }) => {
//   const { Year, ...data } = citiBase.data;

//   // List of rows to be highlighted
//   const highlightedRows = [
//     "Total Production",
//     "Total Demand",
//     "Total Supply from Existing Mines",
//   ];

//   // Determine which rows to display
//   const categories = Object.keys(data);
//   const rowsToDisplay = showFullTable
//     ? categories
//     : categories.slice(0, visibleRows);

//   // Determine which columns to display
//   const columnsToDisplay = showFullTable ? Year : Year.slice(0, visibleColumns);

//   return (
//     <div className="w-full max-w-full">
//       {/* Heading */}
//       <h1 className="flex frank items-center text-[1rem] md:text-[1.3rem] font-bold text-black1/80 capitalize">
//         Uranium Supply/ Demand Model by Citibank
//       </h1>
//       <p className="mt-2 font-normal text-date text-sm">
//         source:{" "}
//         <a
//           target="_blank"
//           className="text-date hover:text-lime2 transition-all duration-200"
//         >
//           Citi Research
//         </a>
//       </p>

//       {/* Table Container */}
//       <div className="overflow-x-auto bg-white border border-date/20 p-2 md:p-6 rounded-lg w-full mt-6">
//         <div className="min-w-max">
//           <table className="w-full border-collapse text-start border-b border-date/10">
//             <thead>
//               <tr>
//                 <th className="text-start border-b border-date/10 px-2 md:px-4 py-3 uppercase text-[11px] md:text-[13px] whitespace-nowrap">
//                   Category
//                 </th>
//                 {columnsToDisplay.map((year, index) => (
//                   <th
//                     key={index}
//                     className="text-start border-b border-date/10 px-2 md:px-4 py-3 uppercase text-[11px] md:text-[13px] whitespace-nowrap"
//                   >
//                     {year}
//                   </th>
//                 ))}
//               </tr>
//             </thead>
//             <tbody>
//               {rowsToDisplay.map((category, rowIndex) => {
//                 const isTotalSupply =
//                   category === "Total Supply from Existing Mines";
//                 const isTotalProductionOrDemand =
//                   highlightedRows.includes(category);

//                 return (
//                   <tr
//                     key={rowIndex}
//                     className={`
//                       ${rowIndex % 2 === 0 ? "bg-green/10" : "bg-white"}
//                       ${isTotalSupply ? "bg-green/50" : ""}
//                       ${
//                         isTotalProductionOrDemand
//                           ? "text-lightgray font-bold bg-green/50"
//                           : "text-date"
//                       }
//                     `}
//                   >
//                     <td className="text-start border-b border-date/10 px-2 md:px-4 py-3 text-[11px] md:text-[13px] font-normal whitespace-nowrap">
//                       {category}
//                     </td>
//                     {columnsToDisplay.map((year, colIndex) => {
//                       const yearIndex = Year.indexOf(year);
//                       return (
//                         <td
//                           key={colIndex}
//                           className="text-start border-b border-date/10 px-2 md:px-4 py-3 text-[11px] md:text-[13px] whitespace-nowrap"
//                         >
//                           {data[category][yearIndex]}
//                         </td>
//                       );
//                     })}
//                   </tr>
//                 );
//               })}
//             </tbody>
//           </table>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default CitiBaseTable;

import React from "react";
import { citiBase } from "../citibase"; // Assuming this is the correct path to import the data

const CitiBaseTable = ({
  showFullTable = false, // Control whether to show the full table
  visibleRows = 5, // Number of rows to display if not showing full table
  visibleColumns = 3, // Number of columns to display if not showing full table
}) => {
  const { Year, ...data } = citiBase.data;

  // List of rows to be highlighted
  const highlightedRows = [
    "Total Production",
    "Total Demand",
    "Total Supply from Existing Mines",
  ];

  // Determine which rows to display
  const categories = Object.keys(data);
  const rowsToDisplay = showFullTable
    ? categories
    : categories.slice(0, visibleRows);

  // Determine which columns to display
  const columnsToDisplay = showFullTable ? Year : Year.slice(0, visibleColumns);

  return (
    <div className="rounded-lg group">
      <h1 className="font-medium group-hover:underline text-black1/90 text-start text-[15px] md:text-[20px]">
        Uranium Supply/Demand Model by Citibank
      </h1>
      <p className="mt-1 font-medium text-date text-sm">
        Source:{" "}
        <a
          target="_blank"
          className="text-date hover:text-lime2 transition-all duration-200"
          href="#"
        >
          Citi Research
        </a>
      </p>

      <div className="mt-4">
        <div className="w-full overflow-x-auto bg-green/10 group-hover:bg-green/20 border-date/20 p-2 rounded-md">
          <table className="w-full text-[10.2px] text-left text-lightgray">
            <thead className="border-b border-date/10 uppercase text-[13px]">
              <tr>
                <th className="px-4 py-2">Category</th>
                {columnsToDisplay.map((year, index) => (
                  <th key={index} className="px-4 py-2">
                    {year}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rowsToDisplay.map((category, rowIndex) => {
                const isTotalSupply =
                  category === "Total Supply from Existing Mines";
                const isTotalProductionOrDemand =
                  highlightedRows.includes(category);

                return (
                  <tr
                    key={rowIndex}
                    className={`
                     
                      ${isTotalSupply ? "bg-green/50" : ""}
                       ${
                         isTotalProductionOrDemand
                           ? "text-lightgray font-bold bg-green/50"
                           : "text-date"
                       }                     `}
                  >
                    <td className="px-4 py-2 text-[13px] text-date font-normal">
                      {category}
                    </td>
                    {columnsToDisplay.map((year, colIndex) => {
                      const yearIndex = Year.indexOf(year);
                      return (
                        <td
                          key={colIndex}
                          className="px-4 py-2 text-[13px] text-date font-normal"
                        >
                          {data[category][yearIndex]}
                        </td>
                      );
                    })}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default CitiBaseTable;
