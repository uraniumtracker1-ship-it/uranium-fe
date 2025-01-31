// import React from "react";

// const InvestmentsMostFollowedStockTable = ({ stocksData }) => {
//   return (
//     <div id="performers" className="bg-zinc-800/30 p-2 py-4 md:p-8 rounded-md">
//       <h2 className="flex items-center text-[1rem] md:text-[1.4rem] frank mb-6 font-medium text-white capitalize">
//         Most Followed Stocks
//       </h2>

//       {/* Table */}
//       <div className="w-full overflow-x-auto">
//         <table className="w-full min-w-[600px] bg-black1">
//           <thead className="bg-bg text-white/30 border-b border-white/10">
//             <tr className="px-4 py-[10px] text-left text-[11px] font-medium uppercase tracking-wider">
//               <th className="px-4 py-[10px] text-left text-[11px] font-medium uppercase tracking-wider">
//                 Ticker
//               </th>
//               <th className="px-4 py-[10px] text-left text-[11px] font-medium uppercase tracking-wider">
//                 Name
//               </th>
//               <th className="px-4 py-[10px] text-left text-[11px] font-medium uppercase tracking-wider">
//                 Open Price
//               </th>
//               <th className="px-4 py-[10px] text-left text-[11px] font-medium uppercase tracking-wider">
//                 Close Price
//               </th>
//               <th className="px-4 py-[10px] text-left text-[11px] font-medium uppercase tracking-wider">
//                 Intraday %
//               </th>
//             </tr>
//           </thead>
//           <tbody className="bg-bg text-gray-300">
//             {stocksData.map((stock) => (
//               <tr
//                 key={stock.id}
//                 className="hover:bg-zinc-800/30 border-b border-white/10 text-[12px]"
//               >
//                 <td className="px-4 py-[9px]">{stock.ticker}</td>
//                 <td className="px-4 py-[9px]">{stock.name}</td>
//                 <td className="px-4 py-[9px]">
//                   ${stock.open_price.toFixed(2)}
//                 </td>
//                 <td className="px-4 py-[9px]">
//                   ${stock.close_price.toFixed(2)}
//                 </td>
//                 <td
//                   className={`px-4 py-[9px] ${
//                     stock.intraday_percentage >= 0
//                       ? "text-lime1"
//                       : "text-red-500"
//                   }`}
//                 >
//                   {stock.intraday_percentage}%
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// };

// export default InvestmentsMostFollowedStockTable;

import React from "react";
import { flags } from "../flagsData";

const InvestmentsMostFollowedStockTable = ({ stocksData }) => {
  const getColorClass = (value) => {
    const num = parseFloat(value);
    return isNaN(num) ? "" : num < 0 ? "text-red-500" : "text-green2";
  };

  // Function to get the flag SVG based on country name
  const getCountryFlag = (countryName) => {
    // If countryName is null or empty, set it to "US"
    const name = countryName || "US";
    const country = flags.countries.find(
      (flag) => flag.name.toLowerCase() === name.toLowerCase()
    );
    return country ? country.svg : name;
  };

  return (
    <div id="performers" className="bg-zinc-800/30 p-2 py-4 md:p-8 rounded-md">
      <h2 className="flex items-center text-[1rem] md:text-[1.4rem] frank mb-6 font-medium text-white capitalize">
        Most Followed Stocks
      </h2>

      {/* Table */}
      <div className="w-full overflow-x-auto">
        <table className="w-full min-w-[600px] bg-black1">
          <thead className="bg-bg text-white/30 border-b border-white/10">
            <tr className="px-4 py-[10px] text-left text-[11px] font-medium uppercase tracking-wider">
              <th className="px-4 py-[10px] text-left text-[11px] font-medium uppercase tracking-wider">
                Country
              </th>
              <th className="px-4 py-[10px] text-left text-[11px] font-medium uppercase tracking-wider">
                Ticker
              </th>
              <th className="px-4 py-[10px] text-left text-[11px] font-medium uppercase tracking-wider">
                Name
              </th>
              <th className="px-4 py-[10px] text-left text-[11px] font-medium uppercase tracking-wider">
                Current Price
              </th>
              <th className="px-4 py-[10px] text-left text-[11px] font-medium uppercase tracking-wider">
                Intraday %
              </th>
              <th className="px-4 py-[10px] text-left text-[11px] font-medium uppercase tracking-wider">
                Intraday Change
              </th>
              <th className="px-4 py-[10px] text-left text-[11px] font-medium uppercase tracking-wider">
                Volume
              </th>
            </tr>
          </thead>
          <tbody className="bg-bg text-gray-300">
            {stocksData.map((stock) => (
              <tr
                key={stock.ticker}
                className="hover:bg-zinc-800/30 border-b border-white/10 text-[12px]"
              >
                <td
                  className="px-4 py-[9px]"
                  dangerouslySetInnerHTML={{
                    __html: getCountryFlag(stock.country),
                  }}
                />
                <td className="px-4 py-[9px]">{stock.ticker}</td>
                <td className="px-4 py-[9px]">{stock.name}</td>
                <td className="px-4 py-[9px]">
                  {stock.current_price.toFixed(2)}
                </td>
                <td
                  className={`px-4 py-[9px] ${getColorClass(
                    stock.intraday_percentage
                  )}`}
                >
                  {stock.intraday_percentage}%
                </td>
                <td
                  className={`px-4 py-[9px] ${getColorClass(
                    stock.intraday_change
                  )}`}
                >
                  {stock.intraday_change.toFixed(2)}
                </td>

                <td className="px-4 py-[9px]">
                  {stock.volume.toLocaleString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default InvestmentsMostFollowedStockTable;
