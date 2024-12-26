// import React, { useState, useEffect } from "react";

// const Data4ETFChart = () => {
//   const [data, setData] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         const response = await fetch(
//           "https://web-production-d96b.up.railway.app/api/etfdata/"
//         );

//         if (!response.ok) {
//           throw new Error(`HTTP error! status: ${response.status}`);
//         }

//         const contentType = response.headers.get("content-type");
//         if (!contentType || !contentType.includes("application/json")) {
//           throw new Error("Received non-JSON response");
//         }

//         const result = await response.json();
//         setData(result);
//       } catch (error) {
//         setError(error.message);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchData();
//   }, []);

//   if (loading) {
//     return <div className="text-black1/90">Loading data...</div>;
//   }

//   if (error) {
//     return <div className="text-red-500">{error}</div>;
//   }

//   if (!data || !Array.isArray(data) || data.length === 0) {
//     return <div className="text-black1/90">No data available.</div>;
//   }

//   // Manually reorder data as [data[1], data[4], data[2], data[3]]
//   const dataOrder = [data[1], data[4], data[2], data[3], data[0], data[5]];

//   return (
//     <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5">
//       {dataOrder.map((etfData, index) => {
//         const {
//           headers = {},
//           top_10_holdings: topHoldings = [],
//           description = {},
//         } = etfData || {};

//         return (
//           <div
//             key={index}
//             className="bg-white border border-date/10 rounded-lg px-2 py-3 md:py-6 md:px-8"
//           >
//             {/* ETF Overview */}
//             <h2 className="flex items-center text-[1rem] md:text-[1.6rem] ml-[-7px] frank mb-6 lg:mb-6 font-semibold text-green capitalize">
//               <i className="ri-color-filter-fill text-green mr-2 ml-2"></i>
//               {headers["ETF Name"] || "ETF Name Not Available"}
//             </h2>
//             <p className="text-md text-lightgray font-semibold mb-1">
//               Price:{" "}
//               <strong className="text-lightgray font-semibold">
//                 ${headers.Price || "N/A"}
//               </strong>{" "}
//               {headers["Price Change"] || ""}{" "}
//               {headers["Price Change Percent"] || ""}
//             </p>
//             <p className="text-sm mb-3 text-lightgray/80 text-[10px]">
//               {headers["Market Time"] || "Market Time Not Available"}
//             </p>

//             <p className="text-md font-semibold mb-3">
//               {headers["Exchange Info"] || "Exchange Info Not Available"}
//             </p>

//             <div className="mt-3">
//               {/* Top 10 Holdings Table */}
//               <div className="overflow-x-auto bg-zinc-800/2 p-6 rounded-md border border-date/20">
//                 <h2 className="text-md font-semibold mb-4">Top 10 Holdings</h2>
//                 {topHoldings.length > 0 ? (
//                   <table className="w-full border-collapse text-start border-b border-date/10 mt-2">
//                     <thead>
//                       <tr>
//                         <th className="text-start border-b border-date/10 px-4 py-2 uppercase text-[13px]">
//                           Symbol
//                         </th>
//                         <th className="text-start border-b border-date/10 px-4 py-2 uppercase text-[13px]">
//                           Company
//                         </th>
//                         <th className="text-start border-b border-date/10 px-4 py-2 uppercase text-[13px]">
//                           % Assets
//                         </th>
//                       </tr>
//                     </thead>
//                     <tbody>
//                       {topHoldings.map((holding, index) => (
//                         <tr
//                           key={index}
//                           className="text-start border-b border-date/10"
//                         >
//                           <td className="px-4 py-2 text-[13px] text-date font-medium">
//                             {holding.Symbol || "N/A"}
//                           </td>
//                           <td className="px-4 py-2 text-[13px] text-date font-medium">
//                             {holding.Company || "N/A"}
//                           </td>
//                           <td className="px-4 py-2 text-[13px] text-date font-medium">
//                             {holding["% Assets"] || "N/A"}
//                           </td>
//                         </tr>
//                       ))}
//                     </tbody>
//                   </table>
//                 ) : (
//                   <p className="text-date/100">
//                     No Top 10 Holdings Data Available
//                   </p>
//                 )}
//               </div>
//             </div>
//           </div>
//         );
//       })}
//     </div>
//   );
// };

// export default Data4ETFChart;

import React, { useState, useEffect } from "react";
import Data4ETFChartTickers from "./Data4ETFChartsTickers"; // Import the tickers component

const Data4ETFChart = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(
          "https://web-production-d96b.up.railway.app/api/etfdata/"
        );

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const contentType = response.headers.get("content-type");
        if (!contentType || !contentType.includes("application/json")) {
          throw new Error("Received non-JSON response");
        }

        const result = await response.json();
        setData(result);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return <div className="text-black1/90">Loading data...</div>;
  }

  if (error) {
    return <div className="text-red-500">{error}</div>;
  }

  if (!data || !Array.isArray(data) || data.length === 0) {
    return <div className="text-black1/90">No data available.</div>;
  }

  // Manually reorder data as [data[1], data[4], data[2], data[3]]
  const dataOrder = [data[1], data[4], data[2], data[3], data[0], data[5]];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-10">
      {dataOrder.map((etfData, index) => {
        const {
          headers = {},
          ticker = "",
          top_10_holdings: topHoldings = [],
          description = {},
        } = etfData || {};

        // Split ticker and format it as TSX:<ticker> if a dot exists
        const formattedTicker = ticker.includes(".")
          ? `TSX:${ticker.split(".")[0]}`
          : ticker;

        return (
          <div
            key={index}
            className="bg-white border border-date/10 rounded-lg px-2 py-3 md:py-6 md:px-8"
          >
            {/* ETF Overview */}
            <h2 className="flex items-center text-[1rem] md:text-[1.6rem] ml-[-7px] frank mb-6 lg:mb-6 font-semibold text-green capitalize">
              <i className="ri-color-filter-fill text-green mr-2 ml-2"></i>
              {headers["ETF Name"] || "ETF Name Not Available"}
            </h2>

            {/* Replace static data with Data4ETFChartTickers */}
            <div className="mb-3">
              <Data4ETFChartTickers ticker={formattedTicker || "N/A"} />
            </div>

            {/* Top 10 Holdings Table */}
            <div className="mt-3">
              <div className="overflow-x-auto bg-zinc-800/2 p-6 rounded-md border border-date/20">
                <h2 className="text-md font-semibold mb-4">Top 10 Holdings</h2>
                {topHoldings.length > 0 ? (
                  <table className="w-full border-collapse text-start border-b border-date/10 mt-2">
                    <thead>
                      <tr>
                        <th className="text-start border-b border-date/10 px-4 py-2 uppercase text-[13px]">
                          Symbol
                        </th>
                        <th className="text-start border-b border-date/10 px-4 py-2 uppercase text-[13px]">
                          Company
                        </th>
                        <th className="text-start border-b border-date/10 px-4 py-2 uppercase text-[13px]">
                          % Assets
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {topHoldings.map((holding, index) => (
                        <tr
                          key={index}
                          className="text-start border-b border-date/10"
                        >
                          <td className="px-4 py-2 text-[13px] text-date font-medium">
                            {holding.Symbol || "N/A"}
                          </td>
                          <td className="px-4 py-2 text-[13px] text-date font-medium">
                            {holding.Company || "N/A"}
                          </td>
                          <td className="px-4 py-2 text-[13px] text-date font-medium">
                            {holding["% Assets"] || "N/A"}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                ) : (
                  <p className="text-date/100">
                    No Top 10 Holdings Data Available
                  </p>
                )}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default Data4ETFChart;
