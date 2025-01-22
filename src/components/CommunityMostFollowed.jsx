// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import { useNavigate } from "react-router-dom";
// import { INVESTMENT_MOST_FOLLOWED } from "../api/uraniumAPI";
// import { STOCK_TICKER_DETAIL } from "../api/uraniumAPI";

// const MostFollowed = () => {
//   const [stocks, setStocks] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [errorMessage, setErrorMessage] = useState("");
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const navigate = useNavigate();

//   useEffect(() => {
//     const fetchStocks = async () => {
//       try {
//         const response = await axios.get(INVESTMENT_MOST_FOLLOWED);
//         setStocks(response.data);
//       } catch (error) {
//         console.error("Error fetching most followed stocks:", error);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchStocks();
//   }, []);

//   const checkSubpageExists = async (stockTicker) => {
//     try {
//       const response = await axios.get(`${STOCK_TICKER_DETAIL}${stockTicker}`);
//       return response.data.exists ?? true;
//     } catch (error) {
//       console.error("Error checking stock details page existence:", error);
//       return false;
//     }
//   };

//   const handleStockClick = async (stockTicker) => {
//     setErrorMessage("");
//     const exists = await checkSubpageExists(stockTicker);

//     if (exists) {
//       window.scrollTo({ top: 0, behavior: "smooth" });
//       navigate(`/stock-details/${stockTicker}`);
//     } else {
//       setErrorMessage(`Details for ${stockTicker} are not available.`);
//       setIsModalOpen(true);
//     }
//   };

//   const closeModal = () => {
//     setIsModalOpen(false);
//     setErrorMessage("");
//   };

//   if (loading) {
//     return (
//       <div className="text-center text-sm font-medium text-gray-600">
//         Loading Most Followed Stocks...
//       </div>
//     );
//   }

//   return (
//     <div className=" text-gray-800">
//       {isModalOpen && (
//         <div
//           className="fixed inset-0 flex items-center justify-center bg-black/50 z-50"
//           onClick={closeModal}
//         >
//           <div
//             className="bg-white p-4 rounded shadow-md w-80"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <h2 className="text-base font-semibold text-red-600 mb-2">Error</h2>
//             <p className="text-xs text-gray-600 mb-3">{errorMessage}</p>
//             <button
//               className="px-3 py-1 bg-red-500 text-white text-xs rounded hover:bg-red-600"
//               onClick={closeModal}
//             >
//               Close
//             </button>
//           </div>
//         </div>
//       )}

//       <h1 className="text-lg font-bold mb-4">Most Followed Stocks</h1>
//       <div>
//         {stocks.slice(0, 12).map((stock) => (
//           <div
//             key={stock.id}
//             className="flex justify-between items-center py-2 px-1 my-2 rounded bg-gray-50 cursor-pointer"
//             onClick={() => handleStockClick(stock.ticker)}
//           >
//             <div>
//               <p className="text-sm font-bold text-green2">
//                 {stock.ticker || "N/A"}
//               </p>
//               <p className="text-xs text-gray-600">{stock.name || "N/A"}</p>
//             </div>
//             <div className="text-right">
//               <p className="text-sm font-medium">
//                 $
//                 {stock.current_price !== null
//                   ? stock.current_price.toFixed(2)
//                   : "0.00"}
//               </p>
//               <p
//                 className={`text-xs ${
//                   stock.intraday_percentage >= 0
//                     ? "text-green2"
//                     : "text-red-500"
//                 }`}
//               >
//                 {stock.intraday_percentage !== null
//                   ? `${stock.intraday_percentage.toFixed(2)}%`
//                   : "0.00%"}
//               </p>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default MostFollowed;

import React, { useEffect, useState } from "react";
import axios from "axios";
import { INVESTMENT_MOST_FOLLOWED } from "../api/uraniumAPI";

const MostFollowed = ({ setSearchQuery, filterPosts }) => {
  const [stocks, setStocks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStocks = async () => {
      try {
        const response = await axios.get(INVESTMENT_MOST_FOLLOWED);
        setStocks(response.data);
      } catch (error) {
        console.error("Error fetching most followed stocks:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchStocks();
  }, []);

  const handleStockClick = (stock) => {
    // Update search query with stock ticker as a cashtag
    const searchTerm = stock.ticker;
    setSearchQuery(searchTerm);
    // Trigger the search/filter
    filterPosts(searchTerm);
  };

  if (loading) {
    return (
      <div className="text-center text-sm font-medium text-gray-600">
        Loading Most Followed Stocks...
      </div>
    );
  }

  return (
    <div className="text-gray-800">
      <h1 className="text-lg font-bold mb-4">Most Followed Stocks</h1>
      <div>
        {stocks.slice(0, 12).map((stock) => (
          <div
            key={stock.id}
            className="flex justify-between items-center py-2 px-1 my-2 rounded bg-gray-50 cursor-pointer hover:bg-gray-100"
            onClick={() => handleStockClick(stock)}
          >
            <div>
              <p className="text-sm font-bold text-green2">
                {stock.ticker || "N/A"}
              </p>
              <p className="text-xs text-gray-600">{stock.name || "N/A"}</p>
            </div>
            <div className="text-right">
              <p className="text-sm font-medium">
                $
                {stock.current_price !== null
                  ? stock.current_price.toFixed(2)
                  : "0.00"}
              </p>
              <p
                className={`text-xs ${
                  stock.intraday_percentage >= 0
                    ? "text-green2"
                    : "text-red-500"
                }`}
              >
                {stock.intraday_percentage !== null
                  ? `${stock.intraday_percentage.toFixed(2)}%`
                  : "0.00%"}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MostFollowed;
