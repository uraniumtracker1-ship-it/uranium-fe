import React, { useState, useEffect } from "react";
import useAxiosPrivate from "../hooks/useAxiosPrivate";

const DashboardWatchListNews = ({ followedStocks }) => {
  const axiosPrivate = useAxiosPrivate();
  const [newsData, setNewsData] = useState([]);
  const [newsLoading, setNewsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchFollowedStocksNews = async () => {
      if (followedStocks.length === 0) {
        setNewsData([]);
        setNewsLoading(false);
        return;
      }

      try {
        setNewsLoading(true);
        const stockTickers = followedStocks.map((stock) => stock.stock_ticker);
        const response = await axiosPrivate.post(
          "https://web-production-d96b.up.railway.app/api/uranium-stocks-news/",
          { stocks: stockTickers }
        );

        const aggregatedNews = response.data.flatMap((stock) =>
          stock.news.map((newsItem) => ({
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
  }, [followedStocks, axiosPrivate]);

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
      {newsData.map((newsItem, index) => {
        // Use the first image from `article_images` if available
        const imageUrl = newsItem.article_images?.[0]?.url;

        return (
          <div key={index} className="flex items-center gap-4 border-b pb-4">
            {/* News Content */}
            <div className="flex-1">
              <h3 className="text-[14px] md:text-[16.5px] font-semibold text-black1/90 ">
                <a
                  href={newsItem.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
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
        );
      })}
    </div>
  );
};

export default DashboardWatchListNews;
