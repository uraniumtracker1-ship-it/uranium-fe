import { useState, useEffect } from "react";
import Loader from "./Loader";
import { Link } from "react-router-dom";
import noimg from "../assets/no-image.png";
import { NEW_ARTICLES } from "../api/uraniumAPI";

const formatDate = (dateString) => {
  if (!dateString) return "Unknown Date";
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
};

const NewsChainReaction = () => {
  const [newsData, setNewsData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchNewsData = async () => {
      try {
        const response = await fetch(NEW_ARTICLES);
        const data = response.ok ? await response.json() : null;

        // Enhanced data validation and sanitization
        const validatedData =
          data && Array.isArray(data)
            ? data.filter(
                (item) =>
                  item &&
                  item.id &&
                  item.title &&
                  (item.news_link || item.image_url) &&
                  item.publish_date &&
                  item.publisher
              )
            : [];

        setNewsData(validatedData);
        setError(validatedData.length === 0 ? "No news data available" : null);
      } catch (err) {
        console.error("Error fetching news data:", err);
        setError("Unable to load news data. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchNewsData();
  }, []);

  if (loading) {
    return <Loader />;
  }

  if (error) {
    return (
      <div className="flex justify-center items-center h-64 text-black1">
        {error}
      </div>
    );
  }

  if (newsData.length === 0) {
    return (
      <div className="flex justify-center items-center h-64 text-black1">
        No data available
      </div>
    );
  }

  return (
    <div className="py-10 bg-green/10 px-6 md:px-20 ">
      <div className="flex flex-wrap justify-between mt-16 md:mt-28">
        {newsData.slice(0, 18).map((newsItem) => (
          <div
            key={newsItem.id}
            className="trending-block mb-10 w-full sm:w-[48%] lg:w-[22%] group"
          >
            <div className="w-full h-[150px]  rounded-md">
              <a
                href={newsItem.news_link}
                target="_blank"
                rel="noopener noreferrer"
              >
                <img
                  className="w-full h-full object-cover group-hover:opacity-80 transition-all duration-300 rounded-md"
                  src={newsItem.image_url || noimg}
                  alt={"News Image"}
                />
              </a>
            </div>
            <div className="py-2">
              <a
                href={newsItem.news_link}
                target="_blank"
                rel="noopener noreferrer"
                className="group"
              >
                <h1
                  style={{ lineHeight: "1.4" }}
                  className="text-[15px] md:text-lg capitalize text-black1/90 font-[600] lato tracking-[0.4px] group-hover:underline"
                >
                  {newsItem?.title &&
                    (newsItem.title.length > 60
                      ? `${newsItem.title.substring(0, 56)}...`
                      : newsItem.title)}
                </h1>
                <span className="text-[11px] md:text-[12px] lato font-medium text-date mt-1">
                  <span>{formatDate(newsItem.publish_date)}</span>
                  &nbsp; | &nbsp; <span>{newsItem.publisher}</span>
                </span>
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default NewsChainReaction;
