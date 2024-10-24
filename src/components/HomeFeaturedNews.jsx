// import { useState, useEffect } from "react";
// import { Link } from "react-router-dom";

// const HomeFeaturedNews = () => {
//   const [homeData, setHomeData] = useState([]);
//   const [isLoading, setIsLoading] = useState(true);
//   const [error, setError] = useState(null);

//   const fetchFeaturedNews = async () => {
//     try {
//       const response = await fetch(
//         "https://web-production-d96b.up.railway.app/api/news-articles/?limit=20"
//       );
//       if (!response.ok) {
//         throw new Error("Failed to fetch featured news data");
//       }
//       const data = await response.json();
//       setHomeData(data);
//     } catch (err) {
//       setError(err.message);
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchFeaturedNews();
//   }, []);

//   const formatDate = (dateString) => {
//     const date = new Date(dateString);
//     return date.toLocaleDateString("en-US", {
//       year: "numeric",
//       month: "short",
//       day: "numeric",
//     });
//   };

//   return (
//     <div className="w-full lg:w-[53%] h-full mb-10 featured-news overflow-x-hidden">
//       <h2 className="flex items-center text-[1rem] md:text-[1.4rem] font-medium text-white capitalize mb-6 lg:mb-12">
//         <i className="ri-menu-4-fill text-lime1 text-xl mr-2"></i>
//         Featured News
//       </h2>

//       {isLoading ? (
//         <p className="text-white">Loading...</p>
//       ) : error ? (
//         <p className="text-red-500">{error}</p>
//       ) : homeData.length > 0 ? (
//         <div className="text-white">
//           <div className="max-w-4xl mx-auto">
//             {homeData.slice(0, 5).map((newsItem) => (
//               <Link
//                 to={`/news/${newsItem.site_name}/${newsItem.id}`}
//                 key={newsItem.id}
//                 className="flex flex-col sm:flex-row py-7 border-b border-white/10 news-card"
//               >
//                 <img
//                   src={newsItem.image_url || "default-image-url.jpg"}
//                   alt={newsItem.title || "News Image"}
//                   className="w-52 h-32 md:h-[140px] rounded-lg object-cover hover:opacity-80 transition-all duration-200"
//                   style={{ minWidth: "13rem" }}
//                 />
//                 <div className="mt-4 sm:mt-0 sm:ml-6 flex flex-col justify-between">
//                   <div>
//                     <span className="text-lime1 uppercase text-xs font-bold mt-[-12px]">
//                       {newsItem.category || "General"}
//                     </span>
//                     <a
//                       href={newsItem.news_link}
//                       target="_blank"
//                       rel="noopener noreferrer"
//                     >
//                       <h2 className="text-lg md:text-xl font-semibold text-white/90 mt-2 tracking-[0.5px] hover:text-lime1 transition-all duration-200">
//                         {newsItem.title || "Untitled"}
//                       </h2>
//                     </a>
//                   </div>
//                   <p className="text-xs mt-4 md:mb-[7px] md:text-[12px] font-medium text-white/25">
//                     <span>
//                       {formatDate(newsItem.publish_date) || "Unknown Date"}
//                     </span>
//                     &nbsp; | &nbsp;{" "}
//                     <span>{newsItem.publisher || "Unknown"}</span>
//                   </p>
//                 </div>
//               </Link>
//             ))}
//           </div>
//         </div>
//       ) : (
//         <p className="text-white">No featured news available.</p>
//       )}

//       <a
//         href="/news"
//         className="text-white/40 mt-5 lato hover:text-lime1 text-[11px] md:text-[13.4px] flex items-center"
//       >
//         View More<i className="ri-arrow-right-s-line ml-1 text-lg"></i>
//       </a>
//     </div>
//   );
// };

// export default HomeFeaturedNews;

import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const HomeFeaturedNews = () => {
  const [homeData, setHomeData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchFeaturedNews = async () => {
    try {
      const response = await fetch(
        "https://web-production-d96b.up.railway.app/api/news-articles/?limit=20"
      );
      if (!response.ok) {
        throw new Error("Failed to fetch featured news data");
      }
      const data = await response.json();
      setHomeData(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchFeaturedNews();
  }, []);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  return (
    <div className="w-full h-full mb-10 featured-news overflow-x-hidden">
      <h2 className="flex items-center text-[1rem] md:text-[1.4rem] font-medium text-white capitalize mb-6 lg:mb-12">
        <i className="ri-menu-4-fill text-lime1 text-xl mr-2"></i>
        Featured News
      </h2>

      {isLoading ? (
        <p className="text-white">Loading...</p>
      ) : error ? (
        <p className="text-red-500">{error}</p>
      ) : homeData.length > 0 ? (
        <div className="text-white">
          <div className="w-full flex justify-between flex-wrap">
            {homeData
              .filter((newsItem) => newsItem.site_name !== "IAEA") // Filter out news from IAEA
              .slice(0, 6)
              .map((newsItem) => (
                <Link
                  to={`/news/${newsItem.site_name}/${newsItem.id}`}
                  key={newsItem.id}
                  className="w-full md:w-[47%] flex flex-col sm:flex-row pt-7 pb-4 border-b border-white/10 news-card"
                >
                  <img
                    src={newsItem.image_url || "default-image-url.jpg"}
                    alt={newsItem.title || "News Image"}
                    className="w-52 h-32 md:h-[140px] rounded-lg object-cover hover:opacity-80 transition-all duration-200"
                    style={{ minWidth: "13rem" }}
                  />
                  <div className="mt-4 sm:mt-0 sm:ml-6 flex flex-col justify-between">
                    <div>
                      <span className="text-lime1 uppercase text-xs font-bold mt-[-12px]">
                        {newsItem.category || "General"}
                      </span>
                      <a
                        href={newsItem.news_link}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <h2 className="text-lg md:text-xl font-semibold text-white/90 mt-2 tracking-[0.5px] hover:text-lime1 transition-all duration-200">
                          {newsItem.title || "Untitled"}
                        </h2>
                      </a>
                    </div>
                    <p className="text-xs mt-4 md:mb-[7px] md:text-[12px] font-medium text-white/25">
                      <span>
                        {formatDate(newsItem.publish_date) || "Unknown Date"}
                      </span>
                      &nbsp; | &nbsp;{" "}
                      <span>{newsItem.publisher || "Unknown"}</span>
                    </p>
                  </div>
                </Link>
              ))}
          </div>
        </div>
      ) : (
        <p className="text-white">No featured news available.</p>
      )}

      <a
        href="/news"
        className="text-white/40 mt-5 lato hover:text-lime1 text-[11px] md:text-[13.4px] flex items-center"
      >
        View More<i className="ri-arrow-right-s-line ml-1 text-lg"></i>
      </a>
    </div>
  );
};

export default HomeFeaturedNews;
