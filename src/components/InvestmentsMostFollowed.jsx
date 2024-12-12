// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import baseload from "../assets/UTrackerIntraReturn_Img/Baselode.png";
// import bhp from "../assets/UTrackerIntraReturn_Img/BHP.png";
// import bossenergy from "../assets/UTrackerIntraReturn_Img/black-boss-energy.png";
// import cameco from "../assets/UTrackerIntraReturn_Img/black-cameco.png";
// import deepyellow from "../assets/UTrackerIntraReturn_Img/Deep-Yellow.png";
// import denisonmines from "../assets/UTrackerIntraReturn_Img/Denison-Mines.png";
// import efenergy from "../assets/UTrackerIntraReturn_Img/EFEnergy2.png";
// import encorelogo from "../assets/UTrackerIntraReturn_Img/black-encore-energy.png";
// import fissionuranium from "../assets/UTrackerIntraReturn_Img/Fission-Uranium.png";
// import globalxuranium from "../assets/UTrackerIntraReturn_Img/Global-X-Uranium.png";
// import globalatomic from "../assets/UTrackerIntraReturn_Img/GlobalAtomic.png";
// import kazatomprom from "../assets/UTrackerIntraReturn_Img/Kazatomprom2.png";
// import nexge from "../assets/UTrackerIntraReturn_Img/NexGe.png";
// import paladin from "../assets/UTrackerIntraReturn_Img/black-paladin.png";
// import sprottJUMETF from "../assets/UTrackerIntraReturn_Img/Sprott-JUM-ETF.png";
// import sprottPUT from "../assets/UTrackerIntraReturn_Img/Sprott-PUT.png";
// import sprottUMETF from "../assets/UTrackerIntraReturn_Img/Sprott-UM-ETF.png";
// import uec from "../assets/UTrackerIntraReturn_Img/UEC.png";
// import uraniumroyaltycorp from "../assets/UTrackerIntraReturn_Img/Uranium-Royalty-Corp2.png";
// import yellowcake from "../assets/UTrackerIntraReturn_Img/Yellow-Cake.png";
// import peninsulaEnergyLimited from "../assets/UTrackerIntraReturn_Img/peninsula-energy-limited.png";
// import urEnergy from "../assets/UTrackerIntraReturn_Img/UREnergy.png";
// import alligatorEnergy from "../assets/UTrackerIntraReturn_Img/AlligatorEnergy.png";
// import goviex from "../assets/UTrackerIntraReturn_Img/goviex-black.png";
// import atomicMineralsCorp from "../assets/UTrackerIntraReturn_Img/atomic_minerals_logo.png";

// const logos = [
//   { name: "Baselode Energy Corp.", image: baseload },
//   { name: "BHP", image: bhp },
//   { name: "Boss Energy Limited", image: bossenergy },
//   { name: "Cameco Corporation", image: cameco },
//   { name: "Deep Yellow Ltd", image: deepyellow },
//   { name: "Denison Mines Corporation", image: denisonmines },
//   { name: "Energy Fuels Incorporated", image: efenergy },
//   { name: "enCore Energy Corporation", image: encorelogo },
//   { name: "Fission Uranium Corporation", image: fissionuranium },
//   { name: "Global X Uranium Index", image: globalxuranium },
//   { name: "Global Atomic Corporation", image: globalatomic },
//   { name: "Kazatomprom", image: kazatomprom },
//   { name: "NexGen Energy Limited", image: nexge },
//   { name: "Paladin Energy Limited", image: paladin },
//   { name: "Sprott Junior Uranium Miners ETF", image: sprottJUMETF },
//   { name: "Sprott Physical Uranium Trust (SPUT)", image: sprottPUT },
//   { name: "Sprott Uranium Miners ETF", image: sprottUMETF },
//   { name: "Uranium Energy Corporation", image: uec },
//   { name: "Uranium Royalty Corp.", image: uraniumroyaltycorp },
//   { name: "Yellow Cake plc", image: yellowcake },
//   { name: "Peninsula Energy Limited", image: peninsulaEnergyLimited },
//   { name: "Ur-Energy Incorporated", image: urEnergy },
//   { name: "Alligator Energy Limited", image: alligatorEnergy },
//   { name: "GoviEx Uranium Inc", image: goviex },
//   { name: "Atomic Minerals Corp.", image: atomicMineralsCorp },
// ];

// const InvestmentsTopPerformers = () => {
//   const [stocksData, setStocksData] = useState([]);
//   const [error, setError] = useState(null);

//   useEffect(() => {
//     const fetchStocks = async () => {
//       try {
//         const response = await axios.get(
//           "https://web-production-d96b.up.railway.app/api/most-followed-stocks/"
//         );

//         const filteredStocks = response.data.filter(
//           (item) => item.stock_type === "most_followed"
//         );

//         setStocksData(filteredStocks);
//       } catch (err) {
//         console.error("Error fetching stock data:", err);
//         setError("Failed to fetch data. Please try again later.");
//       }
//     };

//     fetchStocks();
//   }, []);

//   // Check if the stock subpage exists
//   const checkSubpageExists = async (stockTicker) => {
//     try {
//       const response = await axios.get(
//         `https://web-production-d96b.up.railway.app/api/stock-details/${stockTicker}`
//       );
//       return response.data.exists ?? true; // Default to true if `exists` field is absent
//     } catch (error) {
//       console.error("Error checking subpage existence:", error);
//       return false;
//     }
//   };

//   // Handle row click to navigate to stock details
//   const handleRowClick = async (stockTicker) => {
//     setErrorMessage(""); // Clear any previous error message
//     console.log(`Checking existence for /stock-details/${stockTicker}`);
//     const exists = await checkSubpageExists(stockTicker);

//     if (exists) {
//       navigate(`/stock-details/${stockTicker}`); // Navigate to the stock details page
//     } else {
//       setErrorMessage(`No details found for stock: ${stockTicker}`); // Set error message
//       setIsModalOpen(true); // Open modal
//     }
//   };

//   // Close the modal
//   const closeModal = () => {
//     setIsModalOpen(false);
//     setErrorMessage("");
//   };

//   return (
//     <div
//       id="performers"
//       className="bg-green/10 border border-date/20 p-2 py-4 md:p-8 rounded-lg mb-7"
//     >
//       {isModalOpen && (
//         <div
//           className="fixed inset-0 flex items-center justify-center bg-black1/50 z-50 transition-colors"
//           onClick={closeModal} // Close modal on clicking outside
//         >
//           <div
//             className="bg-white p-4 rounded shadow-md w-96"
//             onClick={(e) => e.stopPropagation()} // Prevent closing modal on content click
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

//       <h2 className="flex items-center text-[1rem] md:text-[1.4rem] frank mb-6 font-semibold text-black1/90 capitalize">
//         Most Followed Stocks
//       </h2>

//       {error ? (
//         <p className="text-red-500">{error}</p>
//       ) : (
//         <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-6 gap-2 md:gap-3 mt-4">
//           {stocksData.length > 0 ? (
//             stocksData.map((stock, index) => (
//               <div
//                 className="bg-white p-4 rounded-sm border border-date/10 flex flex-col items-center"
//                 key={index}
//                 onClick={() => handleRowClick(stock.ticker)}
//               >
//                 {logos.map((logo, i) => {
//                   if (logo.name === stock.name) {
//                     return (
//                       <img
//                         key={i}
//                         src={logo.image}
//                         alt={logo.name}
//                         className={`${
//                           stock.name === "Cameco Corporation"
//                             ? "h-9 scale-110"
//                             : "h-8"
//                         } ${
//                           stock.name === "enCore Energy Corporation"
//                             ? "h-8"
//                             : "h-7"
//                         } ${
//                           stock.name === "Boss Energy Limited"
//                             ? "h-7 scale-95"
//                             : "h-8"
//                         } ${
//                           stock.name === "Sprott Uranium Miners ETF"
//                             ? "h-8 scale-125"
//                             : "h-8"
//                         } ${
//                           stock.name === "Sprott Junior Uranium Miners ETF"
//                             ? "h-8 scale-110"
//                             : "h-8"
//                         } ${
//                           stock.name === "Sprott Physical Uranium Trust (SPUT)"
//                             ? "h-8 scale-110"
//                             : "h-8"
//                         } ${
//                           stock.name === "Global X Uranium Index"
//                             ? "h-9 scale-105"
//                             : "h-8"
//                         } ${
//                           stock.name === "Alligator Energy Limited"
//                             ? "h-8 scale-95"
//                             : "h-8"
//                         } ${
//                           stock.name === "Global Atomic Corporation"
//                             ? "h-8 scale-95"
//                             : "h-8"
//                         } mb-2`}
//                       />
//                     );
//                   }
//                   return null;
//                 })}

//                 <div className="flex space-x-4 font-semibold text-[13px] md:text-[13.8px] mt-2 text-black1/90">
//                   <span
//                     className={`inline-flex ${
//                       stock.current_price >= 0 ? "text-green" : "text-red-500"
//                     }`}
//                   >
//                     $
//                     {stock.current_price
//                       ? stock.current_price.toFixed(2)
//                       : "N/A"}
//                   </span>
//                   <span
//                     className={`inline-flex ${
//                       stock.intraday_change >= 0 ? "text-green" : "text-red-500"
//                     }`}
//                   >
//                     {stock.intraday_change
//                       ? stock.intraday_change.toFixed(2)
//                       : "N/A"}
//                     %
//                   </span>
//                 </div>
//               </div>
//             ))
//           ) : (
//             <p className="text-lightgray">No most-followed stocks available.</p>
//           )}
//         </div>
//       )}
//     </div>
//   );
// };

// export default InvestmentsTopPerformers;

import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import baseload from "../assets/UTrackerIntraReturn_Img/Baselode.png";
import bhp from "../assets/UTrackerIntraReturn_Img/BHP.png";
import bossenergy from "../assets/UTrackerIntraReturn_Img/black-boss-energy.png";
import cameco from "../assets/UTrackerIntraReturn_Img/black-cameco.png";
import deepyellow from "../assets/UTrackerIntraReturn_Img/Deep-Yellow.png";
import denisonmines from "../assets/UTrackerIntraReturn_Img/Denison-Mines.png";
import efenergy from "../assets/UTrackerIntraReturn_Img/EFEnergy2.png";
import encorelogo from "../assets/UTrackerIntraReturn_Img/black-encore-energy.png";
import fissionuranium from "../assets/UTrackerIntraReturn_Img/Fission-Uranium.png";
import globalxuranium from "../assets/UTrackerIntraReturn_Img/Global-X-Uranium.png";
import globalatomic from "../assets/UTrackerIntraReturn_Img/GlobalAtomic.png";
import kazatomprom from "../assets/UTrackerIntraReturn_Img/Kazatomprom2.png";
import nexge from "../assets/UTrackerIntraReturn_Img/NexGe.png";
import paladin from "../assets/UTrackerIntraReturn_Img/black-paladin.png";
import sprottJUMETF from "../assets/UTrackerIntraReturn_Img/Sprott-JUM-ETF.png";
import sprottPUT from "../assets/UTrackerIntraReturn_Img/Sprott-PUT.png";
import sprottUMETF from "../assets/UTrackerIntraReturn_Img/Sprott-UM-ETF.png";
import uec from "../assets/UTrackerIntraReturn_Img/UEC.png";
import uraniumroyaltycorp from "../assets/UTrackerIntraReturn_Img/Uranium-Royalty-Corp2.png";
import yellowcake from "../assets/UTrackerIntraReturn_Img/Yellow-Cake.png";
import peninsulaEnergyLimited from "../assets/UTrackerIntraReturn_Img/peninsula-energy-limited.png";
import urEnergy from "../assets/UTrackerIntraReturn_Img/UREnergy.png";
import alligatorEnergy from "../assets/UTrackerIntraReturn_Img/AlligatorEnergy.png";
import goviex from "../assets/UTrackerIntraReturn_Img/goviex-black.png";
import atomicMineralsCorp from "../assets/UTrackerIntraReturn_Img/atomic_minerals_logo.png";
import bannermanEnergy from "../assets/UTrackerIntraReturn_Img/Bannerman-Energy-Ltd.png";
import deepYellow from "../assets/UTrackerIntraReturn_Img/Deep-Yellow-Limited.png";

const logos = [
  { name: "Baselode Energy Corp.", image: baseload },
  { name: "BHP", image: bhp },
  { name: "Boss Energy Limited", image: bossenergy },
  { name: "Cameco Corporation", image: cameco },
  { name: "Deep Yellow Ltd", image: deepyellow },
  { name: "Denison Mines Corporation", image: denisonmines },
  { name: "Energy Fuels Incorporated", image: efenergy },
  { name: "enCore Energy Corporation", image: encorelogo },
  { name: "Fission Uranium Corporation", image: fissionuranium },
  { name: "Global X Uranium Index", image: globalxuranium },
  { name: "Global Atomic Corporation", image: globalatomic },
  { name: "Kazatomprom", image: kazatomprom },
  { name: "NexGen Energy Limited", image: nexge },
  { name: "Paladin Energy Limited", image: paladin },
  { name: "Sprott Junior Uranium Miners ETF", image: sprottJUMETF },
  { name: "Sprott Physical Uranium Trust (SPUT)", image: sprottPUT },
  { name: "Sprott Uranium Miners ETF", image: sprottUMETF },
  { name: "Uranium Energy Corporation", image: uec },
  { name: "Uranium Royalty Corp.", image: uraniumroyaltycorp },
  { name: "Yellow Cake plc", image: yellowcake },
  { name: "Peninsula Energy Limited", image: peninsulaEnergyLimited },
  { name: "Ur-Energy Incorporated", image: urEnergy },
  { name: "Alligator Energy Limited", image: alligatorEnergy },
  { name: "GoviEx Uranium Inc", image: goviex },
  { name: "Atomic Minerals Corp.", image: atomicMineralsCorp },
  { name: "Bannerman Energy Ltd", image: bannermanEnergy },
  { name: "Deep Yellow Limited", image: deepYellow },
];

const InvestmentsTopPerformers = () => {
  const [stocksData, setStocksData] = useState([]);
  const [error, setError] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const navigate = useNavigate();

  // Fetch stocks data
  useEffect(() => {
    const fetchStocks = async () => {
      try {
        const response = await axios.get(
          "https://web-production-d96b.up.railway.app/api/most-followed-stocks/"
        );
        const filteredStocks = response.data.filter(
          (item) => item.stock_type === "most_followed"
        );
        setStocksData(filteredStocks);
      } catch (err) {
        console.error("Error fetching stock data:", err);
        setError("Failed to fetch data. Please try again later.");
      }
    };
    fetchStocks();
  }, []);

  // Check if stock details page exists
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

  // Handle navigation to stock details
  const handleRowClick = async (stockTicker) => {
    setErrorMessage(""); // Clear any previous error messages
    const exists = await checkSubpageExists(stockTicker);

    if (exists) {
      navigate(`/stock-details/${stockTicker}`);
    } else {
      setErrorMessage(`No details found for stock: ${stockTicker}`);
      setIsModalOpen(true);
    }
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setErrorMessage("");
  };

  return (
    <div
      id="performers"
      className="bg-green/10 border border-date/20 p-2 py-4 md:p-8 rounded-lg mb-7"
    >
      {isModalOpen && (
        <div
          className="fixed inset-0 flex items-center justify-center bg-black1/50 z-50 transition-colors"
          onClick={closeModal}
        >
          <div
            className="bg-white p-4 rounded shadow-md w-96"
            onClick={(e) => e.stopPropagation()}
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

      <h2 className="flex items-center text-[1rem] md:text-[1.4rem] frank mb-6 font-semibold text-black1/90 capitalize">
        Most Followed Stocks
      </h2>

      {error ? (
        <p className="text-red-500">{error}</p>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-6 gap-2 md:gap-3 mt-4">
          {stocksData.length > 0 ? (
            stocksData.map((stock, index) => (
              <div
                className="bg-white p-4 rounded-sm border border-date/10 flex flex-col items-center cursor-pointer"
                key={index}
                onClick={() => handleRowClick(stock.ticker)}
              >
                {logos.map((logo, i) => {
                  if (logo.name === stock.name) {
                    return (
                      <img
                        key={i}
                        src={logo.image}
                        alt={logo.name}
                        className={`${
                          stock.name === "Cameco Corporation"
                            ? "h-9 scale-110"
                            : "h-8"
                        } ${
                          stock.name === "enCore Energy Corporation"
                            ? "h-8"
                            : "h-7"
                        } ${
                          stock.name === "Boss Energy Limited"
                            ? "h-7 scale-95"
                            : "h-8"
                        } ${
                          stock.name === "Sprott Uranium Miners ETF"
                            ? "h-8 scale-125"
                            : "h-8"
                        } ${
                          stock.name === "Sprott Junior Uranium Miners ETF"
                            ? "h-8 scale-110"
                            : "h-8"
                        } ${
                          stock.name === "Sprott Physical Uranium Trust (SPUT)"
                            ? "h-8 scale-110"
                            : "h-8"
                        } ${
                          stock.name === "Global X Uranium Index"
                            ? "h-9 scale-105"
                            : "h-8"
                        } ${
                          stock.name === "Alligator Energy Limited"
                            ? "h-8 scale-95"
                            : "h-8"
                        } 
                        ${
                          stock.name === "Bannerman Energy Ltd"
                            ? "h-6 scale-75"
                            : "h-8"
                        }
                        ${
                          stock.name === "Global Atomic Corporation"
                            ? "h-8 scale-95"
                            : "h-8"
                        } mb-2`}
                      />
                    );
                  }
                  return null;
                })}

                <div className="flex space-x-4 font-semibold text-[13px] md:text-[13.8px] mt-2 text-black1/90">
                  {/* <span
                    className={`inline-flex ${
                      stock.current_price >= 0 ? "text-green" : "text-red-500"
                    }`}
                  >
                    ${stock.current_price?.toFixed(2) ?? "0.00"}
                  </span> */}
                  <span className="inline-flex">
                    ${stock.current_price?.toFixed(2) ?? "0.00"}
                  </span>

                  <span
                    className={`inline-flex ${
                      stock.intraday_change >= 0 ? "text-green" : "text-red-500"
                    }`}
                  >
                    ${stock.intraday_change?.toFixed(2) ?? "0.00"}
                  </span>
                  <span
                    className={`inline-flex ${
                      stock.intraday_percentage >= 0
                        ? "text-green"
                        : "text-red-500"
                    }`}
                  >
                    {stock.intraday_percentage?.toFixed(2) ?? "0.00"}%
                  </span>
                </div>
              </div>
            ))
          ) : (
            <p className="text-lightgray">No most-followed stocks available.</p>
          )}
        </div>
      )}
    </div>
  );
};

export default InvestmentsTopPerformers;
