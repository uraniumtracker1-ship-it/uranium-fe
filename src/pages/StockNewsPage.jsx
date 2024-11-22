// import { useParams } from "react-router-dom";
// import { useEffect, useState } from "react";
// import Navbar from "../components/Navbar";
// import Footer from "../components/Footer";
// import Loader from "../components/Loader";
// import { Calendar, User } from "lucide-react";

// const StockNewsPage = () => {
//   const { id } = useParams();
//   const [newsItem, setNewsItem] = useState(null);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const fetchNewsItems = async () => {
//       try {
//         const response = await fetch(
//           `https://web-production-d96b.up.railway.app/api/stocknews/`
//         );
//         const data = await response.json();
//         const foundItem = data.find((item) => item.id === id);
//         setNewsItem(foundItem || null);
//         setLoading(false);
//       } catch (error) {
//         console.error("Error fetching news items:", error);
//         setLoading(false);
//       }
//     };
//     fetchNewsItems();
//   }, [id]);

//   if (loading) return <Loader />;
//   if (!newsItem) return <div>No news found :</div>;

//   const formattedContent = Array.isArray(newsItem.content)
//     ? newsItem.content
//     : typeof newsItem.content === "string"
//     ? newsItem.content.split("\n")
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

//   return (
//     <div>
//       <Navbar />
//       <div className="bg-black1 min-h-screen mt-[86px] sec-1 w-full md:w-[82%] mx-auto">
//         <div className="flex flex-col md:flex-row px-6 md:px-20 mt-6 space-y-6 md:space-y-0 md:space-x-14">
//           <div className="flex-1 space-y-4 md:mb-24 mt-5">
//             <div className="pb-4 flex-1 space-y-4">
//               <p className="px-3 py-1 bg-lime2 w-fit text-black1 font-semibold uppercase text-[13px]">
//                 {newsItem.ticker}
//               </p>
//               <h1 className="text-[25px] sm:text-[30px] font-extrabold leading-[34px] sm:leading-[40px] text-white/90">
//                 {newsItem.title}
//               </h1>
//               <div className="flex gap-x-4 items-center text-sm flex-wrap space-y-2 sm:space-y-0">
//                 <p className="flex items-center font-medium text-white/80">
//                   Publisher:{" "}
//                   <span className="font-normal text-white/60 ml-1">
//                     {newsItem.publisher}
//                   </span>
//                 </p>
//                 <p className="flex items-center text-white/80 font-medium">
//                   Published on:{" "}
//                   <span className="font-normal text-white/60 ml-1">
//                     {new Date(newsItem.publish_date).toLocaleDateString(
//                       "en-US",
//                       {
//                         year: "numeric",
//                         month: "short",
//                         day: "numeric",
//                       }
//                     )}
//                   </span>
//                 </p>
//               </div>
//             </div>
//             <hr className="border-white/10" />
//             <div className="py-4">
//               <img
//                 className="w-fit h-[400px]"
//                 src={newsItem.image_url}
//                 alt="News"
//               />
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

// export default StockNewsPage;

// import { useParams } from "react-router-dom";
// import { useEffect, useState } from "react";
// import Navbar from "../components/Navbar";
// import Footer from "../components/Footer";
// import Loader from "../components/Loader";
// import { Calendar, User } from "lucide-react";
// import NewsStockRelatedArticles from "../components/NewsStocksRelatedArticles";

// const StockNewsPage = ({ onIdAvailable }) => {
//   const { id } = useParams();
//   const [newsItem, setNewsItem] = useState(null);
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

//     return colorMap[ticker] || "bg-slate-700 hover:bg-slate-600";
//   };

//   // Function to parse and split multiple ticker symbols
//   const parseTickerSymbols = (tickerString) => {
//     if (!tickerString) return ["GENERAL"];
//     const tickers = tickerString.split(",").map((ticker) => ticker.trim());
//     // Remove any empty strings and duplicates
//     return [...new Set(tickers.filter((ticker) => ticker))];
//   };

//   useEffect(() => {
//     if (id) {
//       onIdAvailable?.(id); // Pass the news ID to the parent component
//     }
//     const fetchNewsItems = async () => {
//       try {
//         const response = await fetch(
//           `https://web-production-d96b.up.railway.app/api/stocknews/`
//         );
//         const data = await response.json();
//         const foundItem = data.find((item) => item.id === id);
//         setNewsItem(foundItem || null);
//         setLoading(false);
//       } catch (error) {
//         console.error("Error fetching news items:", error);
//         setLoading(false);
//       }
//     };
//     fetchNewsItems();
//   }, [id, onIdAvailable]);

//   if (loading) return <Loader />;
//   if (!newsItem) return <div>No news found :</div>;

//   const formattedContent = Array.isArray(newsItem.content)
//     ? newsItem.content
//     : typeof newsItem.content === "string"
//     ? newsItem.content.split("\n")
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

//   return (
//     <div>
//       <Navbar />
//       <div className="bg-white min-h-screen sec-1">
//         <div className="flex flex-col md:flex-row space-y-6 md:space-y-0 md:space-x-14">
//           <div className="flex-1 space-y-4 md:mb-24 mt-5">
//             <div className="pb-4 flex-1 space-y-4">
//               {/* Ticker Symbol Handling */}
//               <div className="flex flex-wrap gap-2">
//                 {parseTickerSymbols(newsItem.ticker).map((ticker, index) => (
//                   <span
//                     key={index}
//                     className={`${getTickerColor(
//                       ticker
//                     )} text-white font-semibold text-xs px-2 py-1 uppercase rounded transition-colors duration-200`}
//                   >
//                     {ticker}
//                   </span>
//                 ))}
//               </div>

//               <h1 className="text-[25px] sm:text-[30px] font-extrabold leading-[34px] sm:leading-[40px] text-black1/90">
//                 {newsItem.title}
//               </h1>
//               <div className="flex gap-x-4 items-center text-sm flex-wrap space-y-2 sm:space-y-0">
//                 <p className="flex items-center font-medium text-lightgray">
//                   Publisher:{" "}
//                   <span className="font-normal text-date ml-1">
//                     {newsItem.publisher}
//                   </span>
//                 </p>
//                 <p className="flex items-center text-lightgray font-medium">
//                   Published on:{" "}
//                   <span className="font-normal text-date ml-1">
//                     {new Date(newsItem.publish_date).toLocaleDateString(
//                       "en-US",
//                       {
//                         year: "numeric",
//                         month: "short",
//                         day: "numeric",
//                       }
//                     )}
//                   </span>
//                 </p>
//               </div>
//             </div>
//             <hr className="border-date" />
//             <div className="py-4">
//               <img
//                 className="w-fit h-[400px]"
//                 src={newsItem.image_url}
//                 alt="News"
//               />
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

// export default StockNewsPage;

import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Loader from "../components/Loader";
import { Calendar, User, ChevronLeft, ChevronRight } from "lucide-react";
import NewsStockRelatedArticles from "../components/NewsStocksRelatedArticles";

const StockNewsPage = ({ onIdAvailable }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [newsItem, setNewsItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [allNews, setAllNews] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(-1);

  const getTickerColor = (ticker) => {
    const colorMap = {
      CCO: "bg-indigo-800 hover:bg-indigo-700",
      DNN: "bg-emerald-800 hover:bg-emerald-700",
      UEC: "bg-purple-800 hover:bg-purple-700",
      LEU: "bg-rose-800 hover:bg-rose-700",
      NXE: "bg-amber-800 hover:bg-amber-700",
      CCJ: "bg-cyan-800 hover:bg-cyan-700",
      SMR: "bg-teal-800 hover:bg-teal-700",
      "BHP.AX": "bg-blue-800 hover:bg-blue-700",
      EU: "bg-fuchsia-800 hover:bg-fuchsia-700",
      PALAF: "bg-green-800 hover:bg-green-700",
      OKLO: "bg-red-800 hover:bg-red-700",
      YCA: "bg-orange-800 hover:bg-orange-700",
      URC: "bg-violet-800 hover:bg-violet-700",
      LMRXF: "bg-pink-800 hover:bg-pink-700",
      NFUNF: "bg-sky-800 hover:bg-sky-700",
      APAAF: "bg-lime-800 hover:bg-lime-700",
      PTUUF: "bg-amber-900 hover:bg-amber-800",
      ISENF: "bg-purple-900 hover:bg-purple-800",
      LAM: "bg-teal-900 hover:bg-teal-800",
      ISO: "bg-indigo-900 hover:bg-indigo-800",
      EFR: "bg-emerald-900 hover:bg-emerald-800",
      UUUU: "bg-cyan-900 hover:bg-cyan-800",
      GENERAL: "bg-zinc-700 hover:bg-zinc-600",
    };

    return colorMap[ticker] || "bg-slate-700 hover:bg-slate-600";
  };

  const parseTickerSymbols = (tickerString) => {
    if (!tickerString) return ["GENERAL"];
    const tickers = tickerString.split(",").map((ticker) => ticker.trim());
    return [...new Set(tickers.filter((ticker) => ticker))];
  };

  useEffect(() => {
    if (id) {
      onIdAvailable?.(id);
    }
    const fetchNewsItems = async () => {
      try {
        const response = await fetch(
          `https://web-production-d96b.up.railway.app/api/stocknews/`
        );
        const data = await response.json();
        setAllNews(data);
        const index = data.findIndex((item) => item.id === id);
        setCurrentIndex(index);
        const foundItem = data[index];
        if (foundItem) {
          setNewsItem(foundItem);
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
      navigate(`/news/stocknews/${nextItem.id}`);
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      const prevItem = allNews[currentIndex - 1];
      navigate(`/news/stocknews/${prevItem.id}`);
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }
  };

  if (loading) return <Loader />;
  if (!newsItem) return <div>No news found :</div>;

  const formattedContent = Array.isArray(newsItem.content)
    ? newsItem.content
    : typeof newsItem.content === "string"
    ? newsItem.content.split("\n")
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

  return (
    <div>
      <Navbar />
      <div className="bg-white min-h-screen sec-1">
        <div className="flex flex-col md:flex-row space-y-6 md:space-y-0 md:space-x-14">
          <div className="flex-1 space-y-4 md:mb-24 mt-5">
            <div className="pb-4 flex-1 space-y-4">
              <div className="flex flex-wrap gap-2">
                {parseTickerSymbols(newsItem.ticker).map((ticker, index) => (
                  <span
                    key={index}
                    className={`${getTickerColor(
                      ticker
                    )} text-white font-semibold text-xs px-2 py-1 uppercase rounded transition-colors duration-200`}
                  >
                    {ticker}
                  </span>
                ))}
              </div>

              <h1 className="text-[25px] sm:text-[30px] font-extrabold leading-[34px] sm:leading-[40px] text-black1/90">
                {newsItem.title}
              </h1>
              <div className="flex gap-x-4 items-center text-sm flex-wrap space-y-2 sm:space-y-0">
                <p className="flex items-center font-medium text-lightgray">
                  Publisher:{" "}
                  <span className="font-normal text-date ml-1">
                    {newsItem.publisher}
                  </span>
                </p>
                <p className="flex items-center text-lightgray font-medium">
                  Published on:{" "}
                  <span className="font-normal text-date ml-1">
                    {new Date(newsItem.publish_date).toLocaleDateString(
                      "en-US",
                      {
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                      }
                    )}
                  </span>
                </p>
              </div>
            </div>
            <hr className="border-date" />
            <div className="py-4">
              <img
                className="w-fit h-[400px]"
                src={newsItem.image_url}
                alt="News"
              />
              <div className="text-[17.5px] text-lightgray font-normal mt-4 space-y-4">
                {combinedParagraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>

              {/* Navigation Section */}
              <div className="flex justify-center gap-3 items-center mt-12 mb-6">
                <button
                  className="group flex items-center gap-1 px-4 py-2.5 rounded-lg bg-green2 hover:bg-green2/90 transition-all shadow-sm disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-green2"
                  onClick={handlePrev}
                  disabled={currentIndex === 0}
                >
                  <ChevronLeft className="w-4 h-4 text-white" />
                  <span className="text-sm font-medium text-white">
                    Previous
                  </span>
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
    </div>
  );
};

export default StockNewsPage;
