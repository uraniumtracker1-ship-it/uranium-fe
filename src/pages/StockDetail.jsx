// import React, { useEffect, useState } from "react";
// import { useParams } from "react-router-dom"; // Import useParams hook
// import StockDetailNewsSec from "../components/StockDetailNewsSec";
// import StockDetailNewsVideoSec from "../components/StockDetailNewsVideoSec";
// import Footer from "../components/Footer";
// import StockDetailChart from "../components/StockDetailChart";
// import MostFollowed from "../components/StockDetailMostFollowed";
// // import TopGainers from "../components/StockDetailTopGainers";
// // import TopLosers from "../components/StockDetailTopLosers";
// import StockDetailSidebarVideo from "../components/StockDetailSidebarVideo";
// import Navbar from "../components/Navbar";
// import Loader from "../components/Loader";
// import HomeLAdvertis from "../components/HomeLAdvertis";

// const formatNumber = (value) => {
//   if (value >= 1e9) {
//     // Billion
//     return (value / 1e9).toFixed(2) + "B";
//   } else if (value >= 1e6) {
//     // Million
//     return (value / 1e6).toFixed(2) + "M";
//   } else if (value >= 1e3) {
//     // Thousand
//     return (value / 1e3).toFixed(2) + "K";
//   }
//   // Less than thousand
//   return value.toString();
// };

// const StockDetail = () => {
//   const { stockTicker } = useParams(); // Get the stockTicker parameter from the route
//   const [data, setData] = useState(null); // State to store API data
//   const [loading, setLoading] = useState(true); // State to manage loading status

//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         const response = await fetch(
//           `https://web-production-d96b.up.railway.app/api/stock-details/${stockTicker}/` // Use stockTicker dynamically
//         );
//         const result = await response.json();
//         setData(result);
//       } catch (error) {
//         console.error("Error fetching data:", error);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchData();
//   }, [stockTicker]); // Add stockTicker as a dependency

//   if (loading) {
//     return (
//       <div>
//         <Loader />
//       </div>
//     );
//   }

//   if (!data) {
//     return <div>Error loading data or no data available</div>;
//   }

//   return (
//     <div>
//       <Navbar />
//       <div className="flex flex-col md:flex-row justify-between px-2 md:px-12 my-10 pb-20 mt-[6.5rem]">
//         {/* Left Section */}
//         <div className="w-full md:w-[75%] flex flex-col gap-y-8 border border-gray-200 rounded-md p-6">
//           {/* Header with stock info */}
//           <div className="flex flex-col gap-y-2">
//             <p className="text-[12.5px] text-date">
//               {data.stock_detail.stock_exchange} ·{" "}
//               {data.stock_detail.stock_country}
//             </p>
//             <div className="flex items-center gap-x-4 border-b border-black1/10 pb-2">
//               <h1 className="text-2xl font-semibold text-black1/90">
//                 {data.stock_chart.stock_data.company_info.name} (
//                 {data.stock_chart.stock_data.symbol})
//               </h1>
//               <span className="bg-green text-white px-2 py-1 rounded font-semibold text-[11px] mt-1">
//                 FOLLOWING
//               </span>
//             </div>
//             <a
//               href={data.stock_chart.stock_data.company_info.website}
//               className="text-blue-600 hover:underline border-b border-black1/20 pb-2"
//             >
//               {data.stock_chart.stock_data.company_info.website}
//             </a>
//           </div>

//           {/* Price section */}
//           <div className="flex justify-between items-center border-date/20 pb-7 border-b">
//             <div className="flex items-center gap-x-4">
//               <span className="text-6xl font-extrabold text-green">
//                 $
//                 {data.stock_chart.stock_data.current_trading_info.current_price}
//               </span>
//               <div className="flex flex-col items-center gap-x-2 text-green-600 font-light text-green">
//                 {/* <span>0.0</span>
//                 <span>+0.0%</span> */}
//               </div>
//             </div>

//             <div className="flex gap-x-14">
//               {/* Left Section */}
//               <div className="flex gap-x-12">
//                 <ul className="flex flex-col text-start text-[13px] text-date">
//                   <li>Volume</li>
//                   <li>Open</li>
//                   <li>PE Ratio</li>
//                 </ul>

//                 <ul className="flex flex-col text-end text-[13px] text-lightgray">
//                   <li>
//                     {formatNumber(
//                       data.stock_chart.stock_data.current_trading_info.volume
//                     )}
//                   </li>
//                   <li>
//                     ${data.stock_chart.stock_data.daily_trading_data[0].open}
//                   </li>
//                   <li>
//                     {data.stock_chart.stock_data.current_trading_info.volume}
//                   </li>
//                 </ul>
//               </div>

//               {/* Right Section */}
//               <div className="flex gap-x-12">
//                 <ul className="flex flex-col text-start text-[13px] text-date">
//                   <li>Day High</li>
//                   <li>Day Low</li>
//                   <li>Market Cap</li>
//                 </ul>

//                 <ul className="flex flex-col text-end text-[13px] text-lightgray">
//                   <li>
//                     ${data.stock_chart.stock_data.daily_trading_data[0].high}
//                   </li>
//                   <li>
//                     ${data.stock_chart.stock_data.daily_trading_data[0].low}
//                   </li>
//                   <li>
//                     {formatNumber(
//                       data.stock_chart.stock_data.current_trading_info
//                         .market_cap
//                     )}
//                   </li>
//                 </ul>
//               </div>
//             </div>
//           </div>

//           {/* Chart */}
//           <div className="my-10">
//             <StockDetailChart data={data} />
//           </div>

//           {/* News Section */}
//           <div className="mt-10">
//             <StockDetailNewsSec data={data} />
//           </div>

//           {/* Video News Section */}
//           <div className="my-10">
//             <StockDetailNewsVideoSec data={data} />
//           </div>
//         </div>

//         {/* Right Section */}
//         <div className="w-full md:w-[23%] flex flex-col gap-y-[2rem]">
//           <div className="-mt-4">
//             <HomeLAdvertis />
//           </div>
//           <StockDetailSidebarVideo data={data} />

//           <div className="p-2 border border-date/20">
//             <h2 className="text-[0.9rem] font-bold text-black1/80 border-b pb-2 mb-6">
//               Most Followed Stocks
//             </h2>
//             <MostFollowed />
//           </div>
//           {/* <div className="p-2 border border-date/20">
//             <h2 className="text-[0.9rem] font-bold text-black1/80 border-b pb-2 mb-6">
//               Top Gainers
//             </h2>
//             <TopGainers />
//           </div> */}
//           {/* <div className="p-2 border border-date/20">
//             <h2 className="text-[0.9rem] font-bold text-black1/80 border-b pb-2 mb-6">
//               Top Losers
//             </h2>
//             <TopLosers />
//           </div> */}
//         </div>
//       </div>

//       {/* Footer */}
//       <Footer />
//     </div>
//   );
// };

// export default StockDetail;

// import React, { useEffect, useState } from "react";
// import { useParams } from "react-router-dom";
// import useAxiosPrivate from "../hooks/useAxiosPrivate";
// import StockDetailNewsSec from "../components/StockDetailNewsSec";
// import StockDetailNewsVideoSec from "../components/StockDetailNewsVideoSec";
// import Footer from "../components/Footer";
// import StockDetailChart from "../components/StockDetailChart";
// import MostFollowed from "../components/StockDetailMostFollowed";
// import StockDetailSidebarVideo from "../components/StockDetailSidebarVideo";
// import Navbar from "../components/Navbar";
// import Loader from "../components/Loader";
// import HomeLAdvertis from "../components/HomeLAdvertis";

// const formatNumber = (value) => {
//   if (value >= 1e9) {
//     return (value / 1e9).toFixed(2) + "B";
//   } else if (value >= 1e6) {
//     return (value / 1e6).toFixed(2) + "M";
//   } else if (value >= 1e3) {
//     return (value / 1e3).toFixed(2) + "K";
//   }
//   return value.toString();
// };

// const StockDetail = () => {
//   const { stockTicker } = useParams();
//   const axiosPrivate = useAxiosPrivate();
//   const [data, setData] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [isFollowed, setIsFollowed] = useState(false);
//   const [followedStockId, setFollowedStockId] = useState(null);

//   const followApiUrl =
//     "https://web-production-d96b.up.railway.app/api/followed-stocks/";

//   // Fetch stock details
//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         const response = await fetch(
//           `https://web-production-d96b.up.railway.app/api/stock-details/${stockTicker}/`
//         );
//         const result = await response.json();
//         setData(result);
//       } catch (error) {
//         console.error("Error fetching data:", error);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchData();
//   }, [stockTicker]);

//   // Check if the stock is followed
//   useEffect(() => {
//     const checkFollowStatus = async () => {
//       try {
//         const response = await axiosPrivate.get(followApiUrl);
//         const followedStock = response.data.find(
//           (stock) => stock.stock_ticker === stockTicker
//         );
//         setIsFollowed(!!followedStock);
//         if (followedStock) {
//           setFollowedStockId(followedStock.id);
//         }
//       } catch (error) {
//         console.error("Error checking follow status:", error);
//       }
//     };

//     checkFollowStatus();
//   }, [stockTicker, axiosPrivate]);

//   // Handle follow/unfollow
//   const handleFollowToggle = async () => {
//     try {
//       if (isFollowed) {
//         // Unfollow
//         await axiosPrivate.delete(`${followApiUrl}${followedStockId}/`);
//         setIsFollowed(false);
//         setFollowedStockId(null);
//       } else {
//         // Follow
//         const response = await axiosPrivate.post(followApiUrl, {
//           stock_ticker: stockTicker,
//         });
//         setIsFollowed(true);
//         setFollowedStockId(response.data.id);
//       }
//     } catch (error) {
//       console.error("Error toggling follow status:", error);
//     }
//   };

//   if (loading) {
//     return (
//       <div>
//         <Loader />
//       </div>
//     );
//   }

//   if (!data) {
//     return <div>Error loading data or no data available</div>;
//   }

//   return (
//     <div>
//       <Navbar />
//       <div className="flex flex-col md:flex-row justify-between px-2 md:px-12 my-10 pb-20 mt-[6.5rem]">
//         {/* Left Section */}
//         <div className="w-full md:w-[75%] flex flex-col gap-y-8 border border-gray-200 rounded-md p-6">
//           {/* Header with stock info */}
//           <div className="flex flex-col gap-y-2">
//             <p className="text-[12.5px] text-date">
//               {data.stock_detail.stock_exchange} ·{" "}
//               {data.stock_detail.stock_country}
//             </p>
//             <div className="flex items-center gap-x-4 border-b border-black1/10 pb-2">
//               <h1 className="text-2xl font-semibold text-black1/90">
//                 {data.stock_chart.stock_data.company_info.name} (
//                 {data.stock_chart.stock_data.symbol})
//               </h1>
//               <button
//                 onClick={handleFollowToggle}
//                 className={`px-3 py-1 rounded-md text-sm font-medium ${
//                   isFollowed
//                     ? "bg-green hover:bg-green2 text-white"
//                     : "bg-gray-200 hover:bg-gray-300 text-gray-700"
//                 }`}
//               >
//                 {isFollowed ? "Following" : "Follow"}
//               </button>
//             </div>
//             <a
//               href={data.stock_chart.stock_data.company_info.website}
//               className="text-blue-600 hover:underline border-b border-black1/20 pb-2"
//             >
//               {data.stock_chart.stock_data.company_info.website}
//             </a>
//           </div>

//           {/* Price section */}
//           <div className="flex justify-between items-center border-date/20 pb-7 border-b">
//             <div className="flex items-center gap-x-4">
//               <span className="text-6xl font-extrabold text-green">
//                 $
//                 {data.stock_chart.stock_data.current_trading_info.current_price}
//               </span>
//               <div className="flex flex-col items-center gap-x-2 text-green-600 font-light text-green">
//                 {/* Price change percentage can be added here if available */}
//               </div>
//             </div>

//             <div className="flex gap-x-14">
//               {/* Left Section */}
//               <div className="flex gap-x-12">
//                 <ul className="flex flex-col text-start text-[13px] text-date">
//                   <li>Volume</li>
//                   <li>Open</li>
//                   <li>PE Ratio</li>
//                 </ul>

//                 <ul className="flex flex-col text-end text-[13px] text-lightgray">
//                   <li>
//                     {formatNumber(
//                       data.stock_chart.stock_data.current_trading_info.volume
//                     )}
//                   </li>
//                   <li>
//                     ${data.stock_chart.stock_data.daily_trading_data[0].open}
//                   </li>
//                   <li>
//                     {data.stock_chart.stock_data.current_trading_info.volume}
//                   </li>
//                 </ul>
//               </div>

//               {/* Right Section */}
//               <div className="flex gap-x-12">
//                 <ul className="flex flex-col text-start text-[13px] text-date">
//                   <li>Day High</li>
//                   <li>Day Low</li>
//                   <li>Market Cap</li>
//                 </ul>

//                 <ul className="flex flex-col text-end text-[13px] text-lightgray">
//                   <li>
//                     ${data.stock_chart.stock_data.daily_trading_data[0].high}
//                   </li>
//                   <li>
//                     ${data.stock_chart.stock_data.daily_trading_data[0].low}
//                   </li>
//                   <li>
//                     {formatNumber(
//                       data.stock_chart.stock_data.current_trading_info
//                         .market_cap
//                     )}
//                   </li>
//                 </ul>
//               </div>
//             </div>
//           </div>

//           {/* Chart */}
//           <div className="my-10">
//             <StockDetailChart data={data} />
//           </div>

//           {/* News Section */}
//           <div className="mt-10">
//             <StockDetailNewsSec data={data} />
//           </div>

//           {/* Video News Section */}
//           <div className="my-10">
//             <StockDetailNewsVideoSec data={data} />
//           </div>
//         </div>

//         {/* Right Section */}
//         <div className="w-full md:w-[23%] flex flex-col gap-y-[2rem]">
//           <div className="-mt-4">
//             <HomeLAdvertis />
//           </div>
//           <StockDetailSidebarVideo data={data} />

//           <div className="p-2 border border-date/20">
//             <h2 className="text-[0.9rem] font-bold text-black1/80 border-b pb-2 mb-6">
//               Most Followed Stocks
//             </h2>
//             <MostFollowed />
//           </div>
//         </div>
//       </div>

//       {/* Footer */}
//       <Footer />
//     </div>
//   );
// };

// export default StockDetail;

// import React, { useEffect, useState } from "react";
// import { useParams, useNavigate } from "react-router-dom";
// import useAxiosPrivate from "../hooks/useAxiosPrivate";
// import StockDetailNewsSec from "../components/StockDetailNewsSec";
// import StockDetailNewsVideoSec from "../components/StockDetailNewsVideoSec";
// import Footer from "../components/Footer";
// import StockDetailChart from "../components/StockDetailChart";
// import MostFollowed from "../components/StockDetailMostFollowed";
// import StockDetailSidebarVideo from "../components/StockDetailSidebarVideo";
// import Navbar from "../components/Navbar";
// import Loader from "../components/Loader";
// import HomeLAdvertis from "../components/HomeLAdvertis";

// const formatNumber = (value) => {
//   if (value >= 1e9) {
//     return (value / 1e9).toFixed(2) + "B";
//   } else if (value >= 1e6) {
//     return (value / 1e6).toFixed(2) + "M";
//   } else if (value >= 1e3) {
//     return (value / 1e3).toFixed(2) + "K";
//   }
//   return value.toString();
// };

// const StockDetail = () => {
//   const { stockTicker } = useParams();
//   const navigate = useNavigate();
//   const axiosPrivate = useAxiosPrivate();
//   const [data, setData] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [isFollowed, setIsFollowed] = useState(false);
//   const [followedStockId, setFollowedStockId] = useState(null);

//   const followApiUrl =
//     "https://web-production-d96b.up.railway.app/api/followed-stocks/";

//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         const response = await fetch(
//           `https://web-production-d96b.up.railway.app/api/stock-details/${stockTicker}/`
//         );
//         const result = await response.json();
//         setData(result);
//       } catch (error) {
//         console.error("Error fetching data:", error);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchData();
//   }, [stockTicker]);

//   useEffect(() => {
//     const checkFollowStatus = async () => {
//       try {
//         const response = await axiosPrivate.get(followApiUrl);
//         const followedStock = response.data.find(
//           (stock) => stock.stock_ticker === stockTicker
//         );
//         setIsFollowed(!!followedStock);
//         if (followedStock) {
//           setFollowedStockId(followedStock.id);
//         }
//       } catch (error) {
//         if (error?.response?.status === 401) {
//           setIsFollowed(false);
//           setFollowedStockId(null);
//         } else {
//           console.error("Error checking follow status:", error);
//         }
//       }
//     };

//     checkFollowStatus();
//   }, [stockTicker, axiosPrivate]);

//   const handleFollowToggle = async () => {
//     try {
//       const response = await axiosPrivate.get(followApiUrl);

//       if (!response.data) {
//         navigate("/login");
//         return;
//       }

//       if (isFollowed) {
//         await axiosPrivate.delete(`${followApiUrl}${followedStockId}/`);
//         setIsFollowed(false);
//         setFollowedStockId(null);
//       } else {
//         const response = await axiosPrivate.post(followApiUrl, {
//           stock_ticker: stockTicker,
//         });
//         setIsFollowed(true);
//         setFollowedStockId(response.data.id);
//       }
//     } catch (error) {
//       if (error?.response?.status === 401) {
//         navigate("/login");
//       } else {
//         console.error("Error toggling follow status:", error);
//       }
//     }
//   };

//   if (loading) {
//     return (
//       <div>
//         <Loader />
//       </div>
//     );
//   }

//   if (!data) {
//     return <div>Error loading data or no data available</div>;
//   }

//   return (
//     <div>
//       <Navbar />
//       <div className="flex flex-col md:flex-row justify-between px-2 md:px-12 my-10 pb-20 mt-[6.5rem]">
//         <div className="w-full md:w-[75%] flex flex-col gap-y-8 border border-gray-200 rounded-md p-6">
//           <div className="flex flex-col gap-y-2">
//             <p className="text-[12.5px] text-date">
//               {data.stock_detail.stock_exchange} ·{" "}
//               {data.stock_detail.stock_country}
//             </p>
//             <div className="flex items-center gap-x-4 border-b border-black1/10 pb-2">
//               <h1 className="text-2xl font-semibold text-black1/90">
//                 {data.stock_chart.stock_data.company_info.name} (
//                 {data.stock_chart.stock_data.symbol})
//               </h1>
//               <button
//                 onClick={handleFollowToggle}
//                 className={`px-3 py-1 rounded-md text-sm font-medium ${
//                   isFollowed
//                     ? "bg-green hover:bg-green2 text-white"
//                     : "bg-gray-200 hover:bg-gray-300 text-gray-700"
//                 }`}
//               >
//                 {isFollowed ? "Following" : "Follow"}
//               </button>
//             </div>
//             <a
//               href={data.stock_chart.stock_data.company_info.website}
//               className="text-blue-600 hover:underline border-b border-black1/20 pb-2"
//             >
//               {data.stock_chart.stock_data.company_info.website}
//             </a>
//           </div>

//           <div className="flex justify-between items-center border-date/20 pb-7 border-b">
//             <div className="flex items-center gap-x-4">
//               <span className="text-6xl font-extrabold text-green">
//                 $
//                 {data.stock_chart.stock_data.current_trading_info.current_price}
//               </span>
//               <div className="flex flex-col items-center gap-x-2 text-green-600 font-light text-green"></div>
//             </div>

//             <div className="flex gap-x-14">
//               <div className="flex gap-x-12">
//                 <ul className="flex flex-col text-start text-[13px] text-date">
//                   <li>Volume</li>
//                   <li>Open</li>
//                   <li>PE Ratio</li>
//                 </ul>

//                 <ul className="flex flex-col text-end text-[13px] text-lightgray">
//                   <li>
//                     {formatNumber(
//                       data.stock_chart.stock_data.current_trading_info.volume
//                     )}
//                   </li>
//                   <li>
//                     ${data.stock_chart.stock_data.daily_trading_data[0].open}
//                   </li>
//                   <li>
//                     {data.stock_chart.stock_data.current_trading_info.volume}
//                   </li>
//                 </ul>
//               </div>

//               <div className="flex gap-x-12">
//                 <ul className="flex flex-col text-start text-[13px] text-date">
//                   <li>Day High</li>
//                   <li>Day Low</li>
//                   <li>Market Cap</li>
//                 </ul>

//                 <ul className="flex flex-col text-end text-[13px] text-lightgray">
//                   <li>
//                     ${data.stock_chart.stock_data.daily_trading_data[0].high}
//                   </li>
//                   <li>
//                     ${data.stock_chart.stock_data.daily_trading_data[0].low}
//                   </li>
//                   <li>
//                     {formatNumber(
//                       data.stock_chart.stock_data.current_trading_info
//                         .market_cap
//                     )}
//                   </li>
//                 </ul>
//               </div>
//             </div>
//           </div>

//           <div className="my-10">
//             <StockDetailChart data={data} />
//           </div>

//           <div className="mt-10">
//             <StockDetailNewsSec data={data} />
//           </div>

//           <div className="my-10">
//             <StockDetailNewsVideoSec data={data} />
//           </div>
//         </div>

//         <div className="w-full md:w-[23%] flex flex-col gap-y-[2rem]">
//           <div className="-mt-4">
//             <HomeLAdvertis />
//           </div>
//           <StockDetailSidebarVideo data={data} />

//           <div className="p-2 border border-date/20">
//             <h2 className="text-[0.9rem] font-bold text-black1/80 border-b pb-2 mb-6">
//               Most Followed Stocks
//             </h2>
//             <MostFollowed />
//           </div>
//         </div>
//       </div>

//       <Footer />
//     </div>
//   );
// };

// export default StockDetail;

import React, { useEffect, useState, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import useAxiosPrivate from "../hooks/useAxiosPrivate";
import StockDetailNewsSec from "../components/StockDetailNewsSec";
import StockDetailNewsVideoSec from "../components/StockDetailNewsVideoSec";
import Footer from "../components/Footer";
import StockDetailChart2 from "../components/StockDetailChart2";
import MostFollowed from "../components/StockDetailMostFollowed";
import StockDetailSidebarVideo from "../components/StockDetailSidebarVideo";
import Navbar from "../components/Navbar";
import Loader from "../components/Loader";
import HomeLAdvertis from "../components/HomeLAdvertis";
import UraniumLiveSpotPrice from "../components/UraniumLiveSpotPrice";
import StockDetailInsiderTransaction from "../components/StockDetailInsiderTransaction";
import StockDetailInsiderTransactionUS from "../components/StockDetailInsiderTransactionUS";
import StockDetailsProfile from "../components/StockDetailsProfile";
import StockDetailsFinancials from "../components/StockDetailsFinancials";
import StockDetailsTechAnalysis from "../components/StockDetailsTechAnalysis";
import StockDetailsNewsTV from "../components/StockDetailsNewsTV";

const formatNumber = (value) => {
  if (value >= 1e9) {
    return (value / 1e9).toFixed(2) + "B";
  } else if (value >= 1e6) {
    return (value / 1e6).toFixed(2) + "M";
  } else if (value >= 1e3) {
    return (value / 1e3).toFixed(2) + "K";
  }
  return value.toString();
};

const TradingViewWidget = ({ ticker }) => {
  console.log(ticker);
  const containerRef = useRef(null);

  useEffect(() => {
    const script = document.createElement("script");
    script.type = "text/javascript";
    script.async = true;
    script.src =
      "https://s3.tradingview.com/external-embedding/embed-widget-symbol-info.js";
    script.innerHTML = JSON.stringify({
      symbol: ticker, // Pass the ticker dynamically
      width: "100%",
      height: 200,
      locale: "en",
      colorTheme: "light",
      isTransparent: false,
    });

    if (containerRef.current) {
      // Clear previous widget and add the new one
      containerRef.current.innerHTML = "";
      containerRef.current.appendChild(script);
    }

    // Cleanup function to avoid multiple widgets
    return () => {
      if (containerRef.current) {
        containerRef.current.innerHTML = "";
      }
    };
  }, [ticker]);

  return (
    <div className="tradingview-widget-container" ref={containerRef}>
      <div className="tradingview-widget-container__widget"></div>
      <div className="tradingview-widget-copyright">
        <a
          href="https://www.tradingview.com/"
          rel="noopener nofollow"
          target="_blank"
        >
          <span className="blue-text">Track all markets on TradingView</span>
        </a>
      </div>
    </div>
  );
};

const StockDetail = () => {
  const { stockTicker } = useParams();
  const navigate = useNavigate();
  const axiosPrivate = useAxiosPrivate();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [isFollowed, setIsFollowed] = useState(false);
  const [followedStockId, setFollowedStockId] = useState(null);

  const dailyTradingData =
    data?.stock_chart?.stock_data?.daily_trading_data || [];
  const lastDailyReturn =
    dailyTradingData.length > 0
      ? dailyTradingData[dailyTradingData.length - 1]?.daily_return
      : "N/A";

  const followApiUrl =
    "https://web-production-d96b.up.railway.app/api/followed-stocks/";

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(
          `https://web-production-d96b.up.railway.app/api/stock-details/${stockTicker}/`
        );
        if (!response.ok) {
          throw new Error("Stock data not found");
        }
        const result = await response.json();
        setData(result);
        setError(false);
      } catch (error) {
        console.error("Error fetching data:", error);
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [stockTicker]);

  useEffect(() => {
    const checkFollowStatus = async () => {
      try {
        const response = await axiosPrivate.get(followApiUrl);
        const followedStock = response.data.find(
          (stock) => stock.stock_ticker === stockTicker
        );
        setIsFollowed(!!followedStock);
        if (followedStock) {
          setFollowedStockId(followedStock.id);
        }
      } catch (error) {
        if (error?.response?.status === 401) {
          setIsFollowed(false);
          setFollowedStockId(null);
        } else {
          console.error("Error checking follow status:", error);
        }
      }
    };

    checkFollowStatus();
  }, [stockTicker, axiosPrivate]);

  const handleFollowToggle = async () => {
    try {
      const response = await axiosPrivate.get(followApiUrl);

      if (!response.data) {
        navigate("/login");
        return;
      }

      if (isFollowed) {
        await axiosPrivate.delete(`${followApiUrl}${followedStockId}/`);
        setIsFollowed(false);
        setFollowedStockId(null);
      } else {
        const response = await axiosPrivate.post(followApiUrl, {
          stock_ticker: stockTicker,
        });
        setIsFollowed(true);
        setFollowedStockId(response.data.id);
      }
    } catch (error) {
      if (error?.response?.status === 401) {
        navigate("/login");
      } else {
        console.error("Error toggling follow status:", error);
      }
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader />
      </div>
    );
  }

  if (error || !data) {
    return (
      <div>
        <Navbar />
        <div className="min-h-screen flex flex-col items-center justify-center gap-4 px-4">
          <div className="text-center">
            <h2 className="text-2xl font-semibold text-gray-800 mb-2">
              Stock Not Found
            </h2>
            <p className="text-gray-600">
              We couldn't find any data for the stock ticker "{stockTicker}"
            </p>
          </div>
          <button
            onClick={() => navigate(-1)}
            className="px-4 py-2 bg-green text-white rounded-md hover:bg-green2 transition-colors"
          >
            Go Back
          </button>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div>
      <Navbar />
      <UraniumLiveSpotPrice />
      <div className="flex flex-col md:flex-row justify-between px-2 md:px-12 my-10 pb-20 mt-[1.2rem]">
        <div className="w-full md:w-[75%] flex flex-col gap-y-8 border border-gray-200 rounded-md p-6">
          <div className="flex flex-col gap-y-2">
            <p className="text-[12.5px] text-date">
              {data.stock_detail.stock_exchange} ·{" "}
              {data.stock_detail.stock_country}
            </p>
            <div className="flex items-center gap-x-4 border-b border-black1/10 pb-2">
              <h1 className="text-2xl font-semibold text-black1/90">
                {data.stock_chart.stock_data.company_info.name} (
                {data.stock_chart.stock_data.symbol})
              </h1>
              <button
                onClick={handleFollowToggle}
                className={`px-3 py-1 rounded-md text-sm font-medium ${
                  isFollowed
                    ? "bg-green hover:bg-green2 text-white"
                    : "bg-gray-200 hover:bg-gray-300 text-gray-700"
                }`}
              >
                {isFollowed ? "Following" : "Follow"}
              </button>
            </div>
            {/* <a
              href={data.stock_chart.stock_data.company_info.website}
              target="_blank"
              className="text-blue-600 hover:underline border-b border-black1/20 pb-2"
            >
              {data.stock_chart.stock_data.company_info.website}
            </a> */}
          </div>

          <div className="flex justify-between items-center border-date/20 pb-7 border-b">
            {/* <div className="flex items-center gap-x-4">
              <span className="text-6xl font-extrabold text-green">
                $
                {data.stock_chart.stock_data.current_trading_info.current_price}
              </span>
              <div className="flex flex-col items-center gap-x-2 text-green-600 font-normal text-green">
                <span
                  className={`${
                    lastDailyReturn < 0 ? "text-red-500" : "text-green"
                  }`}
                >
                  {lastDailyReturn !== "N/A"
                    ? `${lastDailyReturn}%`
                    : "Data not available"}
                </span>
              </div>
            </div> */}

            {/* <TradingViewWidget
              ticker={data.stock_chart.stock_data.symbol.split(".")[0]}
            /> */}
            <TradingViewWidget
              ticker={`${data.stock_detail.tv_exchange}:${data.stock_detail.tv_ticker}`}
            />

            {/* <div className="flex gap-x-14">
              <div className="flex gap-x-12">
                <ul className="flex flex-col text-start text-[13px] text-date">
                  <li>Volume</li>
                  <li>Open</li>
                  <li>PE Ratio</li>
                </ul>

                <ul className="flex flex-col text-end text-[13px] text-lightgray">
                  <li>
                    {formatNumber(
                      data.stock_chart.stock_data.current_trading_info.volume
                    )}
                  </li>
                  <li>
                    ${data.stock_chart.stock_data.daily_trading_data[0].open}
                  </li>
                  <li>
                    {data.stock_chart.stock_data.current_trading_info.pe_ratio}
                  </li>
                </ul>
              </div>

              <div className="flex gap-x-12">
                <ul className="flex flex-col text-start text-[13px] text-date">
                  <li>Day High</li>
                  <li>Day Low</li>
                  <li>Market Cap</li>
                </ul>

                <ul className="flex flex-col text-end text-[13px] text-lightgray">
                  <li>
                    ${data.stock_chart.stock_data.daily_trading_data[0].high}
                  </li>
                  <li>
                    ${data.stock_chart.stock_data.daily_trading_data[0].low}
                  </li>
                  <li>
                    {formatNumber(
                      data.stock_chart.stock_data.current_trading_info
                        .market_cap
                    )}
                  </li>
                </ul>
              </div>
            </div> */}
          </div>

          <div className="-my-1">
            <StockDetailChart2
              ticker={`${data.stock_detail.tv_exchange}:${data.stock_detail.tv_ticker}`}
            />
          </div>
          <div className="my-1">
            <StockDetailsProfile
              ticker={`${data.stock_detail.tv_exchange}:${data.stock_detail.tv_ticker}`}
            />
          </div>
          <div className="my-1">
            <StockDetailsFinancials
              ticker={`${data.stock_detail.tv_exchange}:${data.stock_detail.tv_ticker}`}
            />
          </div>

          {/* <div className="my-5">
            <StockDetailInsiderTransaction data={data.insider_transactions} />
          </div> */}
          {/* <div className="my-5">
            {data.insider_transactions?.country === "US" ? (
              <StockDetailInsiderTransactionUS
                data={data.insider_transactions}
              />
            ) : (
              <StockDetailInsiderTransaction data={data.insider_transactions} />
            )}
          </div> */}
          <div className="my-3">
            {(() => {
              const transactions = data.insider_transactions || [];
              const country =
                transactions.length > 0 ? transactions[0]?.country : null;

              return country === "US" ? (
                <StockDetailInsiderTransactionUS
                  data={data.insider_transactions}
                />
              ) : (
                <StockDetailInsiderTransaction
                  data={data.insider_transactions}
                />
              );
            })()}
          </div>

          {/* <div className="mt-7">
            <StockDetailNewsSec stockTicker={stockTicker} data={data} />
          </div> */}

          <div className="my-3">
            <StockDetailNewsVideoSec data={data} />
          </div>
        </div>

        <div className="w-full md:w-[23%] flex flex-col gap-y-[2rem]">
          <div className="-mt-4">
            <HomeLAdvertis />
          </div>
          <StockDetailsTechAnalysis
            ticker={`${data.stock_detail.tv_exchange}:${data.stock_detail.tv_ticker}`}
          />

          <StockDetailSidebarVideo data={data} />

          <div className="p-2 border border-date/20">
            <h2 className="text-[0.9rem] font-bold text-black1/80 border-b pb-2 mb-6">
              Most Followed Stocks
            </h2>
            <MostFollowed />
          </div>
          <StockDetailsNewsTV />
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default StockDetail;
