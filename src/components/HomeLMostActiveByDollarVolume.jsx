// import React, { useEffect, useState } from "react";
// import axios from "axios";

// const HomeLMostActiveByDollarVolume = () => {
//   const [stocks, setStocks] = useState([]);

//   useEffect(() => {
//     const fetchStocks = async () => {
//       try {
//         const response = await axios.get(
//           "https://web-production-d96b.up.railway.app/api/most-followed-stocks/"
//         );
//         // Extracting only the necessary data
//         const stockData = response.data.map((item) => ({
//           symbol: item.ticker,
//           change: `${
//             item.intraday_change >= 0 ? "+" : ""
//           }${item.intraday_change.toFixed(2)}%`,
//         }));
//         setStocks(stockData);
//       } catch (error) {
//         console.error("Error fetching stock data:", error);
//       }
//     };

//     fetchStocks();
//   }, []);

//   return (
//     <div className="mt-3 bg-white">
//       <div className="border-l-4 border-yellow-500 pl-2 mb-3">
//         <div className="font-bold text-gray-800">
//           Most Active By Dollar Volume
//         </div>
//         <div className="text-[11px] text-gray-400 mt-0.5">
//           Data as of Nov 7, 2024 7:59 PM ET
//         </div>
//       </div>

//       <div className="grid grid-cols-3 gap-2">
//         {stocks.map((stock) => (
//           <div
//             key={stock.symbol}
//             className={`flex items-center justify-between px-2 py-1.5
//               border border-gray-200 rounded
//               border-l-[3px]
//               ${
//                 stock.change.startsWith("+")
//                   ? "border-l-green"
//                   : "border-l-red-500"
//               }`}
//           >
//             <span className="text-[13px] font-bold text-gray-900">
//               {stock.symbol}
//             </span>
//             <span
//               className={`text-[13px] ${
//                 stock.change.startsWith("+") ? "text-green" : "text-red-500"
//               }`}
//             >
//               {stock.change}
//             </span>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default HomeLMostActiveByDollarVolume;
import React, { useEffect, useState } from "react";
import axios from "axios";

const HomeLMostActiveByDollarVolume = () => {
  const [stocks, setStocks] = useState([]);
  const [error, setError] = useState(null); // To handle errors gracefully

  useEffect(() => {
    const fetchStocks = async () => {
      try {
        const response = await axios.get(
          "https://web-production-d96b.up.railway.app/api/most-followed-stocks/"
        );

        const stockData = response.data.slice(0, 10).map((item) => ({
          symbol: item.ticker,
          change:
            item.intraday_change != null
              ? `${
                  item.intraday_change >= 0 ? "+" : ""
                }${item.intraday_change.toFixed(2)}%`
              : "N/A", // Handle null or undefined values
        }));

        setStocks(stockData);
      } catch (err) {
        console.error("Error fetching stock data:", err);
        setError("Failed to fetch stock data. Please try again later.");
      }
    };

    fetchStocks();
  }, []);

  if (error) {
    return (
      <div className="mt-3 bg-white text-center text-red-500">{error}</div>
    );
  }

  return (
    <div className="mt-3 bg-white">
      <div className="border-l-4 border-yellow-500 pl-2 mb-3">
        <div className="font-bold text-gray-800">
          Top 10 Most Active Stocks by Intraday Change
        </div>
        <div className="text-[12px] text-lightgray mt-0.5">
          Stocks with the highest intraday price changes.
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2">
        {stocks.map((stock) => (
          <div
            key={stock.symbol}
            className={`flex items-center justify-between px-2 py-1.5 
              border border-gray-200 rounded
              border-l-[3px]
              ${
                stock.change.startsWith("+")
                  ? "border-l-green"
                  : "border-l-red-500"
              }`}
          >
            <span className="text-[13px] font-bold text-gray-900">
              {stock.symbol}
            </span>
            <span
              className={`text-[13px] ${
                stock.change.startsWith("+") ? "text-green" : "text-red-500"
              }`}
            >
              {stock.change}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HomeLMostActiveByDollarVolume;
