// import React from "react";
// import { Link } from "react-router-dom";

// const StockDetailNewsSec = ({ data }) => {
//   const formatDate = (dateString) => {
//     const date = new Date(dateString);
//     return date.toLocaleDateString("en-US", {
//       year: "numeric",
//       month: "short",
//       day: "numeric",
//     });
//   };

//   // Function to create a slug from the title
//   const createSlug = (title) => {
//     return title
//       ? title
//           .toLowerCase()
//           .replace(/[^a-z0-9\s]/g, "") // Remove non-alphanumeric characters
//           .replace(/\s+/g, "-") // Replace spaces with dashes
//       : "untitled";
//   };

//   return (
//     <div className="news-section">
//       <h2 className="flex frank items-center text-[1rem] md:text-[1.1rem] font-bold text-black1/90 capitalize border-b border-black1/20 pb-2 mb-5">
//         Stock News
//       </h2>

//       <ul className="gap-y-6 grid grid-cols-1 md:grid-cols-2 gap-x-12">
//         {data.stock_news[0].news.map((newsItem, index) => (
//           <div
//             key={index}
//             className="trending-block group flex gap-x-4 items-start transition-all duration-300"
//           >
//             <Link
//               to={`/stock-details-news/${createSlug(newsItem.title)}`} // Use slugified title for the dynamic route
//               className="flex gap-x-4 items-start"
//             >
//               {/* Text Section */}
//               <div className="w-[70%] md:w-[99%]">
//                 <h1 className="text-[14px] md:text-[16.5px] mt-[2px] leading-snug capitalize text-black1/90 font-medium hover:underline transition-colors duration-200">
//                   {newsItem.title || "Untitled"}
//                 </h1>
//                 <p className="text-[11px] md:text-[12px] lato font-medium text-date mt-2">
//                   <span>{formatDate(newsItem.publish_time) || "N/A"}</span>
//                   &nbsp; | &nbsp;<span>{newsItem.publisher || "N/A"}</span>
//                 </p>
//               </div>
//             </Link>
//           </div>
//         ))}
//       </ul>
//     </div>
//   );
// };

// export default StockDetailNewsSec;

// import React from "react";
// import { Link } from "react-router-dom";

// const StockDetailNewsSec = ({ stockTicker, data }) => {
//   const formatDate = (dateString) => {
//     const date = new Date(dateString);
//     return date.toLocaleDateString("en-US", {
//       year: "numeric",
//       month: "short",
//       day: "numeric",
//     });
//   };

//   const createSlug = (title) => {
//     return title
//       ? title
//           .toLowerCase()
//           .replace(/[^a-z0-9\s]/g, "")
//           .replace(/\s+/g, "-")
//       : "untitled";
//     lpokt;
//   };

//   return (
//     <div className="news-section">
//       <h2 className="flex frank items-center text-[1rem] md:text-[1.1rem] font-bold text-black1/90 capitalize border-b border-black1/20 pb-2 mb-5">
//         Stock News
//       </h2>
//       <ul className="gap-y-6 grid grid-cols-1 md:grid-cols-2 gap-x-12">
//         {data.stock_news[0].news.map((newsItem) => (
//           <li key={newsItem.id}>
//             <Link
//               to={`/stock-details/${stockTicker}/news/${createSlug(
//                 newsItem.title
//               )}`}
//               className="trending-block group flex flex-col gap-x-4 items-start transition-all duration-300"
//             >
//               <h3 className="text-[14px] md:text-[16.5px] mt-[2px] leading-snug capitalize text-black1/90 font-medium hover:underline transition-colors duration-200">
//                 {newsItem.title}
//               </h3>
//               <p className="text-sm text-gray-500">
//                 {formatDate(newsItem.publish_time)} |{" "}
//                 {newsItem.publisher || "Unknown"}
//               </p>
//             </Link>
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// };

// export default StockDetailNewsSec;

import React from "react";
import { Link } from "react-router-dom";

const StockDetailNewsSec = ({ stockTicker, data }) => {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const createSlug = (title) => {
    return title
      ? title
          .toLowerCase()
          .replace(/[^a-z0-9\s]/g, "")
          .replace(/\s+/g, "-")
      : "untitled";
  };

  // Check if data or news is empty, null, or undefined
  if (!data || !data.stock_news || data.stock_news[0]?.news?.length === 0) {
    return (
      <div className="news-section">
        <h2 className="flex frank items-center text-[1rem] md:text-[1.1rem] font-bold text-black1/90 capitalize border-b border-black1/20 pb-2 mb-5">
          Stock News
        </h2>
        <p className="text-start text-lightgray text-[14px] md:text-[16px]">
          No news available
        </p>
      </div>
    );
  }

  return (
    <div className="news-section">
      <h2 className="flex frank items-center text-[1rem] md:text-[1.1rem] font-bold text-black1/90 capitalize border-b border-black1/20 pb-2 mb-5">
        Stock News
      </h2>
      <ul className="gap-y-6 grid grid-cols-1 md:grid-cols-2 gap-x-12">
        {data.stock_news[0].news.map((newsItem, index) => (
          <li key={index}>
            <Link
              to={`/stock-details/${stockTicker}/news/${createSlug(
                newsItem.title
              )}/${index}`}
              className="trending-block group flex flex-col gap-x-4 items-start transition-all duration-300"
            >
              <h3 className="text-[14px] md:text-[16.5px] mt-[2px] leading-snug capitalize text-black1/90 font-medium hover:underline transition-colors duration-200">
                {newsItem.title}
              </h3>
              <p className="text-sm text-gray-500">
                {formatDate(newsItem.publish_time)} |{" "}
                {newsItem.publisher || "Unknown"}
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default StockDetailNewsSec;
