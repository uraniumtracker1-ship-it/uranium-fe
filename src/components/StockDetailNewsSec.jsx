import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const StockDetailNewsSec = () => {
  const [newsData, setNewsData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchNewsData = async () => {
      try {
        const response = await fetch(
          "https://web-production-d96b.up.railway.app/api/news-articles/?limit=30"
        ); // Replace with your API endpoint
        if (!response.ok) {
          throw new Error(`Error: ${response.status} ${response.statusText}`);
        }
        const data = await response.json();
        setNewsData(data); // Adjust based on API response structure
      } catch (err) {
        setError(err);
      } finally {
        setLoading(false);
      }
    };

    fetchNewsData();
  }, []); // Empty dependency array ensures the API call happens once when the component mounts

  if (loading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>Error: {error.message}</div>;
  }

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

  return (
    <div className="news-section">
      <h2 className="flex frank items-center text-[1rem] md:text-[1.1rem] font-bold text-black1/90 capitalize border-b border-black1/20 pb-2 mb-5">
        Latest Uranium News
      </h2>

      <ul className="gap-y-6 grid grid-cols-1 md:grid-cols-2 gap-x-12">
        {newsData.slice(0, 10).map((newsItem) => (
          <div
            key={newsItem.id}
            className="trending-block  group flex gap-x-4 items-start transition-all duration-300"
          >
            <Link
              to={`/news/${newsItem.site_name}/${newsItem.id}`}
              className="flex gap-x-4 items-start"
            >
              {/* Image Section */}
              <div className="w-[30%] h-[70px] md:w-[25%] flex-shrink-0">
                <img
                  className="w-full h-full rounded-lg object-cover transition-all duration-300 scale-105 group-hover:opacity-90"
                  src={newsItem.image_url}
                  alt={newsItem.title}
                />
              </div>

              {/* Text Section */}
              <div className="w-[70%] md:w-[75%]">
                <h1 className="text-[14px] md:text-[16.5px] mt-[2px] leading-snug capitalize text-black1/90 font-medium hover:underline transition-colors duration-200">
                  {/* {newsItem.title || "N/A"} */}
                  {newsItem.title
                    ? `${newsItem.title.substring(0, 55)}${
                        newsItem.title.length > 55 ? "..." : ""
                      }`
                    : "Untitled"}
                </h1>
                <p className="text-[11px] md:text-[12px] lato font-medium text-date mt-2">
                  <span>{formatDate(newsItem.publish_date) || "N/A"}</span>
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
