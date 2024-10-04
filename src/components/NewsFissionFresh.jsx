// import Loader from "./Loader";
// import { Link } from "react-router-dom";
// const NewsFissionFresh = ({ newsData, northernMinerData }) => {
//   // Show the loader while loading is true
//   if (!newsData) {
//     return <Loader />;
//   }
//   // Helper function to calculate the "time ago" format
//   const timeAgo = (dateString) => {
//     const date = new Date(dateString);
//     const now = new Date();
//     const diffInSeconds = Math.floor((now - date) / 1000);

//     const secondsInMinute = 60;
//     const secondsInHour = 3600;
//     const secondsInDay = 86400;

//     if (diffInSeconds < secondsInHour) {
//       const minutes = Math.floor(diffInSeconds / secondsInMinute);
//       return `${minutes} minute${minutes !== 1 ? "s" : ""} ago`;
//     } else if (diffInSeconds < secondsInDay) {
//       const hours = Math.floor(diffInSeconds / secondsInHour);
//       return `${hours} hour${hours !== 1 ? "s" : ""} ago`;
//     } else {
//       const days = Math.floor(diffInSeconds / secondsInDay);
//       return `${days} day${days !== 1 ? "s" : ""} ago`;
//     }
//   };

//   const firstNews = newsData[0];
//   const fourNews = newsData.slice(0, 4);
//   const remainingNews = northernMinerData;
//   console.log(northernMinerData);

//   return (
//     <div className="py-16 px-6 md:px-20 md:py-24 bg-zinc-800/20">
//       <h2 className="uranium-news-headline flex items-center ml-[-2px] text-[1rem] md:text-[1.4rem] frank mb-6 lg:mb-9 font-semibold text-white capitalize">
//         <i className="ri-menu-4-fill text-lime2 text-bold text-xl mr-2"></i>
//         Fission Fresh Uranium News
//       </h2>

//       <div className="flex flex-wrap md:flex-nowrap md:justify-between">
//         {/* First News Item */}
//         <div className="uranium-news-background relative w-full md:w-[58%] h-[400px] md:h-auto overflow-hidden group">
//           {firstNews && (
//             <Link to={`/news/${firstNews.site_name}/${firstNews.id}`}>
//               <img
//                 src={firstNews.image_url}
//                 alt="Background"
//                 className="w-full h-full object-cover group-hover:scale-105 transition-all duration-500"
//               />
//               <div className="absolute inset-0 bg-gradient-to-t from-[#111111] to-transparent"></div>
//               <div className="uranium-news-overlay absolute bottom-2 left-3 text-start w-full text-white p-4">
//                 <span className="bg-lime1 text-black font-semibold text-xs px-2 py-1 uppercase">
//                   {firstNews.category}
//                 </span>
//                 <h2 className="text-2xl text-white/90 font-semibold pr-6 mt-4 leading-[35px] truncate-2-lines hover:text-lime2 transition-all duration-200">
//                   {firstNews.title}
//                 </h2>
//                 <p className="text-[13.5px] lato text-white/80 mt-5 flex items-center">
//                   <i className="ri-time-line mr-1 text-white/80"></i>
//                   {timeAgo(firstNews.publish_date)} &nbsp;|&nbsp;{" "}
//                   {firstNews.publisher}
//                 </p>
//               </div>
//             </Link>
//           )}
//         </div>

//         {/* Right Side News Items */}
//         <div className="w-full md:w-[38%] mt-8 md:mt-0">
//           <div className="text-black">
//             <div className="max-w-4xl mx-auto">
//               {fourNews.map((news) => (
//                 <div
//                   key={news.id}
//                   className="news-card flex flex-col sm:flex-row border-b border-white/5 mb-4"
//                 >
//                   <div className="flex-shrink-0 w-full md:w-44 h-28">
//                     <img
//                       src={news.image_url}
//                       alt={news.title}
//                       className="w-full h-full object-cover hover:opacity-80 transition-all duration-200"
//                     />
//                   </div>
//                   <div className="mt-4 sm:mt-0 sm:ml-6 flex flex-col justify-between">
//                     <div>
//                       <span className="text-[10.5px] mt-7 font-extrabold lato bg-lime1 pt-[3px] py-[2px] px-2 text-[#161616] w-fit uppercase">
//                         {news.category}
//                       </span>
//                       <Link to={`/news/${news.site_name}/${news.id}`}>
//                         <h2 className="text-lg md:text-[17px] font-semibold mt-2 leading-[23px] truncate-2-lines hover:text-lime1 text-white/90 transition-all duration-200">
//                           {news.title}
//                         </h2>
//                       </Link>
//                     </div>
//                     <p className="text-xs mt-4 md:mb-[18px] md:text-[12px] roboto font-medium text-white/50 pb-3 md:pb-0">
//                       <i className="ri-time-line mr-1"></i>
//                       <span>{timeAgo(news.publish_date)}</span>
//                       &nbsp; | &nbsp; <span>{news.publisher}</span>
//                     </p>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Remaining News Items in a Single Row */}
//       {/* <div className="mt-12">
//         <div className="flex flex-col md:justify-between sm:flex-row sm:flex-wrap gap-8">
//           {remainingNews.map((news) => (
//             <div
//               key={news.id}
//               className="news-card flex flex-col w-full sm:w-[19.5rem] h-auto border-b border-white/5 md:border-none mb-4"
//             >
//               <div className="flex-shrink-0 w-full h-36">
//                 <img
//                   src={news.image_url}
//                   alt={news.title}
//                   className="w-full h-full object-cover hover:opacity-80 transition-all duration-200"
//                 />
//               </div>{" "}
//               <div className="mt-5">
//                 <span className="text-[10.5px] font-extrabold lato bg-lime1  pt-[3px] py-[2px] px-2 text-[#161616] w-fit uppercase">
//                   {news.category}
//                 </span>
//                 <Link to={`/news/${news.site_name}/${news.id}`}>
//                   <h2 className="text-lg font-semibold mt-1 leading-[25px] truncate-2-lines hover:text-lime1 text-white/90 transition-all duration-200">
//                     {news.title}
//                   </h2>
//                 </Link>
//                 <p className="text-xs mt-2 roboto font-medium text-white/50 mb-5 md:mb-0">
//                   <i className="ri-time-line mr-1"></i>
//                   {timeAgo(news.publish_date)} &nbsp;|&nbsp; {news.publisher}
//                 </p>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div> */}
//     </div>
//   );
// };

// export default NewsFissionFresh;

import React from "react";
import { Link } from "react-router-dom";

const NewsFissionFresh = ({ newsData, northernMinerData }) => {
  if (!newsData || !northernMinerData) {
    return (
      <div className="flex justify-center items-center h-64">Loading...</div>
    );
  }

  const timeAgo = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInSeconds = Math.floor((now - date) / 1000);

    const secondsInMinute = 60;
    const secondsInHour = 3600;
    const secondsInDay = 86400;

    if (diffInSeconds < secondsInHour) {
      const minutes = Math.floor(diffInSeconds / secondsInMinute);
      return `${minutes} minute${minutes !== 1 ? "s" : ""} ago`;
    } else if (diffInSeconds < secondsInDay) {
      const hours = Math.floor(diffInSeconds / secondsInHour);
      return `${hours} hour${hours !== 1 ? "s" : ""} ago`;
    } else {
      const days = Math.floor(diffInSeconds / secondsInDay);
      return `${days} day${days !== 1 ? "s" : ""} ago`;
    }
  };

  const firstNews = newsData[0];
  const leftNews = newsData.slice(1, 3);
  const rightNews = northernMinerData.slice(0, 2);

  const LeftNewsItem = ({ news, index }) => {
    // Function to truncate title to 3 words
    const truncateTitle = (title) => {
      const words = title.split(" ");
      return words.length > 3 ? `${words.slice(0, 3).join(" ")}...` : title;
    };

    return (
      <div
        className={`bg-zinc-800/40 shadow-lg overflow-hidden rounded-3xl rounded-tl-none ${
          index === 0 ? "mb-6" : ""
        }`}
      >
        <Link to={`/news/${news.site_name}/${news.id}`}>
          <div className="relative w-full h-48 overflow-hidden">
            <img
              src={news.image_url}
              alt={news.title}
              className="w-full h-full object-cover hover:opacity-80 transition-all duration-200"
            />
          </div>
          <div className="p-4">
            <h3 className="text-[1.1rem] font-semibold text-white/90 hover:text-lime1 transition-all duration-200">
              {truncateTitle(news.title)}
            </h3>
            <p className="text-xs roboto font-medium text-white/50 mt-1">
              <i className="ri-time-line mr-1"></i>
              {timeAgo(news.publish_date)}
            </p>
          </div>
        </Link>
      </div>
    );
  };

  const RightNewsItem = ({ news }) => (
    <div className="mb-6">
      <Link to={`/news/${news.site_name}/${news.id}`}>
        <div className="w-full h-40 overflow-hidden mb-2 rounded-3xl rounded-tl-none">
          <img
            src={news.image_url}
            alt={news.title}
            className="w-full h-full object-cover hover:opacity-80 transition-all duration-200"
          />
        </div>
        <h3 className="text-[1.1rem] font-semibold text-white/90 hover:text-lime1 transition-all duration-200">
          {news.title}
        </h3>
        <p className="text-xs roboto font-medium text-white/50 mt-1">
          <i className="ri-time-line mr-1"></i>
          {timeAgo(news.publish_date)}
        </p>
      </Link>
    </div>
  );

  return (
    <div className="py-16 px-6 md:px-20 md:py-24 bg-zinc-800/20">
      <h2 className="uranium-news-headline flex items-center ml-[-2px] text-[1rem] md:text-[1.4rem] frank mb-6 lg:mb-9 font-semibold text-white capitalize">
        <i className="ri-menu-4-fill text-lime2 text-bold text-xl mr-2"></i>
        Fission Fresh Uranium News
      </h2>

      <div className="grid grid-cols-1 lg:grid-cols-[0.7fr_1.5fr_0.7fr] gap-8">
        {" "}
        {/* Adjusted grid ratios */}
        {/* Left side news items */}
        <div className="flex flex-col justify-between h-full">
          {" "}
          {/* Changed to justify-between for alignment */}
          {leftNews.map((news, index) => (
            <LeftNewsItem key={news.id} news={news} index={index} />
          ))}
        </div>
        {/* Main large news item */}
        <div className="uranium-news-background  relative h-[calc(100%+12px)] lg:h-auto overflow-hidden group shadow-md rounded-3xl rounded-tl-none">
          {firstNews && (
            <Link to={`/news/${firstNews.site_name}/${firstNews.id}`}>
              <img
                src={firstNews.image_url}
                alt="Main news"
                className="w-full h-full object-cover group-hover:scale-105 transition-all duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[rgba(0,0,0,0.5)] to-transparent"></div>

              <div className="uranium-news-overlay absolute bottom-2 left-3 text-start w-full text-white p-4">
                <span className="bg-lime1 text-black font-semibold text-xs px-2 py-1 uppercase">
                  {firstNews.category}
                </span>
                <h2 className="text-[1.3rem] text-white/90 font-semibold pr-6 mt-4 leading-[35px] truncate-2-lines hover:text-lime2 transition-all duration-200">
                  {firstNews.title}
                </h2>
                <p className="text-[13.5px] lato text-white/80 mt-5 flex items-center">
                  <i className="ri-time-line mr-1 text-white/80"></i>
                  {timeAgo(firstNews.publish_date)} &nbsp;|&nbsp;{" "}
                  {firstNews.publisher}
                </p>
              </div>
            </Link>
          )}
        </div>
        {/* Right side news items */}
        <div className="flex flex-col justify-between">
          {" "}
          {/* Changed to justify-between for alignment */}
          {rightNews.map((news) => (
            <RightNewsItem key={news.id} news={news} />
          ))}
        </div>
      </div>

      {/* CSS for sharp corner */}
      <style jsx>{`
        .sharp-corner {
          clip-path: polygon(0 0, 95% 0, 100% 5%, 100% 100%, 0 100%);
        }
      `}</style>
    </div>
  );
};

export default NewsFissionFresh;
