// import { useState, useEffect } from "react";
// import { Link } from "react-router-dom";
// import Footer from "../../components/Footer";
// import NewsChainReaction from "../../components/NewsChainReaction";

// const UraniumPressReleaseNewsPage = () => {
//   const [newsData, setNewsData] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   // Function to format the date from API
//   const formatDate = (dateString) => {
//     const date = new Date(dateString);
//     return date.toLocaleDateString("en-US", {
//       year: "numeric",
//       month: "short",
//       day: "numeric",
//     });
//   };

//   // Fetch data from API
//   useEffect(() => {
//     const fetchNewsData = async () => {
//       try {
//         const response = await fetch(
//           "https://web-production-d96b.up.railway.app/api/press-release/"
//         ); // Replace with actual API endpoint
//         if (!response.ok) {
//           throw new Error("Failed to fetch news data");
//         }
//         const data = await response.json();
//         setNewsData(data);
//       } catch (err) {
//         console.error("Error fetching news data:", err);
//         setError("Unable to load news data. Please try again later.");
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchNewsData();
//   }, []);

//   // Conditional rendering based on loading, error, and data availability
//   if (loading) {
//     return (
//       <div className=" py-16 md:py-28 w-full h-full mb-10 featured-news overflow-x-hidden text-center text-white">
//         <h2 className="text-lg font-semibold">Loading...</h2>
//       </div>
//     );
//   }

//   if (error) {
//     return (
//       <div className=" py-16 md:py-28 w-full h-full mb-10 featured-news overflow-x-hidden text-center text-red-500">
//         <h2 className="text-lg font-semibold">{error}</h2>
//       </div>
//     );
//   }

//   if (!newsData || newsData.length === 0) {
//     return (
//       <div className=" py-16 md:py-28 w-full h-full mb-10 featured-news overflow-x-hidden text-center text-white">
//         <h2 className="text-lg font-semibold">No Data Available</h2>
//       </div>
//     );
//   }

//   return (
//     <div className="">
//       {/* breadcrumb */}
//       <div>
//         <div className="bg-black1 shadow-lg px-6 md:px-20 py-5 fixed top-0 left-0 w-full z-50">
//           <ul className="flex gap-x-1 md:gap-x-2 text-[12px] md:text-sm text-white/40 lato tracking-[0.3px]">
//             <a
//               className="hover:text-lime2 font-medium transition-all duration-200"
//               href="/news"
//             >
//               News
//             </a>
//             <span> &gt; </span>
//             <a
//               className="hover:text-lime2 font-medium transition-all duration-200"
//               href="/news/uranium-press-release-news"
//             >
//               Press Release
//             </a>
//           </ul>
//         </div>
//       </div>

//       {/* news  */}
//       <div className="w-full md:w-[76%] mx-auto px-6 md:px-20 mt-10 py-10 md:py-20 h-full mb-10 featured-news overflow-x-hidden">
//         <h2 className="flex items-center text-[1rem] md:text-[1.6rem] font-medium text-white capitalize mb-1">
//           <i className="ri-menu-4-fill text-lime1 mr-2 -ml-1"></i>
//           Press Release
//         </h2>

//         <div className="text-white w-full lg:w-[98%]">
//           <div className="mx-auto">
//             {newsData.map((item) => (
//               <Link
//                 to={`/news/press-release/${item.id}`}
//                 key={item.id}
//                 className="flex group flex-col sm:flex-row py-7 border-b border-white/10 news-card"
//               >
//                 <img
//                   src={
//                     item.thumbnail ||
//                     "https://artsmidnorthcoast.com/wp-content/uploads/2014/05/no-image-available-icon-6-300x188.png"
//                   }
//                   alt={"News Image"}
//                   className="w-52 h-32 md:h-[180px] object-cover group-hover:opacity-80 transition-all duration-200 rounded-lg"
//                   style={{ minWidth: "20rem" }}
//                 />
//                 <div className="mt-4 sm:mt-0 sm:ml-8 flex flex-col justify-between">
//                   <div>
//                     <span className="bg-lime1 text-black font-semibold text-xs px-2 py-1 uppercase">
//                       {item.ticker || "General"}
//                     </span>
//                     <a
//                       href={item.news_link}
//                       target="_blank"
//                       rel="noopener noreferrer"
//                     >
//                       <h2 className="text-lg md:text-[1.35rem] font-semibold text-white/90 mt-2 tracking-[0.5px] group-hover:text-lime1 transition-all duration-200">
//                         {item.title || "Untitled"}
//                       </h2>
//                     </a>
//                   </div>
//                   <p className="text-xs mt-2 md:mb-[11px] md:text-[12px] font-medium text-white/25">
//                     <span>
//                       {formatDate(item.publish_date) || "Unknown Date"}
//                     </span>
//                     &nbsp; | &nbsp;
//                     <span>{item.publisher || "Unknown"}</span>
//                   </p>
//                 </div>
//               </Link>
//             ))}
//           </div>
//         </div>
//       </div>

//       {/* news cards  */}
//       <NewsChainReaction />

//       {/* footer  */}
//       <Footer />
//     </div>
//   );
// };

// export default UraniumPressReleaseNewsPage;

// import { useState, useEffect } from "react";
// import { Link } from "react-router-dom";
// import Footer from "../../components/Footer";
// import NewsChainReaction from "../../components/NewsChainReaction";

// const UraniumPressReleaseNewsPage = () => {
//   const [newsData, setNewsData] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [searchQuery, setSearchQuery] = useState("");
//   const [filteredNews, setFilteredNews] = useState([]);

//   // Color mapping for different tickers
//   const getTickerColor = (ticker) => {
//     const colorMap = {
//       // First ticker colors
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

//   // Function to parse ticker symbols and ensure unique colors
//   const parseTickerSymbols = (tickerString) => {
//     if (!tickerString) return ["GENERAL"];
//     const tickers = tickerString.split(",").map((ticker) => ticker.trim());
//     // Remove any empty strings and duplicates
//     return [...new Set(tickers.filter((ticker) => ticker))];
//   };

//   const formatDate = (dateString) => {
//     const date = new Date(dateString);
//     return date.toLocaleDateString("en-US", {
//       year: "numeric",
//       month: "short",
//       day: "numeric",
//     });
//   };

//   useEffect(() => {
//     const fetchNewsData = async () => {
//       try {
//         const response = await fetch(
//           "https://web-production-d96b.up.railway.app/api/press-release/"
//         );
//         if (!response.ok) {
//           throw new Error("Failed to fetch news data");
//         }
//         const data = await response.json();
//         setNewsData(data);
//         setFilteredNews(data);
//       } catch (err) {
//         console.error("Error fetching news data:", err);
//         setError("Unable to load news data. Please try again later.");
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchNewsData();
//   }, []);

//   const handleSearchChange = (e) => {
//     const query = e.target.value.toLowerCase();
//     setSearchQuery(query);

//     const filtered = newsData.filter(
//       (item) =>
//         (item.title && item.title.toLowerCase().includes(query)) ||
//         (item.ticker_symbol &&
//           item.ticker_symbol.toLowerCase().includes(query)) ||
//         (item.publisher && item.publisher.toLowerCase().includes(query))
//     );

//     setFilteredNews(filtered);
//   };

//   if (loading) {
//     return (
//       <div className="py-16 md:py-28 w-full h-full mb-10 featured-news overflow-x-hidden text-center text-white">
//         <h2 className="text-lg font-semibold">Loading...</h2>
//       </div>
//     );
//   }

//   if (error) {
//     return (
//       <div className="py-16 md:py-28 w-full h-full mb-10 featured-news overflow-x-hidden text-center text-red-500">
//         <h2 className="text-lg font-semibold">{error}</h2>
//       </div>
//     );
//   }

//   if (!newsData || newsData.length === 0) {
//     return (
//       <div className="py-16 md:py-28 w-full h-full mb-10 featured-news overflow-x-hidden text-center text-white">
//         <h2 className="text-lg font-semibold">No Data Available</h2>
//       </div>
//     );
//   }

//   return (
//     <div className="">
//       <div className="bg-black1 shadow-lg px-6 md:px-20 py-5 fixed top-0 left-0 w-full z-50">
//         <ul className="flex gap-x-1 md:gap-x-2 text-[12px] md:text-sm text-white/40 lato tracking-[0.3px]">
//           <Link
//             className="hover:text-lime2 font-medium transition-all duration-200"
//             to="/news"
//           >
//             News
//           </Link>
//           <span> &gt; </span>
//           <Link
//             className="hover:text-lime2 font-medium transition-all duration-200"
//             to="/news/uranium-companies-press-release"
//           >
//             Uranium Companies Press Release
//           </Link>
//         </ul>
//       </div>

//       <div className="pt-20 px-6 md:px-20 w-full md:w-[76%] mx-auto">
//         <input
//           type="text"
//           className="p-2 rounded-sm w-full max-w-lg bg-zinc-800/20 text-sm text-white/90 placeholder:text-white/30"
//           placeholder="Search news by title, ticker, or publisher..."
//           value={searchQuery}
//           onChange={handleSearchChange}
//         />
//       </div>

//       <div className="w-full md:w-[76%] mx-auto px-6 md:px-20 mt-5 py-10 md:py-10 h-full mb-10 featured-news overflow-x-hidden">
//         <h2 className="flex items-center text-[1rem] md:text-[1.6rem] font-medium text-white capitalize mb-1">
//           <i className="ri-menu-4-fill text-lime1 mr-2 -ml-1"></i>
//           Uranium Companies Press Release
//         </h2>

//         <div className="text-white w-full lg:w-[98%]">
//           <div className="mx-auto">
//             {filteredNews.length > 0 ? (
//               filteredNews.map((item) => (
//                 <Link
//                   to={`/news/press-release/${item.id}`}
//                   key={item.id}
//                   className="flex group flex-col sm:flex-row py-7 border-b border-white/10 news-card"
//                 >
//                   <img
//                     src={
//                       item.thumbnail ||
//                       "https://artsmidnorthcoast.com/wp-content/uploads/2014/05/no-image-available-icon-6-300x188.png"
//                     }
//                     alt={"News Image"}
//                     className="w-52 h-32 md:h-[180px] object-cover group-hover:opacity-80 transition-all duration-200 rounded-lg"
//                     style={{ minWidth: "20rem" }}
//                   />
//                   <div className="mt-4 sm:mt-0 sm:ml-8 flex flex-col justify-between">
//                     <div>
//                       <div className="flex flex-wrap gap-2">
//                         {parseTickerSymbols(item.ticker_symbol).map(
//                           (ticker, index) => (
//                             <span
//                               key={index}
//                               className={`${getTickerColor(
//                                 ticker
//                               )} text-white font-semibold text-xs px-2 py-1 uppercase rounded transition-colors duration-200`}
//                             >
//                               {ticker}
//                             </span>
//                           )
//                         )}
//                       </div>
//                       <h2 className="text-lg md:text-[1.35rem] font-semibold text-white/90 mt-2 tracking-[0.5px] group-hover:text-lime1 transition-all duration-200">
//                         {item.title || "Untitled"}
//                       </h2>
//                     </div>
//                     <p className="text-xs mt-2 md:mb-[11px] md:text-[12px] font-medium text-white/25">
//                       <span>{formatDate(item.date) || "Unknown Date"}</span>
//                       &nbsp; | &nbsp;
//                       <span>{item.publisher || "Unknown"}</span>
//                     </p>
//                   </div>
//                 </Link>
//               ))
//             ) : (
//               <p className="text-center text-white/50 py-10">
//                 No matching news found.
//               </p>
//             )}
//           </div>
//         </div>
//       </div>
//       {/* <NewsChainReaction /> */}
//       <Footer />
//     </div>
//   );
// };

// export default UraniumPressReleaseNewsPage;

import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Footer from "../../components/Footer";
import NewsChainReaction from "../../components/NewsChainReaction";

const UraniumPressReleaseNewsPage = () => {
  const [newsData, setNewsData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [filteredNews, setFilteredNews] = useState([]);

  // Color mapping for different tickers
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
      URG: "bg-blue-900 hover:bg-blue-800",
      FMST: "bg-rose-900 hover:bg-rose-800",
      FMSTW: "bg-violet-900 hover:bg-violet-800",
      "MEC.CN": "bg-fuchsia-900 hover:bg-fuchsia-800",
      URCWF: "bg-sky-900 hover:bg-sky-800",
      UROY: "bg-lime-900 hover:bg-lime-800",
    };

    return colorMap[ticker] || "bg-slate-700 hover:bg-slate-600";
  };

  // Function to get unique tickers from an item
  const getTickersFromItem = (item) => {
    let tickers = [];

    // First try to get tickers from the tickers array
    if (item.tickers && Array.isArray(item.tickers)) {
      tickers = item.tickers
        .map((ticker) => ticker.ticker)
        .filter((ticker) => ticker && ticker !== "GENERAL");
    }

    // If no tickers found in tickers array, try ticker_symbol
    if (tickers.length === 0 && item.ticker_symbol) {
      tickers = item.ticker_symbol
        .split(",")
        .map((ticker) => ticker.trim())
        .filter((ticker) => ticker && ticker !== "GENERAL");
    }

    // Remove duplicates
    return [...new Set(tickers)];
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  useEffect(() => {
    const fetchNewsData = async () => {
      try {
        const response = await fetch(
          "https://web-production-d96b.up.railway.app/api/press-release/"
        );
        if (!response.ok) {
          throw new Error("Failed to fetch news data");
        }
        const data = await response.json();
        setNewsData(data);
        setFilteredNews(data);
      } catch (err) {
        console.error("Error fetching news data:", err);
        setError("Unable to load news data. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchNewsData();
  }, []);

  const handleSearchChange = (e) => {
    const query = e.target.value.toLowerCase();
    setSearchQuery(query);

    const filtered = newsData.filter(
      (item) =>
        (item.title && item.title.toLowerCase().includes(query)) ||
        getTickersFromItem(item).some((ticker) =>
          ticker.toLowerCase().includes(query)
        ) ||
        (item.publisher && item.publisher.toLowerCase().includes(query))
    );

    setFilteredNews(filtered);
  };

  if (loading) {
    return (
      <div className="py-16 md:py-28 w-full h-full mb-10 featured-news overflow-x-hidden text-center text-white">
        <h2 className="text-lg font-semibold">Loading...</h2>
      </div>
    );
  }

  if (error) {
    return (
      <div className="py-16 md:py-28 w-full h-full mb-10 featured-news overflow-x-hidden text-center text-red-500">
        <h2 className="text-lg font-semibold">{error}</h2>
      </div>
    );
  }

  if (!newsData || newsData.length === 0) {
    return (
      <div className="py-16 md:py-28 w-full h-full mb-10 featured-news overflow-x-hidden text-center text-white">
        <h2 className="text-lg font-semibold">No Data Available</h2>
      </div>
    );
  }

  return (
    <div className="">
      <div className="bg-black1 shadow-lg px-6 md:px-20 py-5 fixed top-0 left-0 w-full z-50">
        <ul className="flex gap-x-1 md:gap-x-2 text-[12px] md:text-sm text-white/40 lato tracking-[0.3px]">
          <Link
            className="hover:text-lime2 font-medium transition-all duration-200"
            to="/news"
          >
            News
          </Link>
          <span> &gt; </span>
          <Link
            className="hover:text-lime2 font-medium transition-all duration-200"
            to="/news/uranium-companies-press-release"
          >
            Uranium Companies Press Release
          </Link>
        </ul>
      </div>

      <div className="pt-20 px-6 md:px-20 w-full md:w-[76%] mx-auto">
        <input
          type="text"
          className="p-2 rounded-sm w-full max-w-lg bg-zinc-800/20 text-sm text-white/90 placeholder:text-white/30"
          placeholder="Search news by title, ticker, or publisher..."
          value={searchQuery}
          onChange={handleSearchChange}
        />
      </div>

      <div className="w-full md:w-[76%] mx-auto px-6 md:px-20 mt-5 py-10 md:py-10 h-full mb-10 featured-news overflow-x-hidden">
        <h2 className="flex items-center text-[1rem] md:text-[1.6rem] font-medium text-white capitalize mb-1">
          <i className="ri-menu-4-fill text-lime1 mr-2 -ml-1"></i>
          Uranium Companies Press Release
        </h2>

        <div className="text-white w-full lg:w-[98%]">
          <div className="mx-auto">
            {filteredNews.length > 0 ? (
              filteredNews.map((item) => (
                <Link
                  to={`/news/press-release/${item.id}`}
                  key={item.id}
                  className="flex group flex-col sm:flex-row py-7 border-b border-white/10 news-card"
                >
                  <img
                    src={
                      item.thumbnail ||
                      "https://artsmidnorthcoast.com/wp-content/uploads/2014/05/no-image-available-icon-6-300x188.png"
                    }
                    alt={"News Image"}
                    className="w-52 h-32 md:h-[180px] object-cover group-hover:opacity-80 transition-all duration-200 rounded-lg"
                    style={{ minWidth: "20rem" }}
                  />
                  <div className="mt-4 sm:mt-0 sm:ml-8 flex flex-col justify-between">
                    <div>
                      <div className="flex flex-wrap gap-2">
                        {getTickersFromItem(item).map((ticker, index) => (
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
                      <h2 className="text-lg md:text-[1.35rem] font-semibold text-white/90 mt-2 tracking-[0.5px] group-hover:text-lime1 transition-all duration-200">
                        {item.title || "Untitled"}
                      </h2>
                    </div>
                    <p className="text-xs mt-2 md:mb-[11px] md:text-[12px] font-medium text-white/25">
                      <span>{formatDate(item.date) || "Unknown Date"}</span>
                      &nbsp; | &nbsp;
                      <span>{item.publisher || "Unknown"}</span>
                    </p>
                  </div>
                </Link>
              ))
            ) : (
              <p className="text-center text-white/50 py-10">
                No matching news found.
              </p>
            )}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default UraniumPressReleaseNewsPage;
