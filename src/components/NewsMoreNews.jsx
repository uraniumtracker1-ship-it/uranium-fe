import React, { useState, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";

const NewsMoreNews = () => {
  const [newsData, setNewsData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const fetchNewsData = useCallback(async () => {
    try {
      setLoading(true);
      const response = await fetch(
        "https://web-production-d96b.up.railway.app/api/news-articles/?limit=60"
      );
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data = await response.json();
      console.log("Fetched news data:", data);
      setNewsData(data);
    } catch (err) {
      console.error("Error fetching news data:", err);
      setError(`Unable to load news data: ${err.message}`);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchNewsData();
  }, [fetchNewsData]);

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

  return (
    <div>
      {/* Main content wrapper */}
      <div className="pt-20 px-2 md:px-14">
        {/* News Content */}
        <div className="py-6 h-full mb-10 featured-news overflow-x-hidden">
          <h2 className="flex frank items-center text-[1rem] md:text-[1.3rem] font-bold text-black1/80 capitalize border-b border-black1/20 pb-2 mb-6 lg:mb-4">
            More News
          </h2>

          <div className="text-black1/90 w-full">
            <div className="mx-auto grid grid-cols-1 md:grid-cols-2 gap-x-14">
              {newsData.slice(6).map((item) => (
                <Link
                  to={`/news/${item.site_name}/${item.id}`}
                  key={item.id}
                  className="flex group flex-col sm:flex-row py-4 border-b border-date/10 news-card"
                >
                  <div className=" mt-4 sm:-mt-1 sm:mr-2 flex flex-col justify-between">
                    <div>
                      {/* <span className="bg-green text-white font-semibold text-xs px-2 py-1 uppercase">
                        {item.ticker || "General"}
                      </span> */}
                      <h2 className="text-lg md:text-[1.25rem] font-semibold text-black1/90 mt-2 tracking-[0.5px] group-hover:underline transition-all duration-200">
                        {item.title || "Untitled"}
                      </h2>
                      <p className="text-sm text-lightgray mt-2">
                        {item.inner_content_paragraphs[0]?.substring(0, 100) ||
                          "No content available."}
                        ...
                      </p>
                    </div>
                    <p className="text-xs mt-2 md:mb-[11px] md:text-[12px] font-medium text-date">
                      <span>
                        {formatDate(item.publish_date) || "Unknown Date"}
                      </span>
                      &nbsp; | &nbsp;
                      <span>{item.publisher || "Unknown"}</span>
                    </p>
                  </div>
                  <img
                    src={
                      item.image_url ||
                      "https://artsmidnorthcoast.com/wp-content/uploads/2014/05/no-image-available-icon-6-300x188.png"
                    }
                    alt={item.title || "News Image"}
                    className="w-[9rem] h-[6rem] md:h-[130px] object-cover group-hover:opacity-80 transition-all duration-200 border border-date/10 rounded-md"
                    style={{ minWidth: "10rem" }}
                  />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewsMoreNews;
