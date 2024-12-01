// import { useParams } from "react-router-dom";
// import { useEffect, useState } from "react";
// import Navbar from "../components/Navbar";
// import Footer from "../components/Footer";
// import Loader from "../components/Loader";
// import { Calendar, User } from "lucide-react"; // Importing icons

// const PressReleasePage = () => {
//   const { id } = useParams(); // Get the news ID and site name from the URL
//   const [newsItem, setNewsItem] = useState(null); // State to store fetched news data
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     // Fetch all news articles for the site
//     const fetchNewsItems = async () => {
//       try {
//         const response = await fetch(
//           `https://web-production-d96b.up.railway.app/api/press-release/`
//         );
//         const data = await response.json();

//         // Find the specific news item by ID
//         const foundItem = data.find((item) => item.id === id); // Find the article with the matching ID

//         if (foundItem) {
//           setNewsItem(foundItem);
//         } else {
//           setNewsItem(null); // Handle case where no article matches the ID
//         }

//         setLoading(false);
//       } catch (error) {
//         console.error("Error fetching news items:", error);
//         setLoading(false); // Ensure loading state is set to false on error
//       }
//     };

//     fetchNewsItems();
//   }, [id]); // Dependency array includes id

//   if (loading) {
//     return <Loader />;
//   }

//   if (!newsItem) {
//     return <div>No news found</div>;
//   }

//   // Process the content and merge paragraphs into larger ones
//   const formattedContent = Array.isArray(newsItem.inner_content_paragraphs)
//     ? newsItem.inner_content_paragraphs
//     : typeof newsItem.inner_content_paragraphs === "string"
//     ? newsItem.inner_content_paragraphs.split("\n")
//     : [];

//   // Combine smaller paragraphs into larger ones
//   const combinedParagraphs = [];
//   let tempParagraph = "";
//   formattedContent.forEach((paragraph, index) => {
//     tempParagraph += `${paragraph} `;

//     if ((index + 1) % 2 === 0 || index === formattedContent.length - 1) {
//       combinedParagraphs.push(tempParagraph.trim());
//       tempParagraph = "";
//     }
//   });

//   return (
//     <div>
//       <Navbar />
//       <div className="bg-black1 min-h-screen mt-[86px] sec-1 w-full md:w-[82%] mx-auto">
//         {/* Content Section */}
//         <div className="flex flex-col md:flex-row px-6 md:px-20 mt-6 space-y-6 md:space-y-0 md:space-x-14">
//           {/* Left Side */}
//           <div className="flex-1 space-y-4 md:mb-24 mt-5">
//             {/* Header Info */}
//             <div className="pb-4 flex-1 space-y-2">
//               {/* Category and Title */}
//               <p className="px-3 py-1 bg-lime2 w-fit text-black1 font-semibold uppercase text-[13px]">
//                 {newsItem.ticker_symbol || "General"}
//               </p>
//               <p className=" py-1 w-fit text-lime1 font-semibold tracking-wide uppercase text-[13px]">
//                 FISSION URANIUM HAS RELEASED AN UPDATE
//               </p>
//               <h1 className="text-[25px] sm:text-[30px] font-extrabold leading-[34px] sm:leading-[40px] text-white/90 mb-2">
//                 {newsItem.title}
//               </h1>
//               {/* Author Info */}
//               <div className="flex gap-x-4 items-center text-sm flex-wrap space-y-2 sm:space-y-0">
//                 <p className="flex items-center font-medium text-white/80 ">
//                   {/* <User size={16} className="mr-1 font-medium" /> */}
//                   Publisher:{" "}
//                   <span className="font-normal text-white/60 ml-1">
//                     {newsItem.publisher}
//                   </span>
//                 </p>
//                 <p className="flex items-center text-white/80 font-medium">
//                   {/* <Calendar size={15} className="mr-1 -mt-1" /> */}
//                   {"  "}
//                   {/* Calendar icon */}
//                   Published on:{" "}
//                   <span className="font-normal text-white/60 ml-1">
//                     {" "}
//                     {new Date(newsItem.date).toLocaleDateString("en-US", {
//                       year: "numeric",
//                       month: "short",
//                       day: "numeric",
//                     })}{" "}
//                   </span>
//                 </p>
//               </div>
//             </div>
//             <hr className="border-white/10" />
//             {/* News            {/* News Content */}
//             <div className="py-4">
//               {/* Adjusted image size */}
//               {/* <img
//                 className="w-full h-[400px] object-cover object-bottom"
//                 src={newsItem.thumbnail}
//                 alt="News"
//               /> */}
//               {/* Display content as paragraphs */}
//               <div className="text-[17.5px] text-white/60 font-light mt-4 space-y-4">
//                 {combinedParagraphs.map((paragraph, index) => (
//                   <p key={index}>{paragraph}</p>
//                 ))}
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//       <Footer />
//     </div>
//   );
// };

// export default PressReleasePage;

// import { useParams } from "react-router-dom";
// import { useEffect, useState } from "react";
// import Navbar from "../components/Navbar";
// import Footer from "../components/Footer";
// import Loader from "../components/Loader";
// import { FaArrowUp } from "react-icons/fa6";
// import { FaArrowDown } from "react-icons/fa";

// const PressReleasePage = () => {
//   const { id } = useParams(); // Get the news ID from the URL
//   const [newsItem, setNewsItem] = useState(null); // State to store fetched news data
//   const [loading, setLoading] = useState(true);

//   // Color mapping for different tickers
//   const getTickerColor = (ticker) => {
//     const colorMap = {
//       CCO: "bg-indigo-800 hover:bg-indigo-700",
//       DNN: "bg-emerald-800 hover:bg-emerald-700",
//       UEC: "bg-purple-800 hover:bg-purple-700",
//       LEU: "bg-rose-800 hover:bg-rose-700",
//       NXE: "bg-amber-800 hover:bg-amber-700",
//       CCJ: "bg-cyan-800 hover:bg-cyan-700",
//       SMR: "bg-teal-800 hover:bg-teal-700",
//       "BHP.AX": "bg-blue-800 hover:bg-blue-700",
//       EU: "bg-fuchsia-800 hover:bg-fuchsia-700",
//       PALAF: "bg-green-800 hover:bg-green-700",
//       // Secondary ticker colors
//       OKLO: "bg-red-800 hover:bg-red-700",
//       YCA: "bg-orange-800 hover:bg-orange-700",
//       URC: "bg-violet-800 hover:bg-violet-700",
//       LMRXF: "bg-pink-800 hover:bg-pink-700",
//       NFUNF: "bg-sky-800 hover:bg-sky-700",
//       APAAF: "bg-lime-800 hover:bg-lime-700",
//       PTUUF: "bg-amber-900 hover:bg-amber-800",
//       ISENF: "bg-purple-900 hover:bg-purple-800",
//       LAM: "bg-teal-900 hover:bg-teal-800",
//       ISO: "bg-indigo-900 hover:bg-indigo-800",
//       EFR: "bg-emerald-900 hover:bg-emerald-800",
//       UUUU: "bg-cyan-900 hover:bg-cyan-800",
//       // Special color for GENERAL news
//       GENERAL: "bg-zinc-700 hover:bg-zinc-600",
//     };

//     // If ticker exists in map, return its color, otherwise return a default color
//     return colorMap[ticker] || "bg-slate-700 hover:bg-slate-600";
//   };

//   useEffect(() => {
//     // Fetch all news articles
//     const fetchNewsItems = async () => {
//       try {
//         const response = await fetch(
//           `https://web-production-d96b.up.railway.app/api/press-release/`
//         );
//         const data = await response.json();

//         // Find the specific news item by ID
//         const foundItem = data.find((item) => item.id === id);

//         if (foundItem) {
//           setNewsItem(foundItem);
//         } else {
//           setNewsItem(null);
//         }
//         setLoading(false);
//       } catch (error) {
//         console.error("Error fetching news items:", error);
//         setLoading(false);
//       }
//     };

//     fetchNewsItems();
//   }, [id]);

//   if (loading) {
//     return <Loader />;
//   }

//   if (!newsItem) {
//     return <div>No news found</div>;
//   }

//   // Process the content and merge paragraphs into larger ones
//   const formattedContent = Array.isArray(newsItem.inner_content_paragraphs)
//     ? newsItem.inner_content_paragraphs
//     : typeof newsItem.inner_content_paragraphs === "string"
//     ? newsItem.inner_content_paragraphs.split("\n")
//     : [];

//   const combinedParagraphs = [];
//   let tempParagraph = "";
//   formattedContent.forEach((paragraph, index) => {
//     tempParagraph += `${paragraph} `;

//     if ((index + 1) % 2 === 0 || index === formattedContent.length - 1) {
//       combinedParagraphs.push(tempParagraph.trim());
//       tempParagraph = "";
//     }
//   });

//   // Function to parse and split multiple ticker symbols
//   const parseTickerSymbols = (tickerString) => {
//     if (!tickerString) return ["GENERAL"];
//     const tickers = tickerString.split(",").map((ticker) => ticker.trim());
//     // Remove any empty strings and duplicates
//     return [...new Set(tickers.filter((ticker) => ticker))];
//   };

//   // ticker box
//   const tick = newsItem.tickers[0].ticker;
//   const intradayChange = newsItem.tickers[0].ticker_data.intraday_change;

//   const backgroundColor =
//     intradayChange >= 0 ? "bg-green-100/90" : "bg-red-100";
//   const textColor = intradayChange >= 0 ? "text-green-700" : "text-red-600";

//   return (
//     <div>
//       <Navbar />
//       <div className="bg-black1 min-h-screen mt-[86px] sec-1 w-full md:w-[82%] mx-auto">
//         <div className="flex flex-col md:flex-row px-6 md:px-20 mt-6 space-y-6 md:space-y-0 md:space-x-14">
//           <div className="flex-1 space-y-4 md:mb-24 mt-5">
//             <div className="pb-4 flex-1 space-y-2">
//               {/* ticker card  */}
//               <div className="bg-zinc-800/20 p-2 w-[150px] -ml-2 rounded-sm shadow-lg my-4">
//                 <p
//                   className={`w-fit py-[2px] px-2 rounded-sm text-[12px] font-semibold ${getTickerColor(
//                     tick
//                   )}`}
//                 >
//                   {newsItem.tickers[0].ticker}
//                 </p>
//                 <p className="text-sm mt-3 leading-4">
//                   {" "}
//                   {newsItem.tickers[0].ticker_data.company_name}{" "}
//                 </p>
//                 <p className="text-sm mt-5 font-semibold">
//                   ${newsItem.tickers[0].ticker_data.current_price.toFixed(2)}
//                 </p>
//                 <p
//                   className={`mt-1 flex gap-x-1 items-center ${backgroundColor} py-[2px] px-2 ${textColor} rounded-[3px] w-fit font-bold`}
//                 >
//                   <span className="text-[12px]">
//                     {" "}
//                     {intradayChange >= 0 ? <FaArrowUp /> : <FaArrowDown />}
//                   </span>
//                   <span className="font-bold text-[13.5px]">
//                     {intradayChange.toFixed(2)}
//                   </span>
//                 </p>
//               </div>
//               {/* Ticker Symbol */}
//               <div className="flex flex-wrap gap-2">
//                 {parseTickerSymbols(newsItem.ticker_symbol).map(
//                   (ticker, index) => (
//                     <span
//                       key={index}
//                       className={`${getTickerColor(
//                         ticker
//                       )} text-white font-semibold text-xs px-2 py-1 uppercase rounded transition-colors duration-200`}
//                     >
//                       {ticker}
//                     </span>
//                   )
//                 )}
//               </div>

//               <p className="py-1 w-fit text-lime1 font-semibold tracking-wide uppercase text-[13px]">
//                 FISSION URANIUM HAS RELEASED AN UPDATE
//               </p>

//               <h1 className="text-[25px] sm:text-[30px] font-extrabold leading-[34px] sm:leading-[40px] text-white/90 mb-2">
//                 {newsItem.title}
//               </h1>

//               {/* Author and Date */}
//               <div className="flex gap-x-4 items-center text-sm flex-wrap space-y-2 sm:space-y-0">
//                 <p className="flex items-center font-medium text-white/80 ">
//                   Publisher:{" "}
//                   <span className="font-normal text-white/60 ml-1">
//                     {newsItem.publisher}
//                   </span>
//                 </p>

//                 <p className="flex items-center text-white/80 font-medium">
//                   Published on:{" "}
//                   <span className="font-normal text-white/60 ml-1">
//                     {new Date(newsItem.date).toLocaleDateString("en-US", {
//                       year: "numeric",
//                       month: "short",
//                       day: "numeric",
//                     })}
//                   </span>
//                 </p>
//               </div>
//             </div>

//             <hr className="border-white/10" />

//             {/* News Content */}
//             <div className="py-4">
//               <div className="text-[17.5px] text-white/60 font-light mt-4 space-y-4">
//                 {combinedParagraphs.map((paragraph, index) => (
//                   <p key={index}>{paragraph}</p>
//                 ))}
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//       <Footer />
//     </div>
//   );
// };

// export default PressReleasePage;

// import { useParams } from "react-router-dom";
// import { useEffect, useState } from "react";
// import Navbar from "../components/Navbar";
// // import Footer from "../components/Footer";
// import Loader from "../components/Loader";
// import { FaArrowUp } from "react-icons/fa6";
// import { FaArrowDown } from "react-icons/fa";
// // import NewsPressRRelatedArticles from "../components/NewsPressRRelatedArticles";

// const PressReleasePage = ({ onIdAvailable }) => {
//   const { id } = useParams();
//   const [newsItem, setNewsItem] = useState(null);
//   const [loading, setLoading] = useState(true);

//   const getTickerColor = (ticker) => {
//     const colorMap = {
//       CCO: "bg-indigo-800 hover:bg-indigo-700",
//       DNN: "bg-emerald-800 hover:bg-emerald-700",
//       UEC: "bg-purple-800 hover:bg-purple-700",
//       LEU: "bg-rose-800 hover:bg-rose-700",
//       NXE: "bg-amber-800 hover:bg-amber-700",
//       CCJ: "bg-cyan-800 hover:bg-cyan-700",
//       SMR: "bg-teal-800 hover:bg-teal-700",
//       "BHP.AX": "bg-blue-800 hover:bg-blue-700",
//       EU: "bg-fuchsia-800 hover:bg-fuchsia-700",
//       PALAF: "bg-green-800 hover:bg-green-700",
//       OKLO: "bg-red-800 hover:bg-red-700",
//       YCA: "bg-orange-800 hover:bg-orange-700",
//       URC: "bg-violet-800 hover:bg-violet-700",
//       LMRXF: "bg-pink-800 hover:bg-pink-700",
//       NFUNF: "bg-sky-800 hover:bg-sky-700",
//       APAAF: "bg-lime-800 hover:bg-lime-700",
//       PTUUF: "bg-amber-900 hover:bg-amber-800",
//       ISENF: "bg-purple-900 hover:bg-purple-800",
//       LAM: "bg-teal-900 hover:bg-teal-800",
//       ISO: "bg-indigo-900 hover:bg-indigo-800",
//       EFR: "bg-emerald-900 hover:bg-emerald-800",
//       UUUU: "bg-cyan-900 hover:bg-cyan-800",
//       URG: "bg-blue-900 hover:bg-blue-800",
//       FMST: "bg-rose-900 hover:bg-rose-800",
//       FMSTW: "bg-violet-900 hover:bg-violet-800",
//       "MEC.CN": "bg-fuchsia-900 hover:bg-fuchsia-800",
//       URCWF: "bg-sky-900 hover:bg-sky-800",
//       UROY: "bg-lime-900 hover:bg-lime-800",
//     };

//     return colorMap[ticker] || "bg-slate-700 hover:bg-slate-600";
//   };

//   // useEffect(() => {
//   //   const fetchNewsItems = async () => {
//   //     try {
//   //       const response = await fetch(
//   //         `https://web-production-d96b.up.railway.app/api/press-release/`
//   //       );
//   //       const data = await response.json();
//   //       const foundItem = data.find((item) => item.id === id);
//   //       if (foundItem) {
//   //         setNewsItem(foundItem);
//   //       } else {
//   //         setNewsItem(null);
//   //       }
//   //       setLoading(false);
//   //     } catch (error) {
//   //       console.error("Error fetching news items:", error);
//   //       setLoading(false);
//   //     }
//   //   };

//   //   fetchNewsItems();
//   // }, [id, onIdAvailable]);
//   useEffect(() => {
//     const fetchNewsItems = async () => {
//       try {
//         const response = await fetch(
//           `https://web-production-d96b.up.railway.app/api/press-release/`
//         );
//         const data = await response.json();
//         const foundItem = data.find((item) => item.id === id);
//         if (foundItem) {
//           setNewsItem(foundItem);
//           if (onIdAvailable) {
//             onIdAvailable(foundItem.id); // Pass the ID to parent component
//           }
//         } else {
//           setNewsItem(null);
//         }
//         setLoading(false);
//       } catch (error) {
//         console.error("Error fetching news items:", error);
//         setLoading(false);
//       }
//     };

//     fetchNewsItems();
//   }, [id, onIdAvailable]);

//   if (loading) {
//     return <Loader />;
//   }

//   if (!newsItem) {
//     return <div>No news found</div>;
//   }

//   const formattedContent = Array.isArray(newsItem.inner_content_paragraphs)
//     ? newsItem.inner_content_paragraphs
//     : typeof newsItem.inner_content_paragraphs === "string"
//     ? newsItem.inner_content_paragraphs.split("\n")
//     : [];

//   const combinedParagraphs = [];
//   let tempParagraph = "";
//   formattedContent.forEach((paragraph, index) => {
//     tempParagraph += `${paragraph} `;
//     if ((index + 1) % 2 === 0 || index === formattedContent.length - 1) {
//       combinedParagraphs.push(tempParagraph.trim());
//       tempParagraph = "";
//     }
//   });

//   const parseTickerSymbols = (tickerString) => {
//     if (!tickerString) return ["GENERAL"];
//     const tickers = tickerString.split(",").map((ticker) => ticker.trim());
//     return [...new Set(tickers.filter((ticker) => ticker))];
//   };

//   return (
//     <div>
//       <Navbar />
//       <div className="bg-white min-h-screen  sec-1 ">
//         <div className="flex flex-col md:flex-row  space-y-6 md:space-y-0 md:space-x-14">
//           <div className="flex-1 space-y-4 md:mb-24 mt-5">
//             <div className="pb-4 flex-1 space-y-2">
//               <div className="flex flex-wrap gap-4 mb-8">
//                 {newsItem.tickers?.map((tickerData, index) => {
//                   // Check if ticker_data exists and has required properties
//                   if (!tickerData?.ticker_data) return null;

//                   const intradayChange =
//                     tickerData.ticker_data.intraday_change ?? 0;
//                   const currentPrice =
//                     tickerData.ticker_data.current_price ?? 0;
//                   const companyName =
//                     tickerData.ticker_data.company_name || "N/A";

//                   const backgroundColor =
//                     intradayChange >= 0 ? "bg-green-100/90" : "bg-red-100";
//                   const textColor =
//                     intradayChange >= 0 ? "text-green-700" : "text-red-600";

//                   return (
//                     <div
//                       key={index}
//                       className="border border-date/30 bg-green/10 rounded-lg  p-3 w-[150px]"
//                     >
//                       <p
//                         className={`w-fit py-[2px] text-white px-2 rounded-sm text-[12px] font-semibold ${getTickerColor(
//                           tickerData.ticker
//                         )}`}
//                       >
//                         {tickerData.ticker}
//                       </p>
//                       <p className="text-sm mt-3 leading-4">{companyName}</p>
//                       {/* New flex container for price and change */}
//                       <div className="mt-5 flex items-center justify-around gap-x-2">
//                         <p className="text-sm font-semibold">
//                           $
//                           {typeof currentPrice === "number"
//                             ? currentPrice.toFixed(2)
//                             : "0.00"}
//                         </p>
//                         <p
//                           className={`flex gap-x-1 items-center ${backgroundColor} py-[2px] px-2 ${textColor} rounded-[3px] w-fit font-bold`}
//                         >
//                           <span className="text-[12px]">
//                             {intradayChange >= 0 ? (
//                               <FaArrowUp />
//                             ) : (
//                               <FaArrowDown />
//                             )}
//                           </span>
//                           <span className="font-bold text-[13.5px]">
//                             {typeof intradayChange === "number"
//                               ? intradayChange.toFixed(2)
//                               : "0.00"}
//                           </span>
//                         </p>
//                       </div>
//                     </div>
//                   );
//                 })}
//               </div>

//               <p className="py-1 w-fit text-green font-semibold tracking-wide uppercase text-[13px]">
//                 FISSION URANIUM HAS RELEASED AN UPDATE
//               </p>

//               <h1 className="text-[25px] sm:text-[30px] font-extrabold leading-[34px] sm:leading-[40px] text-black1/90 mb-2">
//                 {newsItem.title}
//               </h1>

//               <div className="flex gap-x-4 items-center text-sm flex-wrap space-y-2 sm:space-y-0">
//                 <p className="flex items-center font-medium text-lightgay">
//                   Publisher:{" "}
//                   <span className="font-normal text-date ml-1">
//                     {newsItem.publisher}
//                   </span>
//                 </p>

//                 <p className="flex items-center text-lightgay font-medium">
//                   Published on:{" "}
//                   <span className="font-normal text-date ml-1">
//                     {new Date(newsItem.date).toLocaleDateString("en-US", {
//                       year: "numeric",
//                       month: "short",
//                       day: "numeric",
//                     })}
//                   </span>
//                 </p>
//               </div>
//             </div>

//             <hr className="border-date" />

//             <div className="py-4">
//               <div className="text-[17.5px] text-lightgray font-normal mt-4 space-y-4">
//                 {combinedParagraphs.map((paragraph, index) => (
//                   <p key={index}>{paragraph}</p>
//                 ))}
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default PressReleasePage;

import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";
import Loader from "../components/Loader";
import { FaArrowUp } from "react-icons/fa6";
import { FaArrowDown } from "react-icons/fa";
import { ChevronLeft, ChevronRight } from "lucide-react";

const PressReleasePage = ({ onIdAvailable }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [newsItem, setNewsItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [allNews, setAllNews] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(-1);
  const [errorMessage, setErrorMessage] = useState(""); // State to store error message
  const [isModalOpen, setIsModalOpen] = useState(false); // State to control modal visibility

  // Predefined -800 color palette
  const colorOptions = [
    "bg-indigo-800 hover:bg-indigo-700",
    "bg-emerald-800 hover:bg-emerald-700",
    "bg-purple-800 hover:bg-purple-700",
    "bg-rose-800 hover:bg-rose-700",
    "bg-amber-800 hover:bg-amber-700",
    "bg-cyan-800 hover:bg-cyan-700",
    "bg-teal-800 hover:bg-teal-700",
    "bg-blue-800 hover:bg-blue-700",
    "bg-fuchsia-800 hover:bg-fuchsia-700",
    "bg-slate-800 hover:bg-slate-700",
    "bg-red-800 hover:bg-red-700",
    "bg-orange-800 hover:bg-orange-700",
    "bg-violet-800 hover:bg-violet-700",
    "bg-pink-800 hover:bg-pink-700",
    "bg-sky-800 hover:bg-sky-700",
    "bg-lime-800 hover:bg-lime-700",
    "bg-amber-900 hover:bg-amber-800",
    "bg-purple-900 hover:bg-purple-800",
    "bg-teal-900 hover:bg-teal-800",
    "bg-indigo-900 hover:bg-indigo-800",
    "bg-emerald-900 hover:bg-emerald-800",
    "bg-cyan-900 hover:bg-cyan-800",
    "bg-blue-900 hover:bg-blue-700",
    "bg-rose-900 hover:bg-rose-800",
    "bg-violet-900 hover:bg-violet-800",
    "bg-fuchsia-900 hover:bg-fuchsia-800",
    "bg-sky-900 hover:bg-sky-800",
    "bg-lime-900 hover:bg-lime-800",
  ];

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
  const handleTickerClick = async (stockTicker) => {
    setErrorMessage(""); // Clear any previous error message
    console.log(`Checking existence for /stock-details/${stockTicker}`);
    const exists = await checkSubpageExists(stockTicker);

    if (exists) {
      // Open the stock details page in a new tab
      window.open(`/stock-details/${stockTicker}`, "_blank");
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

  // Function to get a random color
  const getRandomColor = () => {
    return colorOptions[Math.floor(Math.random() * colorOptions.length)];
  };

  // // Function to handle navigation to stock details
  // const handleStockDetailsNavigation = (ticker) => {
  //   navigate(`/stock-details/${ticker}`);
  // };

  useEffect(() => {
    const fetchNewsItems = async () => {
      try {
        const response = await fetch(
          `https://web-production-d96b.up.railway.app/api/press-release/`
        );
        const data = await response.json();
        setAllNews(data);
        const index = data.findIndex((item) => item.id === id);
        setCurrentIndex(index);
        const foundItem = data[index];
        if (foundItem) {
          setNewsItem(foundItem);
          if (onIdAvailable) {
            onIdAvailable(foundItem.id);
          }
        } else {
          setNewsItem(null);
        }
        setLoading(false);
      } catch (error) {
        console.error("Error fetching news items:", error);
        setLoading(false);
      }
    };

    fetchNewsItems();
  }, [id, onIdAvailable]);

  const handleNext = () => {
    if (currentIndex < allNews.length - 1) {
      const nextItem = allNews[currentIndex + 1];
      navigate(`/news/press-release/${nextItem.id}`);
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      const prevItem = allNews[currentIndex - 1];
      navigate(`/news/press-release/${prevItem.id}`);
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }
  };

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, [id]);

  if (loading) {
    return <Loader />;
  }

  if (!newsItem) {
    return <div>No news found</div>;
  }

  const formattedContent = Array.isArray(newsItem.inner_content_paragraphs)
    ? newsItem.inner_content_paragraphs
    : typeof newsItem.inner_content_paragraphs === "string"
    ? newsItem.inner_content_paragraphs.split("\n")
    : [];

  const combinedParagraphs = [];
  let tempParagraph = "";
  formattedContent.forEach((paragraph, index) => {
    tempParagraph += `${paragraph} `;
    if ((index + 1) % 2 === 0 || index === formattedContent.length - 1) {
      combinedParagraphs.push(tempParagraph.trim());
      tempParagraph = "";
    }
  });

  // Get only the first ticker
  const firstTicker = newsItem.tickers?.[0];

  // Generate a random color for the ticker
  const tickerColor = getRandomColor();

  return (
    <div>
      {isModalOpen && (
        <div
          className="fixed inset-0 flex items-center justify-center bg-black1/50 z-50 transition-colors"
          onClick={closeModal} // Close modal on clicking outside
        >
          <div
            className="bg-white p-4 rounded shadow-md w-96"
            // onClick={(e) => e.stopPropagation()} // Prevent closing modal on content click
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

      <Navbar />
      <div className="bg-white min-h-screen sec-1">
        <div className="flex flex-col md:flex-row space-y-6 md:space-y-0 md:space-x-14">
          <div className="flex-1 space-y-4 md:mb-24 mt-5">
            <div className="pb-4 flex-1 space-y-2">
              {firstTicker && firstTicker.ticker_data && (
                <div
                  className="flex flex-wrap gap-4 mb-8 cursor-pointer"
                  onClick={() => handleTickerClick(firstTicker.ticker)}
                >
                  <div
                    key={firstTicker.ticker}
                    className="border border-date/30 bg-green/10 rounded-lg p-3 w-[150px]"
                  >
                    <p
                      className={`w-fit py-[2px] text-white px-2 rounded-sm text-[12px] font-semibold ${tickerColor}`}
                    >
                      {firstTicker.ticker}
                    </p>
                    <p className="text-sm mt-3 leading-4">
                      {firstTicker.ticker_data.company_name || "N/A"}
                    </p>
                    <div className="mt-5 flex items-center justify-around gap-x-2">
                      <p className="text-sm font-semibold">
                        $
                        {typeof firstTicker.ticker_data.current_price ===
                        "number"
                          ? firstTicker.ticker_data.current_price.toFixed(2)
                          : "0.00"}
                      </p>
                      <p
                        className={`flex gap-x-1 items-center ${
                          firstTicker.ticker_data.intraday_change >= 0
                            ? "bg-green-100/90"
                            : "bg-red-100"
                        } py-[2px] px-2 ${
                          firstTicker.ticker_data.intraday_change >= 0
                            ? "text-green-700"
                            : "text-red-600"
                        } rounded-[3px] w-fit font-bold`}
                      >
                        <span className="text-[12px]">
                          {firstTicker.ticker_data.intraday_change >= 0 ? (
                            <FaArrowUp />
                          ) : (
                            <FaArrowDown />
                          )}
                        </span>
                        <span className="font-bold text-[13.5px]">
                          {typeof firstTicker.ticker_data.intraday_change ===
                          "number"
                            ? firstTicker.ticker_data.intraday_change.toFixed(2)
                            : "0.00"}
                        </span>
                      </p>
                    </div>
                  </div>
                </div>
              )}
              <p className="py-1 w-fit text-green2 font-semibold tracking-wide uppercase text-[13px]">
                <span
                  className={`mr-2 py-[2px] text-white px-2 rounded-sm text-[12px] font-semibold ${tickerColor}`}
                >
                  {firstTicker?.ticker || "TICKER"}
                </span>
                HAS RELEASED AN UPDATE
              </p>

              <h1 className="text-[25px] sm:text-[30px] font-extrabold leading-[34px] sm:leading-[40px] text-black1/90 mb-2">
                {newsItem.title}
              </h1>

              <div className="flex gap-x-4 items-center text-sm flex-wrap space-y-2 sm:space-y-0">
                <p className="flex items-center font-medium text-lightgay">
                  Publisher:{" "}
                  <span className="font-normal text-date ml-1">
                    {newsItem.publisher}
                  </span>
                </p>

                <p className="flex items-center text-lightgay font-medium">
                  Published on:{" "}
                  <span className="font-normal text-date ml-1">
                    {new Date(newsItem.date).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "short",
                      day: "numeric",
                    })}
                  </span>
                </p>
              </div>
            </div>

            <hr className="border-date" />

            <div className="py-4">
              <div className="text-[17.5px] text-lightgray font-normal mt-4 space-y-4">
                {combinedParagraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </div>

            {/* Navigation Section */}
            <div className="flex justify-center gap-3 items-center mt-12 mb-6">
              <button
                className="group flex items-center gap-1 px-4 py-2.5 rounded-lg bg-green2 hover:bg-green2/90 transition-all shadow-sm disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-green2"
                onClick={handlePrev}
                disabled={currentIndex === 0}
              >
                <ChevronLeft className="w-4 h-4 text-white" />
                <span className="text-sm font-medium text-white">Previous</span>
              </button>

              <button
                className="group flex items-center gap-1 px-4 py-2.5 rounded-lg bg-green2 hover:bg-green2/90 transition-all shadow-sm disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-green2"
                onClick={handleNext}
                disabled={currentIndex === allNews.length - 1}
              >
                <span className="text-sm font-medium text-white">Next</span>
                <ChevronRight className="w-4 h-4 text-white" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PressReleasePage;
