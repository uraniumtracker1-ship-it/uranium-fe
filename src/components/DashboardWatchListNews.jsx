// import React, { useState, useEffect } from "react";
// import useAxiosPrivate from "../hooks/useAxiosPrivate";
// import { URANIUM_STOCKS_NEWS } from "../api/uraniumAPI";

// const DashboardWatchListNews = ({ followedStocks }) => {
//   console.log(followedStocks);
//   const axiosPrivate = useAxiosPrivate();
//   const [newsData, setNewsData] = useState([]);
//   const [newsLoading, setNewsLoading] = useState(true);
//   const [error, setError] = useState(null);

//   useEffect(() => {
//     const fetchFollowedStocksNews = async () => {
//       if (followedStocks.length === 0) {
//         setNewsData([]);
//         setNewsLoading(false);
//         return;
//       }

//       try {
//         setNewsLoading(true);
//         const stockTickers = followedStocks.map((stock) => stock.stock_ticker);
//         const response = await axiosPrivate.post(URANIUM_STOCKS_NEWS, {
//           stocks: stockTickers,
//         });

//         const aggregatedNews = response.data.flatMap((stock) =>
//           stock.news.map((newsItem) => ({
//             stock_ticker: stock.stock_ticker,
//             ...newsItem,
//           }))
//         );

//         setNewsData(aggregatedNews);
//         setNewsLoading(false);
//       } catch (err) {
//         console.error("Error fetching followed stocks news:", err);
//         setError(err);
//         setNewsLoading(false);
//       }
//     };

//     fetchFollowedStocksNews();
//   }, [followedStocks, axiosPrivate]);

//   console.log(newsData);

//   if (newsLoading) {
//     return (
//       <div className="text-center py-4">
//         <p>Loading news for followed stocks...</p>
//       </div>
//     );
//   }

//   if (error) {
//     return (
//       <div className="text-center text-red-500 py-4">
//         <p>Error loading news. Please try again later.</p>
//       </div>
//     );
//   }

//   if (newsData.length === 0) {
//     return (
//       <div className="text-center py-4">
//         <p>No news available for your followed stocks.</p>
//       </div>
//     );
//   }

//   return (
//     <div className="grid grid-cols-1 md:grid-cols-2 gap-6 px-4 py-6">
//       {newsData.map((newsItem, index) => {
//         // Use the first image from `article_images` if available
//         const imageUrl = newsItem.article_images?.[0]?.url;

//         return (
//           <div key={index} className="flex items-center gap-4 border-b pb-4">
//             {/* News Content */}
//             <div className="flex-1">
//               {/* <div>Ticker :{newsItem.stock_ticker}</div> */}
//               <h3 className="text-[14px] md:text-[16.5px] font-semibold text-black1/90 ">
//                 <a
//                   href={newsItem.link}
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   className="hover:underline"
//                 >
//                   {newsItem.title}
//                 </a>
//               </h3>
//               <p className="text-sm text-date mt-1">
//                 {new Date(newsItem.publish_time).toLocaleDateString("en-US", {
//                   month: "long",
//                   day: "numeric",
//                   year: "numeric",
//                 })}{" "}
//                 · {newsItem.publisher}
//               </p>
//             </div>
//           </div>
//         );
//       })}
//     </div>
//   );
// };

// export default DashboardWatchListNews;

// import React, { useState, useEffect, useMemo } from "react";
// import useAxiosPrivate from "../hooks/useAxiosPrivate";
// import { URANIUM_STOCKS_NEWS } from "../api/uraniumAPI";

// const DashboardWatchListNews = ({ followedStocks }) => {
//   const axiosPrivate = useAxiosPrivate();
//   const [newsData, setNewsData] = useState([]);
//   const [newsLoading, setNewsLoading] = useState(true);
//   const [error, setError] = useState(null);

//   // Memoize stock tickers for performance
//   const stockTickers = useMemo(
//     () => followedStocks.map((stock) => stock.stock_ticker),
//     [followedStocks]
//   );

//   useEffect(() => {
//     const fetchFollowedStocksNews = async () => {
//       if (stockTickers.length === 0) {
//         setNewsData([]);
//         setNewsLoading(false);
//         return;
//       }

//       try {
//         setNewsLoading(true);
//         const response = await axiosPrivate.post(URANIUM_STOCKS_NEWS, {
//           stocks: stockTickers,
//         });

//         const aggregatedNews = response.data.flatMap((stock) =>
//           stock.news.map((newsItem) => ({
//             stock_ticker: stock.stock_ticker,
//             ...newsItem,
//           }))
//         );

//         setNewsData(aggregatedNews);
//         setNewsLoading(false);
//       } catch (err) {
//         console.error("Error fetching followed stocks news:", err);
//         setError(err);
//         setNewsLoading(false);
//       }
//     };

//     fetchFollowedStocksNews();
//   }, [stockTickers, axiosPrivate]);

//   if (newsLoading) {
//     return (
//       <div className="text-center py-4">
//         <p>Loading news for followed stocks...</p>
//       </div>
//     );
//   }

//   if (error) {
//     return (
//       <div className="text-center text-red-500 py-4">
//         <p>Error loading news. Please try again later.</p>
//       </div>
//     );
//   }

//   if (newsData.length === 0) {
//     return (
//       <div className="text-center py-4">
//         <p>No news available for your followed stocks.</p>
//       </div>
//     );
//   }

//   return (
//     <div className="grid grid-cols-1 md:grid-cols-2 gap-6 px-4 py-6">
//       {newsData.map((newsItem, index) => (
//         <div key={index} className="flex flex-col gap-2 border-b pb-4">
//           {/* Stock Ticker */}
//           <div className="flex gap-2">
//             {Array.isArray(newsItem.related_tickers) &&
//               newsItem.related_tickers.map((ticker, i) => (
//                 <span
//                   key={i}
//                   className={`px-2 text-sm text-white rounded-sm ${
//                     i % 2 === 0 ? "bg-green2" : "bg-green2"
//                   }`}
//                 >
//                   {ticker.replace("^", "")}
//                 </span>
//               ))}
//           </div>

//           {/* News Content */}
//           <div>
//             <h3 className="text-[14px] md:text-[16.5px] font-semibold text-black1/90">
//               <a
//                 href={newsItem.link}
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="hover:underline"
//                 aria-label={`Read more about ${newsItem.title}`}
//               >
//                 {newsItem.title}
//               </a>
//             </h3>
//             <p className="text-sm text-date mt-1">
//               {new Date(newsItem.publish_time).toLocaleDateString("en-US", {
//                 month: "long",
//                 day: "numeric",
//                 year: "numeric",
//               })}{" "}
//               · {newsItem.publisher}
//             </p>
//           </div>
//         </div>
//       ))}
//     </div>
//   );
// };

// export default DashboardWatchListNews;

import React, { useState, useEffect, useMemo } from "react";
import useAxiosPrivate from "../hooks/useAxiosPrivate";
import { URANIUM_STOCKS_NEWS } from "../api/uraniumAPI";

import { URANIUM_PRESS_RELEASE_NEWS } from "../api/uraniumAPI";

const DashboardWatchListNews = ({ followedStocks }) => {
  const axiosPrivate = useAxiosPrivate();
  const [newsData, setNewsData] = useState([]);
  const [newsLoading, setNewsLoading] = useState(true);
  const [error, setError] = useState(null);

  // Memoize stock tickers for performance
  const stockTickers = useMemo(
    () => followedStocks.map((stock) => stock.stock_ticker),
    [followedStocks]
  );

  useEffect(() => {
    const fetchFollowedStocksNews = async () => {
      if (stockTickers.length === 0) {
        setNewsData([]);
        setNewsLoading(false);
        return;
      }

      try {
        setNewsLoading(true);
        // const response = await axiosPrivate.post(URANIUM_STOCKS_NEWS, {
        //   stocks: stockTickers,
        // });
        const response = await axiosPrivate.post(URANIUM_STOCKS_NEWS, {
          stocks: stockTickers,
        });

        // Aggregate news and filter for followed stocks
        const uniqueNewsSet = new Set();
        const aggregatedNews = response.data.flatMap((stock) =>
          stock.news
            .filter((newsItem) => {
              // Filter related tickers to only include followed stocks
              const followedRelatedTickers = (
                newsItem.related_tickers || []
              ).filter((ticker) =>
                stockTickers.includes(ticker.replace("^", ""))
              );

              // Only proceed if there are followed tickers
              if (followedRelatedTickers.length > 0) {
                // Use a combination of title and link as a unique identifier
                const uniqueKey = `${newsItem.title}|${newsItem.link}`;
                if (!uniqueNewsSet.has(uniqueKey)) {
                  uniqueNewsSet.add(uniqueKey);

                  // Modify the news item to only include followed tickers
                  newsItem.related_tickers = followedRelatedTickers;
                  return true;
                }
              }
              return false;
            })
            .map((newsItem) => ({
              stock_ticker: stock.stock_ticker,
              ...newsItem,
            }))
        );

        setNewsData(aggregatedNews);
        setNewsLoading(false);
      } catch (err) {
        console.error("Error fetching followed stocks news:", err);
        setError(err);
        setNewsLoading(false);
      }
    };

    fetchFollowedStocksNews();
  }, [stockTickers, axiosPrivate]);

  if (newsLoading) {
    return (
      <div className="text-center py-4">
        <p>Loading news for followed stocks...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center text-red-500 py-4">
        <p>Error loading news. Please try again later.</p>
      </div>
    );
  }

  if (newsData.length === 0) {
    return (
      <div className="text-center py-4">
        <p>No news available for your followed stocks.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 px-4 py-6">
      {newsData.map((newsItem, index) => (
        <div key={index} className="flex flex-col gap-2 border-b pb-4">
          {/* Stock Ticker */}
          <div className="flex gap-2">
            {Array.isArray(newsItem.related_tickers) &&
              newsItem.related_tickers.map((ticker, i) => (
                <span
                  key={i}
                  className={`px-2 text-sm text-white rounded-sm ${
                    i % 2 === 0 ? "bg-green2" : "bg-green2"
                  }`}
                >
                  {ticker.replace("^", "")}
                </span>
              ))}
          </div>

          {/* News Content */}
          <div>
            <h3 className="text-[14px] md:text-[16.5px] font-semibold text-black1/90">
              <a
                href={newsItem.link}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline"
                aria-label={`Read more about ${newsItem.title}`}
              >
                {newsItem.title}
              </a>
            </h3>
            <p className="text-sm text-date mt-1">
              {new Date(newsItem.publish_time).toLocaleDateString("en-US", {
                month: "long",
                day: "numeric",
                year: "numeric",
              })}{" "}
              · {newsItem.publisher}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default DashboardWatchListNews;
