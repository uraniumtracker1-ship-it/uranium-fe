// import { useState, useEffect, useCallback } from "react";
// import { Link } from "react-router-dom";
// import Footer from "../../components/Footer";
// import noimg from "../../assets/no-image.png";

// const UraniumCompanyNewsPage = () => {
//   const [newsData, setNewsData] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [searchQuery, setSearchQuery] = useState("");
//   const [filteredNews, setFilteredNews] = useState([]);

//   const formatDate = (dateString) => {
//     const date = new Date(dateString);
//     return date.toLocaleDateString("en-US", {
//       year: "numeric",
//       month: "short",
//       day: "numeric",
//     });
//   };

//   const fetchNewsData = useCallback(async () => {
//     try {
//       setLoading(true);
//       const response = await fetch(
//         "https://web-production-d96b.up.railway.app/api/news-articles/?limit=60"
//       );
//       if (!response.ok) {
//         throw new Error(`HTTP error! status: ${response.status}`);
//       }
//       const data = await response.json();
//       console.log("Fetched news data:", data);
//       setNewsData(data);
//       setFilteredNews(data);
//     } catch (err) {
//       console.error("Error fetching news data:", err);
//       setError(`Unable to load news data: ${err.message}`);
//     } finally {
//       setLoading(false);
//     }
//   }, []);

//   useEffect(() => {
//     fetchNewsData();
//   }, [fetchNewsData]);

//   const handleSearchChange = useCallback(
//     (e) => {
//       const query = e.target.value.toLowerCase();
//       setSearchQuery(query);

//       console.log("Search query:", query);

//       const filtered = newsData.filter(
//         (item) =>
//           (item.title && item.title.toLowerCase().includes(query)) ||
//           (item.ticker && item.ticker.toLowerCase().includes(query)) ||
//           (item.publisher && item.publisher.toLowerCase().includes(query))
//       );

//       console.log("Filtered news:", filtered);
//       setFilteredNews(filtered);
//     },
//     [newsData]
//   );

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

//   return (
//     <div className="">
//       {/* Breadcrumb */}
//       <div className="bg-white shadow-md px-6 md:px-20 py-5 fixed top-0 left-0 w-full z-50">
//         <ul className="flex gap-x-1 md:gap-x-2 text-[12px] md:text-sm text-lightgray lato tracking-[0.3px]">
//           <Link
//             to="/news"
//             className="hover:text-green font-medium transition-all duration-200"
//           >
//             News
//           </Link>
//           <span> &gt; </span>
//           <Link
//             to="/news/uranium-latest-news"
//             className="hover:text-green font-medium transition-all duration-200"
//           >
//             Uranium Latest News
//           </Link>
//         </ul>
//       </div>

//       {/* Main content wrapper */}
//       <div className="pt-20 px-6 md:px-20 w-full md:w-[76%] mx-auto">
//         {/* Search Bar */}
//         <div className="mb-8">
//           <input
//             type="text"
//             className="p-2 rounded-sm w-full max-w-lg bg-zinc-white border border-date/20 text-sm text-black1/90 placeholder:text-lightgray/40"
//             placeholder="Search news by title, ticker, or publisher..."
//             value={searchQuery}
//             onChange={handleSearchChange}
//           />
//         </div>

//         {/* News Content */}
//         <div className="py-6 h-full mb-10 featured-news overflow-x-hidden">
//           <h2 className="flex frank items-center text-[1rem] md:text-[1.3rem] font-bold text-black1/80 capitalize border-b border-black1/20 pb-2 mb-6 lg:mb-4">
//             Uranium Latest News
//           </h2>

//           <div className="text-black1/90 w-full">
//             <div className="mx-auto">
//               {filteredNews.length > 0 ? (
//                 filteredNews.map((item) => (
//                   <Link
//                     to={item.news_link}
//                     target="_blank"
//                     key={item.id}
//                     className="flex group flex-col sm:flex-row py-7 border-b border-date/10 news-card"
//                   >
//                     <img
//                       src={item.image_url || noimg}
//                       alt={item.title || "News Image"}
//                       className="w-52 h-32 md:h-[180px] object-cover group-hover:opacity-80 transition-all duration-200 border border-date/10 rounded-lg"
//                       style={{ minWidth: "20rem" }}
//                     />
//                     <div className="mt-4 sm:mt-0 sm:ml-8 flex flex-col justify-between">
//                       <div>
//                         <span className="bg-green text-white font-semibold text-xs px-2 py-1 uppercase">
//                           {item.ticker || "General"}
//                         </span>
//                         <h2 className="text-lg md:text-[1.35rem] font-semibold text-black1/90 mt-2 tracking-[0.5px] group-hover:underline transition-all duration-200">
//                           {item.title || "Untitled"}
//                         </h2>
//                         <p className="text-sm text-lightgray mt-2">
//                           {item.inner_content_paragraphs[0].substring(0, 200)}
//                           ...
//                         </p>
//                       </div>
//                       <p className="text-xs mt-2 md:mb-[11px] md:text-[12px] font-medium text-date">
//                         <span>
//                           {formatDate(item.publish_date) || "Unknown Date"}
//                         </span>
//                         &nbsp; | &nbsp;
//                         <span>{item.publisher || "Unknown"}</span>
//                       </p>
//                     </div>
//                   </Link>
//                 ))
//               ) : (
//                 <p className="text-center text-lightgray py-10">
//                   No matching news found.
//                 </p>
//               )}
//             </div>
//           </div>
//         </div>
//       </div>

//       <Footer />
//     </div>
//   );
// };

// export default UraniumCompanyNewsPage;

import { useState, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";
import Footer from "../../components/Footer";
import noimg from "../../assets/no-image.png";
import Loader from "../../components/Loader";
import { NEW_ARTICLES } from "../../api/uraniumAPI";

const UraniumCompanyNewsPage = () => {
  const [newsData, setNewsData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [filteredNews, setFilteredNews] = useState([]);

  const formatDate = (dateString) => {
    if (!dateString) return "Unknown Date";
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const fetchNewsData = useCallback(async () => {
    try {
      setLoading(true);
      const response = await fetch(NEW_ARTICLES);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data = await response.json();
      console.log("Fetched news data:", data);
      setNewsData(data || []);
      setFilteredNews(data || []);
    } catch (err) {
      console.error("Error fetching news data:", err);
      setError(`Unable to load news data: ${err.message}`);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchNewsData();
  }, [fetchNewsData]);

  const handleSearchChange = useCallback(
    (e) => {
      const query = e.target.value.toLowerCase();
      setSearchQuery(query);

      const filtered = newsData.filter(
        (item) =>
          (item.title && item.title.toLowerCase().includes(query)) ||
          (item.ticker && item.ticker.toLowerCase().includes(query)) ||
          (item.publisher && item.publisher.toLowerCase().includes(query))
      );
      setFilteredNews(filtered);
    },
    [newsData]
  );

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

  return (
    <div>
      {/* Breadcrumb */}
      <div className="bg-white shadow-md px-6 md:px-20 py-5 fixed top-0 left-0 w-full z-50">
        <ul className="flex gap-x-1 md:gap-x-2 text-[12px] md:text-sm text-lightgray lato tracking-[0.3px]">
          <Link
            to="/news"
            className="hover:text-green font-medium transition-all duration-200"
          >
            News
          </Link>
          <span> &gt; </span>
          <Link
            to="/news/uranium-latest-news"
            className="hover:text-green font-medium transition-all duration-200"
          >
            Uranium Latest News
          </Link>
        </ul>
      </div>

      {/* Main content wrapper */}
      <div className="pt-20 px-6 md:px-20 w-full md:w-[76%] mx-auto">
        {/* Search Bar */}
        <div className="mb-8">
          <input
            type="text"
            className="p-2 rounded-sm w-full max-w-lg bg-zinc-white border border-date/20 text-sm text-black1/90 placeholder:text-lightgray/40"
            placeholder="Search news by title, ticker, or publisher..."
            value={searchQuery}
            onChange={handleSearchChange}
          />
        </div>

        {/* News Content */}
        <div className="py-6 h-full mb-10 featured-news overflow-x-hidden">
          <h2 className="flex frank items-center text-[1rem] md:text-[1.3rem] font-bold text-black1/80 capitalize border-b border-black1/20 pb-2 mb-6 lg:mb-4">
            Uranium Latest News
          </h2>

          <div className="text-black1/90 w-full">
            <div className="mx-auto">
              {filteredNews.length > 0 ? (
                filteredNews.map((item) => (
                  <Link
                    to={item.news_link || "#"}
                    target="_blank"
                    key={item.id}
                    className="flex group flex-col sm:flex-row py-7 border-b border-date/10 news-card"
                  >
                    <img
                      src={item.image_url || noimg}
                      alt={item.title || "News Image"}
                      className="w-52 h-32 md:h-[180px] object-cover group-hover:opacity-80 transition-all duration-200 border border-date/10 rounded-lg"
                      style={{ minWidth: "20rem" }}
                    />
                    <div className="mt-4 sm:mt-0 sm:ml-8 flex flex-col justify-between">
                      <div>
                        <span className="bg-green text-white font-semibold text-xs px-2 py-1 uppercase">
                          {item.ticker || "General"}
                        </span>
                        <h2 className="text-lg md:text-[1.35rem] font-semibold text-black1/90 mt-2 tracking-[0.5px] group-hover:underline transition-all duration-200">
                          {item.title || "Untitled"}
                        </h2>
                        <p className="text-sm text-lightgray mt-2">
                          {Array.isArray(item.inner_content_paragraphs) &&
                          item.inner_content_paragraphs[0]
                            ? item.inner_content_paragraphs[0].substring(0, 200)
                            : "Content not available"}
                          ...
                        </p>
                      </div>
                      <p className="text-xs mt-2 md:mb-[11px] md:text-[12px] font-medium text-date">
                        <span>{formatDate(item.publish_date)}</span>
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
      </div>

      <Footer />
    </div>
  );
};

export default UraniumCompanyNewsPage;
