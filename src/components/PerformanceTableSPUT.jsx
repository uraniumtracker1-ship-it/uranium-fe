// const PerformanceTableSPUT = ({ performanceTableData }) => {
//   console.log(performanceTableData);
//   // Destructuring data for easier reference
//   const data = performanceTableData?.sprott_physical_uranium_trust; // Using optional chaining

//   // Check if data is null, undefined, or empty
//   if (!data || Object.keys(data).length === 0) {
//     return <div>No performance data available.</div>;
//   }

//   // Define the keys that need custom styling
//   const highlightedRows = [
//     "Implied U3O8 Appreciation",
//     "Pounds Purchased Today",
//     "Total Pounds Purchased",
//   ];

//   return (
//     <div className="overflow-x-auto bg-zinc-800/2 border-date/20 border mt-10 p-2 py-4 md:p-8  rounded-lg w-full">
//       <h2 className="flex items-center text-[1rem] md:text-[1.4rem] frank mb-6 font-medium text-green capitalize">
//         Sprott Physical Uranium Trust
//       </h2>

//       <table className="min-w-full table-auto mt-9">
//         <tbody>
//           {Object.keys(data).map((key, index) => (
//             <tr
//               key={index}
//               className={`border-b border-date/10 ${
//                 highlightedRows.includes(key)
//                   ? "bg-green/10 text-green font-bold"
//                   : "text-black1/90"
//               }`}
//             >
//               <td className="px-6 py-3 text-[12px] md:text-[14px] font-semibold tracking-[0.5px]">
//                 {key}
//               </td>
//               <td className="px-6 py-3 text-[12px] md:text-[14px] text-black1/90">
//                 {data[key]}
//               </td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   );
// };

// export default PerformanceTableSPUT;

const PerformanceTableSPUT = ({ performanceTableData }) => {
  console.log(performanceTableData);
  // Extract data for the 'yellow_cake_plc_trust'
  const data = performanceTableData?.yellow_cake_plc_trust;

  // Check if data is null, undefined, or empty
  if (!data || data.length === 0) {
    return <div>No performance data available.</div>;
  }

  // Define the keys that need custom styling
  const highlightedRows = [
    "Implied U3O8 Appreciation",
    "Pounds Purchased Today",
    "Total Pounds Purchased",
  ];

  return (
    <div className="overflow-x-auto bg-zinc-800/2 border-date/20 border  p-2 py-4 md:p-8 rounded-lg w-full">
      <h2 className="flex items-center text-[1rem] md:text-[1.4rem] frank mb-6 font-medium text-green capitalize">
        Sprott Physical Uranium Trust
      </h2>

      <table className="min-w-full table-auto mt-9">
        <tbody>
          {data.map((item, index) => {
            // Get the key-value pair from each object in the array
            const [key, value] = Object.entries(item)[0];

            return (
              <tr
                key={index}
                className={`border-b border-date/10 ${
                  highlightedRows.includes(key)
                    ? "bg-green/10 text-green font-bold"
                    : "text-black1/90"
                }`}
              >
                <td className="px-6 py-3 text-[12px] md:text-[14px] font-semibold tracking-[0.5px]">
                  {key}
                </td>
                <td className="px-6 py-3 text-[12px] md:text-[14px] text-black1/90">
                  {value || "N/A"}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default PerformanceTableSPUT;
