// import { useState, useEffect } from "react";
// import Loader from "./Loader";
// import alternatearticleimg from "../assets/alternatearticleimg.jpg";
// import { STOCK_NEWS } from "../api/uraniumAPI";

// const NewsStockNews = () => {
//   const [newsData, setNewsData] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   // Function to format date
//   const formatDate = (dateString) => {
//     const options = { year: "numeric", month: "short", day: "numeric" };
//     return new Date(dateString).toLocaleDateString("en-US", options);
//   };

//   // Fetch data from API
//   useEffect(() => {
//     const fetchNewsData = async () => {
//       try {
//         const response = await fetch(STOCK_NEWS);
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

//   if (error) {
//     return (
//       <div className="pb-28 md:mt-5 w-full text-center text-red-500">
//         <h2 className="text-lg font-semibold">{error}</h2>
//       </div>
//     );
//   }

//   if (loading) {
//     return <Loader />;
//   }

//   if (!newsData || newsData.length === 0) {
//     return (
//       <div className="pb-28 md:mt-5 w-full text-center text-white">
//         <h2 className="text-lg font-semibold">No Stock News Available</h2>
//       </div>
//     );
//   }

//   return (
//     <div>
//       {/* Heading */}
//       <div className="flex justify-between border-b border-black/20 pb-2 mb-6 lg:mb-6">
//         <h2 className="flex frank items-center text-[1rem] md:text-[1.1rem] font-bold text-black1/80 capitalize">
//           Uranium Stock News
//         </h2>
//         <a
//           href="/news/uranium-stock-news"
//           className="text-green hover:text-green2 text-sm font-bold"
//         >
//           view all &nbsp; &gt;
//         </a>
//       </div>

//       {/* News Layout */}
//       <div className="grid grid-cols-1 md:grid-cols-8 gap-6">
//         {/* Featured News on the left, spanning 4 columns */}
//         <div className="col-span-4">
//           {newsData[0] && (
//             <div className="overflow-hidden group">
//               <a
//                 href={newsData[0]?.news_link}
//                 target="_blank"
//                 rel="noopener noreferrer"
//               >
//                 <img
//                   src={newsData[0]?.image_url || alternatearticleimg}
//                   alt={newsData[0]?.title || "Uranium Stock News Image"}
//                   className="w-full h-[300px] object-cover rounded-md"
//                 />
//                 <div className="pt-4">
//                   <p className="w-fit bg-green text-[11px] rounded-sm text-white px-2 py-1 mb-2">
//                     {newsData[0]?.ticker || ""}
//                   </p>

//                   <h3 className="text-[18px] font-medium leading-tight mb-2  group-hover:underline">
//                     {newsData[0]?.title || "No Title"}
//                   </h3>
//                   <div className="text-[14px] text-black1/60 space-x-2">
//                     <span>{formatDate(newsData[0]?.publish_date) || ""}</span>
//                     <span>|</span>
//                     <span>{newsData[0]?.publisher || ""}</span>
//                   </div>
//                 </div>
//               </a>
//             </div>
//           )}
//         </div>

//         {/* Vertical List of Smaller News on the right, spanning 4 columns */}
//         <div className="col-span-4 space-y-3">
//           {newsData.slice(1, 5).map((newsItem) => (
//             <div
//               key={newsItem?.id}
//               className="flex items-center overflow-hidden group "
//             >
//               <a
//                 href={newsItem?.news_link}
//                 target="_blank"
//                 rel="noopener noreferrer"
//               >
//                 <div>
//                   <p className="w-fit bg-green text-[11px] rounded-sm text-white px-2 py-1 mb-2">
//                     {newsItem?.ticker || ""}
//                   </p>
//                   <h3 className="text-[15px] leading-tight mb-1 font-medium group-hover:underline">
//                     {newsItem?.title.length > 90
//                       ? `${newsItem.title.slice(0, 90)}...`
//                       : newsItem?.title || "No Title"}
//                   </h3>
//                   <div className="text-[12px] text-black1/60 frank">
//                     {formatDate(newsItem?.publish_date) || ""}
//                     <div className="border-b border-gray-300 pt-4"></div>
//                   </div>
//                 </div>
//               </a>
//             </div>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default NewsStockNews;

import { useState, useEffect } from "react";
// import Loader from "./Loader";
import { STOCK_NEWS } from "../api/uraniumAPI";
import alternatearticleimg from "../assets/alternatearticleimg.jpg";

const NewsStockNews = ({ slice }) => {
  const [newsData, setNewsData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Function to format date
  const formatDate = (dateString) => {
    const options = { year: "numeric", month: "short", day: "numeric" };
    return new Date(dateString).toLocaleDateString("en-US", options);
  };

  // Function to format date to ISO string
  const formatDateISO = (dateString) => {
    if (!dateString) return null;
    const date = new Date(dateString);
    return date.toISOString();
  };

  // Function to get the appropriate image URL based on publisher
  const getImageUrl = (newsItem) => {
    if (newsItem?.publisher === "CNW Group") {
      return alternatearticleimg; // Using image from public folder
    }
    return newsItem?.image_url || alternatearticleimg;
  };

  // Fetch data from API
  useEffect(() => {
    const fetchNewsData = async () => {
      try {
        const response = await fetch(STOCK_NEWS);
        if (!response.ok) {
          throw new Error("Failed to fetch news data");
        }
        const data = await response.json();
        setNewsData(data);
      } catch (err) {
        console.error("Error fetching news data:", err);
        setError("Unable to load news data. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchNewsData();
  }, []);

  if (error) {
    return (
      <div className="pb-28 md:mt-5 w-full text-center text-red-500">
        <h2 className="text-lg font-semibold">{error}</h2>
      </div>
    );
  }

  if (loading) {
    return (
      <section>
        <header className="flex justify-between border-b border-black/20 pb-3 mb-6 lg:mb-6">
          <div className="h-[20px] bg-gray-200 animate-pulse rounded w-64" />
          <div className="h-[18px] bg-gray-200 animate-pulse rounded w-16" />
        </header>

        <div className="grid grid-cols-1 md:grid-cols-8 gap-6">
          <div className="col-span-4">
            <div className="w-full h-[300px] bg-gray-200 animate-pulse rounded-md" />
            <div className="pt-4">
              <div className="h-[25px] bg-gray-200 animate-pulse rounded w-12 mb-2" />
              <div className="h-[18px] bg-gray-200 animate-pulse rounded w-full mb-2" />
              <div className="h-[18px] bg-gray-200 animate-pulse rounded w-3/4 mb-2" />
              <div className="flex gap-2">
                <div className="h-[14px] bg-gray-200 animate-pulse rounded w-24" />
                <div className="h-[14px] bg-gray-200 animate-pulse rounded w-20" />
              </div>
            </div>
          </div>

          <div className="col-span-4 space-y-9">
            {[...Array(5)].map((_, i) => (
              <div key={i}>
                <div className="h-[25px] bg-gray-200 animate-pulse rounded w-12 mb-2" />
                <div className="h-[15px] bg-gray-200 animate-pulse rounded w-4/5 mb-1" />
                <div className="h-[12px] bg-gray-200 animate-pulse rounded w-24" />
                <div className="border-b border-gray-300 pt-4" />
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (!newsData || newsData.length === 0) {
    return (
      <div className="pb-28 md:mt-5 w-full text-center text-white">
        <h2 className="text-lg font-semibold">No Stock News Available</h2>
      </div>
    );
  }

  return (
    <section
      aria-labelledby="stock-news-heading"
      role="region"
      className="border border-black/10 p-3 rounded-lg"
    >
      {/* Heading */}
      <header className="flex justify-between border-b border-black/20 pb-2 mb-6 lg:mb-6">
        <h2
          id="stock-news-heading"
          className="flex frank items-center text-[1rem] md:text-[1.1rem] font-bold text-black1/80 capitalize"
        >
          Exclusive Uranium Stock Intelligence
        </h2>
        <a
          href="/news/uranium-stock-news"
          className="text-green hover:text-green2 text-sm font-bold"
          aria-label="View all uranium stock news articles"
        >
          view all &nbsp; &gt;
        </a>
      </header>

      {/* News Layout */}
      <div className="grid grid-cols-1 md:grid-cols-8 gap-6">
        {/* Featured News on the left, spanning 4 columns */}
        <div className="col-span-4">
          {newsData[0] && (
            <article
              className="overflow-hidden group"
              itemScope
              itemType="https://schema.org/NewsArticle"
              data-content-type="stock-news"
              data-category="featured"
              data-publish-date={newsData[0]?.publish_date}
              data-source={newsData[0]?.publisher}
              data-ticker={newsData[0]?.ticker}
            >
              <a
                href={newsData[0]?.news_link}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Read featured stock news: ${newsData[0]?.title || "Featured uranium stock news"}`}
              >
                <img
                  src={getImageUrl(newsData[0])}
                  alt={
                    newsData[0]?.title || "Featured uranium stock news image"
                  }
                  className="w-full h-[300px] object-cover rounded-md"
                  itemProp="image"
                />
                <div className="pt-4">
                  {newsData[0]?.ticker && (
                    <span
                      className="w-fit bg-green text-[11px] rounded-sm text-white px-2 py-1 mb-2 inline-block"
                      aria-label={`Stock ticker: ${newsData[0].ticker}`}
                    >
                      {newsData[0].ticker}
                    </span>
                  )}

                  <h3
                    className="text-[18px] font-medium leading-tight mb-2 group-hover:underline"
                    itemProp="headline"
                  >
                    {newsData[0]?.title || "No Title"}
                  </h3>
                  <div className="text-[14px] text-black1/60 space-x-2">
                    <time
                      dateTime={formatDateISO(newsData[0]?.publish_date)}
                      itemProp="datePublished"
                      aria-label={`Published on ${formatDate(newsData[0]?.publish_date)}`}
                    >
                      {formatDate(newsData[0]?.publish_date) || ""}
                    </time>
                    <span aria-hidden="true">|</span>
                    <span
                      itemProp="publisher"
                      itemScope
                      itemType="https://schema.org/Organization"
                    >
                      <span itemProp="name">
                        {newsData[0]?.publisher || ""}
                      </span>
                    </span>
                  </div>
                </div>
              </a>
            </article>
          )}
        </div>

        {/* Vertical List of Smaller News on the right, spanning 4 columns */}
        <div
          className="col-span-4 space-y-3"
          role="list"
          aria-label="Related uranium stock news"
        >
          {newsData.slice(1, slice + 1).map((newsItem, index) => (
            <article
              key={newsItem?.id}
              className="flex items-center overflow-hidden group"
              itemScope
              itemType="https://schema.org/NewsArticle"
              data-content-type="stock-news"
              data-category="related"
              data-publish-date={newsItem?.publish_date}
              data-source={newsItem?.publisher}
              data-ticker={newsItem?.ticker}
              role="listitem"
            >
              <a
                href={newsItem?.news_link}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Read stock news: ${newsItem?.title || `Stock news article ${index + 2}`}`}
              >
                <div>
                  {newsItem?.ticker && (
                    <span
                      className="w-fit bg-green text-[11px] rounded-sm text-white px-2 py-1.5 mb-2.5 inline-block"
                      aria-label={`Stock ticker: ${newsItem.ticker}`}
                    >
                      {newsItem.ticker}
                    </span>
                  )}
                  <h4
                    className="text-[15px] leading-tight mb-1 font-medium group-hover:underline"
                    itemProp="headline"
                  >
                    {newsItem?.title && newsItem.title.length > 90
                      ? `${newsItem.title.slice(0, 90)}...`
                      : newsItem?.title || ""}
                  </h4>
                  <div className="text-[12px] text-black1/60">
                    <time
                      dateTime={formatDateISO(newsItem?.publish_date)}
                      itemProp="datePublished"
                      aria-label={`Published on ${formatDate(newsItem?.publish_date)}`}
                    >
                      {formatDate(newsItem?.publish_date) || ""}
                    </time>
                    <span className="sr-only">
                      Published by{" "}
                      <span
                        itemProp="publisher"
                        itemScope
                        itemType="https://schema.org/Organization"
                      >
                        <span itemProp="name">
                          {newsItem?.publisher || "Unknown Publisher"}
                        </span>
                      </span>
                    </span>
                    <div
                      className="border-b border-gray-300 pt-4"
                      aria-hidden="true"
                    ></div>
                  </div>
                </div>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default NewsStockNews;
