import React, { useState, useEffect, useMemo } from "react";
import useAxiosPrivate from "../hooks/useAxiosPrivate";
import { URANIUM_PRESS_RELEASE_NEWS } from "../api/uraniumAPI";

const PressReleaseNews = ({ followedStocks }) => {
  const axiosPrivate = useAxiosPrivate();
  const [newsData, setNewsData] = useState([]);
  const [newsLoading, setNewsLoading] = useState(true);
  const [error, setError] = useState(null);

  const stockTickers = useMemo(
    () => followedStocks.map((stock) => stock.stock_ticker),
    [followedStocks]
  );

  useEffect(() => {
    const fetchPressReleaseNews = async () => {
      if (stockTickers.length === 0) {
        setNewsData([]);
        setNewsLoading(false);
        return;
      }

      try {
        setNewsLoading(true);
        const response = await axiosPrivate.post(URANIUM_PRESS_RELEASE_NEWS, {
          stocks: stockTickers,
        });

        // Process news data with associated stock tickers
        const aggregatedNews = response.data
          .filter((newsItem) =>
            stockTickers.some(
              (ticker) =>
                newsItem.title.includes(ticker) ||
                newsItem.summary.includes(ticker)
            )
          )
          .map((newsItem) => {
            // Find the matching stock ticker
            const display_ticker = stockTickers.find(
              (ticker) =>
                newsItem.title.includes(ticker) ||
                newsItem.summary.includes(ticker)
            );

            return {
              ...newsItem,
              display_ticker,
              related_tickers: stockTickers.filter(
                (ticker) =>
                  ticker !== display_ticker &&
                  (newsItem.title.includes(ticker) ||
                    newsItem.summary.includes(ticker))
              ),
              publish_time: newsItem.date,
            };
          });

        setNewsData(aggregatedNews);
        setNewsLoading(false);
      } catch (err) {
        console.error("Error fetching press release news:", err);
        setError(err);
        setNewsLoading(false);
      }
    };

    fetchPressReleaseNews();
  }, [stockTickers, axiosPrivate]);

  if (newsLoading) {
    return (
      <div className="text-center py-4">
        <p>Loading press releases...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center text-red-500 py-4">
        <p>Error loading press releases. Please try again later.</p>
      </div>
    );
  }

  if (newsData.length === 0) {
    return (
      <div className="text-center py-4">
        <p>No press releases available for your followed stocks.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 px-4 py-6">
      {newsData.map((newsItem, index) => (
        <div key={index} className="flex flex-col gap-2 border-b pb-4">
          {/* Stock Ticker */}
          <div className="flex gap-2">
            {newsItem.display_ticker && (
              <span className="px-2 text-sm text-white rounded-sm bg-green2">
                {newsItem.display_ticker}
              </span>
            )}

            {Array.isArray(newsItem.related_tickers) &&
              newsItem.related_tickers.map((ticker, i) => (
                <span
                  key={i}
                  className="px-2 text-sm text-white rounded-sm bg-green2"
                >
                  {ticker.replace("^", "")}
                </span>
              ))}
          </div>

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

export default PressReleaseNews;
