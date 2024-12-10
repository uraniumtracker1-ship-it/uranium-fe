// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import { useNavigate } from "react-router-dom";

// const HomeLMostPopularIntradayReturn = () => {
//   const [stockData, setStockData] = useState([]); // State to store stock data
//   const navigate = useNavigate(); // React Router's navigation hook

//   // Fetch data from the API
//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         const response = await axios.get(
//           "https://web-production-d96b.up.railway.app/api/most-followed-stocks/",
//           {
//             params: { stock_type: "most_popular" }, // Send stock_type parameter
//           }
//         );
//         setStockData(response.data); // Update state with API response
//       } catch (error) {
//         console.error("Error fetching data:", error);
//       }
//     };

//     fetchData();
//   }, []);

//   // Handle row click to navigate to stock details
//   const handleRowClick = (stockTicker) => {
//     console.log(`Navigating to /stock-details/${stockTicker}`);
//     navigate(`/stock-details/${stockTicker}`); // Redirect to stock details page
//   };

//   return (
//     <div className="w-full">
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
//           {stockData.slice(0, 10).map((stock) => (
//             <tr
//               key={stock.ticker}
//               onClick={() => handleRowClick(stock.ticker)}
//               className="border-b border-gray-200 cursor-pointer hover:bg-gray-100"
//             >
//               <td className="py-2">
//                 <div>
//                   <strong className="text-green">{stock.ticker}</strong>
//                 </div>
//                 <div className="text-black1/70">{stock.name || "N/A"}</div>
//               </td>
//               <td className="py-2 text-right">
//                 <div>
//                   $
//                   {typeof stock.current_price === "number" &&
//                   !isNaN(stock.current_price)
//                     ? stock.current_price.toFixed(2)
//                     : "N/A"}
//                 </div>
//                 <div
//                   className={`${
//                     typeof stock.intraday_change === "number" &&
//                     stock.intraday_change < 0
//                       ? "text-red-600"
//                       : "text-green"
//                   }`}
//                 >
//                   {typeof stock.intraday_change === "number" &&
//                   !isNaN(stock.intraday_change)
//                     ? stock.intraday_change.toFixed(2)
//                     : "N/A"}
//                   %
//                 </div>
//               </td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   );
// };

// export default HomeLMostPopularIntradayReturn;

// ============ error handled for unavailable stocks ============================================

import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const HomeLMostPopularIntradayReturn = () => {
  const [stockData, setStockData] = useState([]); // State to store stock data
  const [errorMessage, setErrorMessage] = useState(""); // State to store error message
  const [isModalOpen, setIsModalOpen] = useState(false); // State to control modal visibility
  const navigate = useNavigate(); // React Router's navigation hook

  // Fetch data from the API
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(
          "https://web-production-d96b.up.railway.app/api/most-followed-stocks/",
          {
            params: { stock_type: "most_popular" }, // API parameter for stock type
          }
        );
        setStockData(response.data); // Set state with fetched data
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    fetchData();
  }, []);

  // Check if the stock subpage exists
  const checkSubpageExists = async (stockTicker) => {
    try {
      const response = await axios.get(
        `https://web-production-d96b.up.railway.app/api/stock-details/${stockTicker}`
      );
      return response.data.exists ?? true; // Default to true if `exists` field is absent
    } catch (error) {
      console.error("Error checking subpage existence:", error);
      return false;
    }
  };

  // Handle row click to navigate to stock details
  const handleRowClick = async (stockTicker) => {
    setErrorMessage(""); // Clear any previous error message
    console.log(`Checking existence for /stock-details/${stockTicker}`);
    const exists = await checkSubpageExists(stockTicker);

    if (exists) {
      navigate(`/stock-details/${stockTicker}`); // Navigate to the stock details page
    } else {
      setErrorMessage(`No details found for stock: ${stockTicker}`); // Set error message
      setIsModalOpen(true); // Open modal
    }
  };

  // Close the modal
  const closeModal = () => {
    setIsModalOpen(false);
    setErrorMessage("");
  };

  return (
    <div className="w-full">
      {isModalOpen && (
        <div
          className="fixed inset-0 flex items-center justify-center bg-black1/50 z-50 transition-colors"
          onClick={closeModal} // Close modal on clicking outside
        >
          <div
            className="bg-white p-4 rounded shadow-md w-96"
            onClick={(e) => e.stopPropagation()} // Prevent closing modal on content click
          >
            <h2 className="text-lg font-bold mb-2">Oops!</h2>
            <p className="text-sm mb-4">{errorMessage}</p>
            <button
              className="px-3 py-1 text-sm bg-red-500 text-white rounded hover:bg-red-600"
              onClick={closeModal}
            >
              Close
            </button>
          </div>
        </div>
      )}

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
          {stockData
            .slice()
            .sort((a, b) => b.intraday_percentage - a.intraday_percentage) // Sort by intraday percentage
            .slice(0, 10)
            .map((stock) => (
              <tr
                key={stock.ticker}
                onClick={() => handleRowClick(stock.ticker)}
                className="border-b border-gray-200 cursor-pointer hover:bg-gray-100"
              >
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
                      : "0.00"}
                  </div>
                  <div
                    className={`${
                      typeof stock.intraday_percentage === "number" &&
                      stock.intraday_percentage < 0
                        ? "text-red-600"
                        : "text-green"
                    }`}
                  >
                    {typeof stock.intraday_percentage === "number" &&
                    !isNaN(stock.intraday_percentage)
                      ? stock.intraday_percentage.toFixed(2)
                      : "0.00"}
                    %
                  </div>
                </td>
              </tr>
            ))}
        </tbody>
      </table>
      {/* View More Link */}
      <div className="mt-4 text-left">
        <a
          href="/investments"
          className="inline-flex items-center text-sm font-bold text-green hover:underline"
        >
          View More
          <span className="ml-1">&gt;</span>
        </a>
      </div>
    </div>
  );
};

export default HomeLMostPopularIntradayReturn;

// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import LivePrice from "../components/LivePrice"

// const HomeLMostPopularIntradayReturn = () => {
//   const [stockData, setStockData] = useState([]); // State to store stock data
//   const [selectedTicker, setSelectedTicker] = useState(null); // State to track the selected ticker

//   // Fetch data from the API
//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         const response = await axios.get(
//           "https://web-production-d96b.up.railway.app/api/most-followed-stocks/",
//           { params: { stock_type: "most_popular" } }
//         );
//         setStockData(response.data); // Set state with fetched data
//       } catch (error) {
//         console.error("Error fetching data:", error);
//       }
//     };

//     fetchData();
//   }, []);

//   return (
//     <div className="w-full">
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
//           {stockData.slice(0, 10).map((stock) => (
//             <tr
//               key={stock.ticker}
//               onClick={() => setSelectedTicker(stock.ticker)} // Set the selected ticker on row click
//               className="border-b border-gray-200 cursor-pointer hover:bg-gray-100"
//             >
//               <td className="py-2">
//                 <div>
//                   <strong className="text-green">{stock.ticker}</strong>
//                 </div>
//                 <div className="text-black1/70">{stock.name || "N/A"}</div>
//               </td>
//               <td className="py-2 text-right">
//                 <div>
//                   $
//                   {typeof stock.current_price === "number" &&
//                   !isNaN(stock.current_price)
//                     ? stock.current_price.toFixed(2)
//                     : "0.00"}
//                 </div>
//                 <div
//                   className={`${
//                     typeof stock.intraday_percentage === "number" &&
//                     stock.intraday_percentage < 0
//                       ? "text-red-600"
//                       : "text-green"
//                   }`}
//                 >
//                   {typeof stock.intraday_percentage === "number" &&
//                   !isNaN(stock.intraday_percentage)
//                     ? stock.intraday_percentage.toFixed(2)
//                     : "0.00"}
//                   %
//                 </div>
//                 {/* Render TradingViewWidget dynamically below the price */}
//                 {selectedTicker === stock.ticker && (
//                   <div className="mt-2">
//                     <TradingViewWidget symbol={stock.ticker} />
//                   </div>
//                 )}
//               </td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   );
// };

// export default HomeLMostPopularIntradayReturn;

// import React, { useEffect, useState, useRef } from "react";
// import axios from "axios";
// import { useNavigate } from "react-router-dom";

// const TradingViewWidget = ({ ticker }) => {
//   const containerRef = useRef(null);

//   useEffect(() => {
//     let scriptElement = null;

//     const loadWidget = () => {
//       // Clear any existing content
//       if (containerRef.current) {
//         containerRef.current.innerHTML = "";

//         // Create script element
//         scriptElement = document.createElement("script");
//         scriptElement.src =
//           "https://s3.tradingview.com/external-embedding/embed-widget-single-quote.js";
//         scriptElement.type = "text/javascript";
//         scriptElement.async = true;
//         scriptElement.innerHTML = JSON.stringify({
//           symbol: ticker,
//           width: "100%",
//           locale: "en",
//           colorTheme: "light",
//           isTransparent: true,
//         });

//         // Append script to container
//         containerRef.current.appendChild(scriptElement);

//         // Add event listener to prevent default link behavior
//         const handleClick = (e) => {
//           const target = e.target.closest("a");
//           if (target) {
//             e.preventDefault();
//             e.stopPropagation();
//           }
//         };

//         containerRef.current.addEventListener("click", handleClick);

//         // Store the event listener for cleanup
//         containerRef.current.clickHandler = handleClick;
//       }
//     };

//     // Load widget after a short delay to ensure container is ready
//     const timeoutId = setTimeout(loadWidget, 100);

//     // Cleanup function
//     return () => {
//       clearTimeout(timeoutId);
//       if (scriptElement) {
//         scriptElement.remove();
//       }
//       // Remove the event listener
//       if (containerRef.current && containerRef.current.clickHandler) {
//         containerRef.current.removeEventListener(
//           "click",
//           containerRef.current.clickHandler
//         );
//       }
//     };
//   }, [ticker]);

//   return <div ref={containerRef} style={{ pointerEvents: "none" }} />;
// };
// const HomeLMostPopularIntradayReturn = () => {
//   const [stockData, setStockData] = useState([]);
//   const [errorMessage, setErrorMessage] = useState("");
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const navigate = useNavigate();

//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         const response = await axios.get(
//           "https://web-production-d96b.up.railway.app/api/most-followed-stocks/",
//           {
//             params: { stock_type: "most_popular" },
//           }
//         );
//         setStockData(response.data);
//       } catch (error) {
//         console.error("Error fetching data:", error);
//       }
//     };

//     fetchData();
//   }, []);

//   const checkSubpageExists = async (stockTicker) => {
//     try {
//       const response = await axios.get(
//         `https://web-production-d96b.up.railway.app/api/stock-details/${stockTicker}`
//       );
//       return response.data.exists ?? true;
//     } catch (error) {
//       console.error("Error checking subpage existence:", error);
//       return false;
//     }
//   };

//   const handleRowClick = async (stockTicker) => {
//     setErrorMessage("");
//     const exists = await checkSubpageExists(stockTicker);

//     if (exists) {
//       // Open in new tab using React Router
//       const newWindow = window.open("", "_blank");
//       newWindow.location.href = `/stock-details/${stockTicker}`;
//     } else {
//       setErrorMessage(`No details found for stock: ${stockTicker}`);
//       setIsModalOpen(true);
//     }
//   };

//   const closeModal = () => {
//     setIsModalOpen(false);
//     setErrorMessage("");
//   };

//   return (
//     <div className="w-full">
//       {isModalOpen && (
//         <div
//           className="fixed inset-0 flex items-center justify-center bg-black1/50 z-50 transition-colors"
//           onClick={closeModal}
//         >
//           <div
//             className="bg-white p-4 rounded shadow-md w-96"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <h2 className="text-lg font-bold mb-2">Oops!</h2>
//             <p className="text-sm mb-4">{errorMessage}</p>
//             <button
//               className="px-3 py-1 text-sm bg-red-500 text-white rounded hover:bg-red-600"
//               onClick={closeModal}
//             >
//               Close
//             </button>
//           </div>
//         </div>
//       )}

//       <table className="w-full text-left text-sm font-sans">
//         <thead>
//           <tr>
//             {/* <th className="pb-2 text-xs font-medium text-black1/60">COMPANY</th> */}
//             {/* <th className="pb-2 text-xs font-medium text-black1/60 text-right">
//               WIDGET
//             </th> */}
//           </tr>
//         </thead>
//         <tbody>
//           {stockData.slice(0, 5).map((stock) => (
//             <tr
//               key={stock.ticker}
//               onClick={() => handleRowClick(stock.ticker)}
//               className="border-b border-gray-200 cursor-pointer hover:bg-gray-100"
//             >
//               {/* <td className="py-2">
//                 <div>
//                   <strong className="text-green">{stock.ticker}</strong>
//                 </div>
//                 <div className="text-black1/70">{stock.name || "N/A"}</div>
//               </td> */}
//               {/* <td className="pt-7 text-right border">
//                 <TradingViewWidget ticker={stock.ticker} />
//               </td> */}
//               <td
//                 className="pt-7 text-right border cursor-pointer hover:bg-gray-100"
//                 onClick={() => handleRowClick(stock.ticker)}
//               >
//                 <TradingViewWidget ticker={stock.ticker} />
//               </td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//       <div className="mt-4 text-left">
//         <a
//           href="/investments"
//           className="inline-flex items-center text-sm font-bold text-green hover:underline"
//         >
//           View More
//           <span className="ml-1">&gt;</span>
//         </a>
//       </div>
//     </div>
//   );
// };

// export default HomeLMostPopularIntradayReturn;
