// import { useState, useEffect } from "react";
// import { Link } from "react-router-dom";
// import Footer from "../../components/Footer";
// import NewsChainReaction from "../../components/NewsChainReaction";

// const UraniumStockNewsPage = () => {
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
//           "https://web-production-d96b.up.railway.app/api/stocknews/"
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
//               href="/news/uranium-stock-news"
//             >
//               Uranium Stock News
//             </a>
//           </ul>
//         </div>
//       </div>

//       {/* news  */}
//       <div className="w-full md:w-[76%] mx-auto px-6 md:px-20 mt-10 py-10 md:py-20 w-full h-full mb-10 featured-news overflow-x-hidden">
//         <h2 className="flex items-center text-[1rem] md:text-[1.6rem] font-medium text-white capitalize mb-1">
//           <i className="ri-menu-4-fill text-lime1 mr-2 -ml-1"></i>
//           Uranium Company News
//         </h2>

//         <div className="text-white w-full lg:w-[98%]">
//           <div className="mx-auto">
//             {newsData.map((item) => (
//               <Link
//                 to={`/news/stocknews/${item.id}`}
//                 key={item.id}
//                 className="flex group flex-col sm:flex-row py-7 border-b border-white/10 news-card"
//               >
//                 <img
//                   src={
//                     item.image_url ||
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
//       <NewsChainReaction  />

//       {/* footer  */}
//       <Footer/>
//     </div>
//   );
// };

// export default UraniumStockNewsPage;

import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Footer from "../../components/Footer";
import NewsChainReaction from "../../components/NewsChainReaction";

const UraniumStockNewsPage = () => {
  const [newsData, setNewsData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [filteredNews, setFilteredNews] = useState([]);

  // Function to format the date from API
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  // Fetch data from API
  useEffect(() => {
    const fetchNewsData = async () => {
      try {
        const response = await fetch(
          "https://web-production-d96b.up.railway.app/api/stocknews/"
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

  // Handle search
  const handleSearchChange = (e) => {
    const query = e.target.value.toLowerCase();
    setSearchQuery(query);

    const filtered = newsData.filter(
      (item) =>
        (item.title && item.title.toLowerCase().includes(query)) ||
        (item.ticker && item.ticker.toLowerCase().includes(query)) ||
        (item.publisher && item.publisher.toLowerCase().includes(query))
    );

    setFilteredNews(filtered);
  };

  // Conditional rendering based on loading, error, and data availability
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
    <div>
      {/* breadcrumb */}
      <div>
        <div className="bg-black1 shadow-lg px-6 md:px-20 py-5 fixed top-0 left-0 w-full z-50">
          <ul className="flex gap-x-1 md:gap-x-2 text-[12px] md:text-sm text-white/40 lato tracking-[0.3px]">
            <a
              className="hover:text-lime2 font-medium transition-all duration-200"
              href="/news"
            >
              News
            </a>
            <span> &gt; </span>
            <a
              className="hover:text-lime2 font-medium transition-all duration-200"
              href="/news/uranium-stock-news"
            >
              Uranium Stock News
            </a>
          </ul>
        </div>
      </div>

      {/* Search Bar */}
      {/* Search Bar */}
      <div className="pt-20 px-6 md:px-20 w-full md:w-[76%] mx-auto">
        <input
          type="text"
          className="p-2 rounded-sm w-full max-w-lg bg-zinc-800/20 text-sm text-white/90 placeholder:text-white/30"
          placeholder="Search posts by title, ticker, or publisher..."
          value={searchQuery}
          onChange={handleSearchChange}
        />
      </div>

      {/* news */}
      <div className="md:w-[76%] mx-auto px-6 md:px-20 mt-5 py-10 md:py-10 w-full h-full mb-10 featured-news overflow-x-hidden">
        <h2 className="flex items-center text-[1rem] md:text-[1.6rem] font-medium text-white capitalize mb-1">
          <i className="ri-menu-4-fill text-lime1 mr-2 -ml-1"></i>
          Uranium Stock News
        </h2>

        <div className="text-white w-full lg:w-[98%]">
          <div className="mx-auto">
            {filteredNews.length > 0 ? (
              filteredNews.map((item) => (
                <Link
                  to={`/news/stocknews/${item.id}`}
                  key={item.id}
                  className="flex group flex-col sm:flex-row py-7 border-b border-white/10 news-card"
                >
                  <img
                    src={
                      item.image_url ||
                      "https://artsmidnorthcoast.com/wp-content/uploads/2014/05/no-image-available-icon-6-300x188.png"
                    }
                    alt={"News Image"}
                    className="w-52 h-32 md:h-[180px] object-cover group-hover:opacity-80 transition-all duration-200 rounded-lg"
                    style={{ minWidth: "20rem" }}
                  />
                  <div className="mt-4 sm:mt-0 sm:ml-8 flex flex-col justify-between">
                    <div>
                      <span className="bg-lime1 text-black font-semibold text-xs px-2 py-1 uppercase">
                        {item.ticker || "General"}
                      </span>
                      <a
                        href={item.news_link}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <h2 className="text-lg md:text-[1.35rem] font-semibold text-white/90 mt-2 tracking-[0.5px] group-hover:text-lime1 transition-all duration-200">
                          {item.title || "Untitled"}
                        </h2>
                      </a>
                    </div>
                    <p className="text-xs mt-2 md:mb-[11px] md:text-[12px] font-medium text-white/25">
                      <span>
                        {formatDate(item.publish_date) || "Unknown Date"}
                      </span>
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

      {/* news cards */}
      <NewsChainReaction />

      {/* footer */}
      <Footer />
    </div>
  );
};

export default UraniumStockNewsPage;
