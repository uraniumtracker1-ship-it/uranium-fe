// import React from "react";
// import { data } from "../nuclear";

// const Data2ReactorMostRecentConstructionStarts = () => {
//   return (
//     <div className="rounded-lg p- bg-green/0 borde border-date/20">
//       <h1 className="font-medium text-black1/90 text-start text-[15px] md:text-[20px]">
//         Recent Construction Starts
//       </h1>
//       <p className="mt-1 font-medium text-date text-sm">
//         source:{" "}
//         <a
//           target="_blank"
//           className="text-date hover:text-green transition-all duration-200"
//           href="https://world-nuclear.org/"
//         >
//           world-nuclear.org
//         </a>
//       </p>
//       <div className="mt-4">
//         {/* Scrollable container for the table */}
//         <div className="w-full overflow-y-scroll bg-green/10 border border-date/10 p-2 rounded-md">
//           {/* Table displaying Most Recent Grid Connections */}
//           <table className="w-full text-[10.2px] text-left text-date">
//             {" "}
//             <thead className="border-b border-date/10 uppercase text-[13px]">
//               <tr>
//                 <th className="px-4 py-2">Reactor Name</th>
//                 <th className="px-4 py-2">Model</th>
//                 <th className="px-4 py-2">Process</th>
//                 <th className="px-4 py-2">Net Capacity (MWe)</th>
//                 <th className="px-4 py-2">Construction Start</th>
//                 <th className="px-4 py-2">Location</th>
//               </tr>
//             </thead>
//             <tbody>
//               {data.most_recent_construction_starts.map((connection, index) => (
//                 <tr key={index} className="border-b border-date/10">
//                   <td className="px-4 py-2 text-[13px] text-date font-normal">
//                     {connection.name}
//                   </td>
//                   <td className="px-4 py-2 text-[13px] text-date font-normal">
//                     {connection.model}
//                   </td>
//                   <td className="px-4 py-2 text-[13px] text-date font-normal">
//                     {connection.type}
//                   </td>
//                   <td className="px-4 py-2 text-[13px] text-date font-normal">
//                     {connection.capacity} MWe
//                   </td>
//                   <td className="px-4 py-2 text-[13px] text-date font-normal">
//                     {connection.date}
//                   </td>
//                   <td className="px-4 py-2 text-[13px] text-date font-normal">
//                     {connection.country}
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Data2ReactorMostRecentConstructionStarts;

import React from "react";
import { data } from "../nuclear";

const Data2ReactorMostRecentConstructionStarts = ({
  showFullTable = false, // Control whether to show the full table
  visibleRows = 3, // Number of rows to display if not showing full table
}) => {
  // Determine which rows to display
  const rowsToDisplay = showFullTable
    ? data.most_recent_construction_starts
    : data.most_recent_construction_starts.slice(0, visibleRows);

  // Determine which columns to display
  const columnsToDisplay = showFullTable
    ? ["name", "model", "type", "capacity", "date", "country"]
    : ["name", "model", "type"];

  return (
    <div className="rounded-lg group">
      <div className="">
        {/* Scrollable container for the table */}
        <div className="w-full overflow-y-scroll bg-green/10 group-hover:bg-green/20  border-date/10 p-2 rounded-md">
          <table className="w-full text-[10.2px] text-left text-date">
            <thead className="border-b border-date/10 uppercase text-[13px]">
              <tr>
                {columnsToDisplay.includes("name") && (
                  <th className="px-4 py-2">Reactor Name</th>
                )}
                {columnsToDisplay.includes("model") && (
                  <th className="px-4 py-2">Model</th>
                )}
                {columnsToDisplay.includes("type") && (
                  <th className="px-4 py-2">Process</th>
                )}
                {columnsToDisplay.includes("capacity") && (
                  <th className="px-4 py-2">Net Capacity (MWe)</th>
                )}
                {columnsToDisplay.includes("date") && (
                  <th className="px-4 py-2">Construction Start</th>
                )}
                {columnsToDisplay.includes("country") && (
                  <th className="px-4 py-2">Location</th>
                )}
              </tr>
            </thead>
            <tbody>
              {rowsToDisplay.map((construction, index) => (
                <tr key={index} className="border-b border-date/10">
                  {columnsToDisplay.includes("name") && (
                    <td className="px-4 py-2 text-[13px] text-date font-normal">
                      {construction.name}
                    </td>
                  )}
                  {columnsToDisplay.includes("model") && (
                    <td className="px-4 py-2 text-[13px] text-date font-normal">
                      {construction.model}
                    </td>
                  )}
                  {columnsToDisplay.includes("type") && (
                    <td className="px-4 py-2 text-[13px] text-date font-normal">
                      {construction.type}
                    </td>
                  )}
                  {columnsToDisplay.includes("capacity") && (
                    <td className="px-4 py-2 text-[13px] text-date font-normal">
                      {construction.capacity} MWe
                    </td>
                  )}
                  {columnsToDisplay.includes("date") && (
                    <td className="px-4 py-2 text-[13px] text-date font-normal">
                      {construction.date}
                    </td>
                  )}
                  {columnsToDisplay.includes("country") && (
                    <td className="px-4 py-2 text-[13px] text-date font-normal">
                      {construction.country}
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <div className="mt-4">
        <h1 className="font-medium group-hover:underline text-black1/90 text-start text-[15px] md:text-[20px]">
          Recent Construction Starts
        </h1>
        <p className="mt-1 font-medium text-date text-sm">
          Source:{" "}
          <a
            target="_blank"
            rel="noopener noreferrer"
            className="text-date hover:text-green transition-all duration-200"
            href="https://world-nuclear.org/"
          >
            world-nuclear.org
          </a>
        </p>
        <p className="mt-1.5 text-black1/70 text-sm">
          As of December 2024, several countries have initiated construction on
          new nuclear power plants, reflecting...
        </p>
      </div>
    </div>
  );
};

export default Data2ReactorMostRecentConstructionStarts;
