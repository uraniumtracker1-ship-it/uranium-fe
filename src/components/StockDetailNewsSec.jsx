import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const StockDetailNewsSec = ({ data }) => {
  // Function to standardize date format
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    // Format the date to "Sep 26, 2024"
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  console.log(data.stock_news[0].news);

  return (
    <div className="news-section">
      <h2 className="flex frank items-center text-[1rem] md:text-[1.1rem] font-bold text-black1/90 capitalize border-b border-black1/20 pb-2 mb-5">
        Stock News
      </h2>

      <ul className="gap-y-6 grid grid-cols-1 md:grid-cols-2 gap-x-12">
        {data.stock_news[0].news.map((newsItem) => (
          <div
            key={newsItem.id}
            className="trending-block  group flex gap-x-4 items-start transition-all duration-300"
          >
            <Link to={newsItem.link} className="flex gap-x-4 items-start">
              {/* Image Section */}
              {/* <div className="w-[30%] h-[70px] md:w-[25%] flex-shrink-0">
                <img
                  className="w-full h-full rounded-lg object-cover transition-all duration-300 scale-105 group-hover:opacity-90"
                  src={newsItem.image_url}
                  alt={newsItem.title.substring(0,12)+"..."}
                />
              </div> */}

              {/* Text Section */}
              <div className="w-[70%] md:w-[99%]">
                <h1 className="text-[14px] md:text-[16.5px] mt-[2px] leading-snug capitalize text-black1/90 font-medium hover:underline transition-colors duration-200">
                  {newsItem.title ? `${newsItem.title}` : "Untitled"}
                </h1>
                <p className="text-[11px] md:text-[12px] lato font-medium text-date mt-2">
                  <span>{formatDate(newsItem.publish_time) || "N/A"}</span>
                  &nbsp; | &nbsp;<span>{newsItem.publisher || "N/A"}</span>
                </p>
              </div>
            </Link>
          </div>
        ))}
      </ul>
    </div>
  );
};

export default StockDetailNewsSec;
