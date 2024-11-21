// import React, { useEffect, useState } from "react";
// import axios from "axios";

// const HomeLMostActiveByDollarVolume = () => {
//   const [stocks, setStocks] = useState([]);
//   const [error, setError] = useState(null); // To handle errors gracefully

//   useEffect(() => {
//     const fetchStocks = async () => {
//       try {
//         const response = await axios.get(
//           "https://web-production-d96b.up.railway.app/api/most-followed-stocks/"
//         );

//         // Filter stocks with stock_type 'most_followed' and non-zero volume
//         const stockData = response.data
//           .filter(
//             (item) => item.stock_type === "most_followed" && item.volume > 0 // Skip stocks with 0 volume
//           )
//           .slice(0, 10) // Get only the first 10 stocks
//           .map((item) => ({
//             symbol: item.ticker,
//             volume: item.volume, // Fetch volume instead of intraday change
//           }));

//         setStocks(stockData);
//       } catch (err) {
//         console.error("Error fetching stock data:", err);
//         setError("Failed to fetch stock data. Please try again later.");
//       }
//     };

//     fetchStocks();
//   }, []);

//   if (error) {
//     return (
//       <div className="mt-3 bg-white text-center text-red-500">{error}</div>
//     );
//   }

//   return (
//     <div className="mt-3 bg-white">
//       <div className="border-l-4 border-yellow-500 pl-2 mb-3">
//         <div className="font-bold text-gray-800">
//           Top 10 Most Active Stocks by Volume
//         </div>
//         <div className="text-[12px] text-lightgray mt-0.5">
//           Stocks with the highest volume.
//         </div>
//       </div>

//       <div className="grid grid-cols-3 gap-2">
//         {stocks.map((stock) => (
//           <div
//             key={stock.symbol}
//             className="flex items-center justify-between px-2 py-1.5
//               border border-gray-200 rounded
//               border-l-[3px] border-l-blue-500" // Apply blue border to the left side
//           >
//             <span className="text-[13px] font-bold text-gray-900">
//               {stock.symbol}
//             </span>
//             <span className="text-[13px] text-gray-700">
//               {typeof stock.volume === "number" && !isNaN(stock.volume)
//                 ? stock.volume.toLocaleString()
//                 : "N/A"}{" "}
//               {/* Display 'N/A' if volume is invalid */}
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
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchStocks = async () => {
      try {
        const response = await axios.get(
          "https://web-production-d96b.up.railway.app/api/most-followed-stocks/"
        );

        // Filter, sort by volume in descending order, and select the top 10 stocks
        const stockData = response.data
          .filter(
            (item) => item.stock_type === "most_followed" && item.volume > 0
          )
          .sort((a, b) => b.volume - a.volume) // Sort in descending order of volume
          .slice(0, 10) // Select top 10 stocks
          .map((item) => ({
            symbol: item.ticker,
            volume: item.volume,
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
          Top 10 Most Active Stocks by Volume
        </div>
        <div className="text-[12px] text-lightgray mt-0.5">
          Stocks with the highest volume.
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2">
        {stocks.map((stock) => (
          <div
            key={stock.symbol}
            className="flex items-center justify-between px-2 py-1.5 
              border border-gray-200 rounded
              border-l-[3px] border-l-blue-500"
          >
            <span className="text-[13px] font-bold text-gray-900">
              {stock.symbol}
            </span>
            <span className="text-[13px] text-gray-700">
              {typeof stock.volume === "number" && !isNaN(stock.volume)
                ? stock.volume.toLocaleString()
                : "N/A"}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HomeLMostActiveByDollarVolume;
