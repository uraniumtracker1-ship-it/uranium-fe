// import React, { useEffect, useState } from "react";
// import axios from "axios";

// const HomeLIntradayReturn = () => {
//   const [stockData, setStockData] = useState([]);

//   // Fetch data from the API
//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         const response = await axios.get(
//           "https://web-production-d96b.up.railway.app/api/most-followed-stocks/"
//         );
//         setStockData(response.data);
//       } catch (error) {
//         console.error("Error fetching data:", error);
//       }
//     };
//     fetchData();
//   }, []);

//   return (
//     <div className="">
//       <table className="w-full text-left text-sm font-sans">
//         <thead>
//           <tr>
//             <th className="pb-2 text-xs font-medium text-black1/60">COMPANY</th>
//             <th className="pb-2 text-xs font-medium text-black1/60 text-right">
//               PRICE
//             </th>
//           </tr>
//         </thead>
//         <tbody>
//           {stockData.slice(0, 8).map((stock) => (
//             <tr key={stock.ticker} className="border-b border-gray-200">
//               <td className="py-2">
//                 <div>
//                   <strong className="text-green">{stock.ticker}</strong>
//                 </div>
//                 <div className="text-black1/70">{stock.name}</div>
//               </td>
//               <td className="py-2 text-right">
//                 <div>${stock.current_price.toFixed(2)}</div>
//                 <div
//                   className={`${
//                     stock.intraday_percentage < 0
//                       ? "text-red-600"
//                       : "text-green-600"
//                   }`}
//                 >
//                   {stock.intraday_percentage.toFixed(2)}%
//                 </div>
//               </td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   );
// };

// export default HomeLIntradayReturn;

import React, { useEffect, useState } from "react";
import axios from "axios";

const HomeLMostPopularIntradayReturn = () => {
  const [stockData, setStockData] = useState([]);

  // Fetch data from the API
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(
          "https://web-production-d96b.up.railway.app/api/most-followed-stocks/",
          {
            params: { stock_type: "most_popular" }, // Send stock_type parameter
          }
        );
        setStockData(response.data);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };
    fetchData();
  }, []);

  return (
    <div className="">
      <table className="w-full text-left text-sm font-sans">
        <thead>
          <tr>
            <th className="pb-2 text-xs font-medium text-black1/60">COMPANY</th>
            <th className="pb-2 text-xs font-medium text-black1/60 text-right">
              PRICE
            </th>
          </tr>
        </thead>
        <tbody>
          {stockData.slice(0, 10).map((stock) => (
            <tr key={stock.ticker} className="border-b border-gray-200">
              <td className="py-2">
                <div>
                  <strong className="text-green">{stock.ticker}</strong>
                </div>
                <div className="text-black1/70">{stock.name || "N/A"}</div>
              </td>
              <td className="py-2 text-right">
                <div>
                  $
                  {typeof stock.current_price === "number" &&
                  !isNaN(stock.current_price)
                    ? stock.current_price.toFixed(2)
                    : "N/A"}
                </div>
                <div
                  className={`${
                    typeof stock.intraday_change === "number" &&
                    stock.intraday_change < 0
                      ? "text-red-600"
                      : "text-green"
                  }`}
                >
                  {typeof stock.intraday_change === "number" &&
                  !isNaN(stock.intraday_change)
                    ? stock.intraday_change.toFixed(2)
                    : "N/A"}
                  %
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default HomeLMostPopularIntradayReturn;
