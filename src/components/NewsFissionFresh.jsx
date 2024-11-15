import React from "react";
import { Link } from "react-router-dom";

const NewsFissionFresh = ({ newsData, northernMinerData }) => {
  // Check if the data is valid
  const isNewsDataValid = Array.isArray(newsData) && newsData.length > 0;
  const isNorthernMinerDataValid =
    Array.isArray(northernMinerData) && northernMinerData.length > 0;

  if (!isNewsDataValid && !isNorthernMinerDataValid) {
    return (
      <div className="flex justify-center items-center h-64 text-black1">
        No data available
      </div>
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

  const firstNews = isNewsDataValid ? newsData[11] : null;
  const leftNews = isNewsDataValid ? newsData.slice(12, 14) : [];
  const rightNews = isNorthernMinerDataValid
    ? northernMinerData.slice(14, 16)
    : [];

  const truncateTitle = (title) => {
    const words = title.split(" ");
    return words.length > 3 ? `${words.slice(0, 8).join(" ")}...` : title;
  };

  const LeftNewsItem = ({ news, index }) => {
    return (
      <div className={`bg-green/20 overflow-hidden rounded-lg `}>
        <Link to={`/news/${news.site_name}/${news.id}`} className="group">
          <div className="relative w-full h-44 overflow-hidden">
            <img
              src={news.image_url}
              alt={news.title}
              className="w-full h-full object-cover hover:opacity-80 transition-all duration-200"
            />
          </div>
          <div className="p-4">
            <h3 className="text-[1.1rem] font-semibold text-black1/90 group-hover:text-green transition-all duration-200">
              {truncateTitle(news.title)}
            </h3>
            {/* <p className="text-xs roboto font-medium text-white/50 mt-1">
              <i className="ri-time-line mr-1"></i>
              {timeAgo(news.publish_date)}
            </p> */}
          </div>
        </Link>
      </div>
    );
  };

  const RightNewsItem = ({ news }) => (
    <div className="mb-">
      <Link to={`/news/${news.site_name}/${news.id}`} className="group">
        <div className="w-full h-[10.5rem] overflow-hidden rounded-lg">
          <img
            src={news.image_url}
            alt={news.title}
            className="w-full h-full object-cover hover:opacity-80 transition-all duration-200"
          />
        </div>
        <h3 className="text-[1.1rem] mt-2 leading-[25px] font-semibold text-black1/90 group-hover:text-green transition-all duration-200">
          {truncateTitle(news.title)}
        </h3>
        <p className="text-xs roboto font-medium text-date mt-1">
          <i className="ri-time-line mr-1"></i>
          {timeAgo(news.publish_date)}
        </p>
      </Link>
    </div>
  );

  return (
    <div className="py-16 px-6 md:px-20 md:pb-28 md:pt-20 bg-zinc-800/2">
      <h2 className="uranium-news-headline flex items-center ml-[-2px] text-[1rem] md:text-[1.4rem] frank mb-6 lg:mb-9 font-semibold text-black1/90 capitalize">
        {/* <i className="ri-menu-4-fill text-lime2 text-bold text-xl mr-2"></i> */}
        {/* Fission Fresh Uranium News */}
      </h2>

      <div className="grid grid-cols-1 lg:grid-cols-[0.7fr_1.5fr_0.7fr] gap-8">
        <div className="flex flex-col justify-between gap-4 h-full">
          {leftNews.map((news, index) => (
            <LeftNewsItem key={news.id} news={news} index={index} />
          ))}
        </div>
        <div className="uranium-news-background relative h-[calc(100%+12px)] lg:h-auto overflow-hidden group shadow-md rounded-lg ">
          {firstNews && (
            <Link to={`/news/${firstNews.site_name}/${firstNews.id}`}>
              <img
                src={firstNews.image_url}
                alt="Main news"
                className="w-full h-full object-cover group-hover:scale-105 transition-all duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[rgba(0,0,0,0.5)] to-transparent"></div>

              <div className="uranium-news-overlay absolute bottom-2 left-3 text-start w-full text-white p-4">
                <span className="bg-lime2 text-black font-semibold text-xs px-2 py-1 uppercase">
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
        <div className="flex flex-col justify-between">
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
