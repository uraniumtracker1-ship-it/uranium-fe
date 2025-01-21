// import { useState, useEffect } from "react";
// import { Link } from "react-router-dom";
// import Footer from "../../components/Footer";
// import NewsChainReaction from "../../components/NewsChainReaction";
// import noimg from "../../assets/no-image.png";
// import Loader from "../../components/Loader";

// const UraniumPressReleaseNewsPage = () => {
//   const [newsData, setNewsData] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [searchQuery, setSearchQuery] = useState("");
//   const [filteredNews, setFilteredNews] = useState([]);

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

//   // Function to get unique tickers from an item
//   const getTickersFromItem = (item) => {
//     let tickers = [];

//     // First try to get tickers from the tickers array
//     if (item.tickers && Array.isArray(item.tickers)) {
//       tickers = item.tickers
//         .map((ticker) => ticker.ticker)
//         .filter((ticker) => ticker && ticker !== "GENERAL");
//     }

//     // If no tickers found in tickers array, try ticker_symbol
//     if (tickers.length === 0 && item.ticker_symbol) {
//       tickers = item.ticker_symbol
//         .split(",")
//         .map((ticker) => ticker.trim())
//         .filter((ticker) => ticker && ticker !== "GENERAL");
//     }

//     // Remove duplicates
//     return [...new Set(tickers)];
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
//         getTickersFromItem(item).some((ticker) =>
//           ticker.toLowerCase().includes(query)
//         ) ||
//         (item.publisher && item.publisher.toLowerCase().includes(query))
//     );

//     setFilteredNews(filtered);
//   };

//   if (loading) {
//     return (
//       <div>
//         <Loader />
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
//       <div className="py-16 md:py-28 w-full h-full mb-10 featured-news overflow-x-hidden text-center text-black1">
//         <h2 className="text-lg font-semibold">No Data Available</h2>
//       </div>
//     );
//   }

//   return (
//     <div className="">
//       <div className="bg-white shadow-md px-6 md:px-20 py-5 fixed top-0 left-0 w-full z-50">
//         <ul className="flex gap-x-1 md:gap-x-2 text-[12px] md:text-sm text-lightgray lato tracking-[0.3px]">
//           <Link
//             className="hover:text-green font-medium transition-all duration-200"
//             to="/news"
//           >
//             News
//           </Link>
//           <span> &gt; </span>
//           <Link
//             className="hover:text-green font-medium transition-all duration-200"
//             to="/news/uranium-companies-press-release"
//           >
//             Uranium Companies Press Release
//           </Link>
//         </ul>
//       </div>

//       <div className="pt-20 px-6 md:px-20 w-full md:w-[76%] mx-auto">
//         <input
//           type="text"
//           className="p-2 rounded-sm w-full max-w-lg bg-white border border-date/10 text-sm text-black1/90 placeholder:text-lightgray"
//           placeholder="Search news by title, ticker, or publisher..."
//           value={searchQuery}
//           onChange={handleSearchChange}
//         />
//       </div>

//       <div className="w-full md:w-[76%] mx-auto px-6 md:px-20 mt-5 py-10 md:py-10 h-full mb-10 featured-news overflow-x-hidden">
//         <h2 className="flex frank items-center text-[1rem] md:text-[1.3rem] font-bold text-black1/80 capitalize border-b border-black1/20 pb-2 mb-6 lg:mb-4">
//           Uranium Companies Press Release
//         </h2>

//         <div className="text-black1 w-full lg:w-[98%]">
//           <div className="mx-auto">
//             {filteredNews.length > 0 ? (
//               filteredNews.map((item) => (
//                 <Link
//                   to={`/news/press-release/${item.id}`}
//                   key={item.id}
//                   className="flex group flex-col sm:flex-row py-7 border-b border-date/10 news-card"
//                 >
//                   <img
//                     src={item.thumbnail || noimg}
//                     alt={"News Image"}
//                     className="border border-date/10 w-52 h-32 md:h-[180px] object-cover group-hover:opacity-80 transition-all duration-200 rounded-lg"
//                     style={{ minWidth: "20rem" }}
//                   />
//                   <div className="mt-4 sm:mt-0 sm:ml-8 flex flex-col justify-between">
//                     <div>
//                       <div className="flex flex-wrap gap-2">
//                         {getTickersFromItem(item).map((ticker, index) => (
//                           <span
//                             key={index}
//                             className={`${getTickerColor(
//                               ticker
//                             )} text-white font-semibold text-xs px-2 py-1 uppercase rounded transition-colors duration-200`}
//                           >
//                             {ticker}
//                           </span>
//                         ))}
//                       </div>
//                       <h2 className="text-lg md:text-[1.35rem] font-semibold text-black1/90 mt-2 tracking-[0.5px] group-hover:underline transition-all duration-200">
//                         {item.title || "Untitled"}
//                       </h2>
//                       <p className="text-sm text-lightgray mt-2">
//                         {item.inner_content_paragraphs[0].substring(0, 160)}
//                         ...
//                       </p>
//                     </div>
//                     <p className="text-xs mt-2 md:mb-[11px] md:text-[12px] font-medium text-date">
//                       <span>{formatDate(item.date) || "Unknown Date"}</span>
//                       &nbsp; | &nbsp;
//                       <span>{item.publisher || "Unknown"}</span>
//                     </p>
//                   </div>
//                 </Link>
//               ))
//             ) : (
//               <p className="text-center text-lightgray py-10">
//                 No matching news found.
//               </p>
//             )}
//           </div>
//         </div>
//       </div>
//       <Footer />
//     </div>
//   );
// };

// export default UraniumPressReleaseNewsPage;
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Footer from "../../components/Footer";
import noimg from "../../assets/no-image.png";
import Loader from "../../components/Loader";
import { PRESS_RELEASE } from "../../api/uraniumAPI";

const UraniumPressReleaseNewsPage = () => {
  const [newsData, setNewsData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [filteredNews, setFilteredNews] = useState([]);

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

  const getTickersFromItem = (item) => {
    const tickers =
      (item.tickers &&
        Array.isArray(item.tickers) &&
        item.tickers
          .map((t) => t.ticker)
          .filter((t) => t && t !== "GENERAL")) ||
      (item.ticker_symbol &&
        item.ticker_symbol
          .split(",")
          .map((t) => t.trim())
          .filter((t) => t && t !== "GENERAL")) ||
      [];
    return [...new Set(tickers)];
  };

  const formatDate = (dateString) => {
    if (!dateString) return "Unknown Date";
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
        const response = await fetch(PRESS_RELEASE);
        if (!response.ok) throw new Error("Failed to fetch news data");
        const data = await response.json();
        setNewsData(data || []);
        setFilteredNews(data || []);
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
      <div>
        <Loader />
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
      <div className="py-16 md:py-28 w-full h-full mb-10 featured-news overflow-x-hidden text-center text-black1">
        <h2 className="text-lg font-semibold">No Data Available</h2>
      </div>
    );
  }

  return (
    <div className="">
      <div className="bg-white shadow-md px-6 md:px-20 py-5 fixed top-0 left-0 w-full z-50">
        <ul className="flex gap-x-1 md:gap-x-2 text-[12px] md:text-sm text-lightgray lato tracking-[0.3px]">
          <Link
            className="hover:text-green font-medium transition-all duration-200"
            to="/news"
          >
            News
          </Link>
          <span> &gt; </span>
          <Link
            className="hover:text-green font-medium transition-all duration-200"
            to="/news/uranium-companies-press-release"
          >
            Uranium Companies Press Release
          </Link>
        </ul>
      </div>

      <div className="pt-20 px-6 md:px-20 w-full md:w-[76%] mx-auto">
        <input
          type="text"
          className="p-2 rounded-sm w-full max-w-lg bg-white border border-date/10 text-sm text-black1/90 placeholder:text-lightgray/30"
          placeholder="Search news by title, ticker, or publisher..."
          value={searchQuery}
          onChange={handleSearchChange}
        />
      </div>

      <div className="w-full md:w-[76%] mx-auto px-6 md:px-20 mt-5 py-10 md:py-10 h-full mb-10 featured-news overflow-x-hidden">
        <h2 className="flex frank items-center text-[1rem] md:text-[1.3rem] font-bold text-black1/80 capitalize border-b border-black1/20 pb-2 mb-6 lg:mb-4">
          Uranium Companies Press Release
        </h2>

        <div className="text-black1 w-full lg:w-[98%]">
          <div className="mx-auto">
            {filteredNews.length > 0 ? (
              filteredNews.map((item) => (
                <Link
                  to={`/news/press-release/${item.id}`}
                  key={item.id}
                  className="flex group flex-col sm:flex-row py-7 border-b border-date/10 news-card"
                >
                  <img
                    src={item.thumbnail || noimg}
                    alt={"News Image"}
                    className="border border-date/10 w-52 h-32 md:h-[180px] object-cover group-hover:opacity-80 transition-all duration-200 rounded-lg"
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
                      <h2 className="text-lg md:text-[1.35rem] font-semibold text-black1/90 mt-2 tracking-[0.5px] group-hover:underline transition-all duration-200">
                        {item.title || "Untitled"}
                      </h2>
                      <p className="text-sm text-lightgray mt-2">
                        {item.inner_content_paragraphs?.[0]?.substring(
                          0,
                          160
                        ) || "No content available"}
                        ...
                      </p>
                    </div>
                    <p className="text-xs mt-2 md:mb-[11px] md:text-[12px] font-medium text-date">
                      <span>{formatDate(item.date)}</span>
                      &nbsp; | &nbsp;
                      <span>{item.publisher || "Unknown"}</span>
                    </p>
                  </div>
                </Link>
              ))
            ) : (
              <p className="text-center text-lightgray py-10">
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
