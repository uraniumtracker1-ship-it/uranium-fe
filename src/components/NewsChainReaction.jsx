import { useState, useEffect } from "react";
import Loader from "./Loader"; // Import your loader component
import { Link } from "react-router-dom";

// Function to format the date from API
const formatDate = (dateString) => {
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

  // Fetch data from API
  useEffect(() => {
    const fetchNewsData = async () => {
      try {
        const response = await fetch("https://web-production-d96b.up.railway.app/api/news-articles/?limit=12"); // Replace with actual API URL
        if (!response.ok) {
          throw new Error("Failed to fetch news data");
        }
        const data = await response.json();
        setNewsData(data);
      } catch (err) {
        console.error("Error fetching news data:", err);
        setError("Unable to load news data. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchNewsData();
  }, []);

  // Show the loader while loading is true
  if (loading) {
    return <Loader />;
  }

  // Show error message if there's an error
  if (error) {
    return (
      <div className="flex justify-center items-center h-64 text-white">
        {error}
      </div>
    );
  }

  // Check if newsData is empty
  if (newsData.length === 0) {
    return (
      <div className="flex justify-center items-center h-64 text-white">
        No data available
      </div>
    );
  }

  return (
    <div className="py-16 bg-zinc-800/20 px-6 md:px-20 md:py-20 md:pt-7 mt">
      <div className="flex flex-wrap justify-between mt-16 md:mt-28">
        {newsData.slice(0, 18).map((newsItem) => (
          <div
            key={newsItem.id}
            className="trending-block mb-10 w-full sm:w-[48%] lg:w-[22%] group"
          >
            <div className="w-full h-[150px] overflow-hidden rounded-md">
              <Link to={`/news/${newsItem.site_name}/${newsItem.id}`}>
                <img
                  className="w-full h-full object-cover group-hover:opacity-80 transition-all duration-300 rounded-md"
                  src={
                    newsItem.image_url ||
                    "https://artsmidnorthcoast.com/wp-content/uploads/2014/05/no-image-available-icon-6-300x188.png"
                  }
                  alt={newsItem.title}
                />
              </Link>
            </div>

            <div className="py-2">
              <Link to={`/news/${newsItem.site_name}/${newsItem.id}`}>
                <h1
                  style={{ lineHeight: "1.4" }}
                  className="text-[15px] md:text-lg capitalize text-white/90 font-[600] lato tracking-[0.4px] group-hover:text-lime1"
                >
                  {newsItem?.title &&
                    (newsItem.title.length > 60
                      ? `${newsItem.title.substring(0, 56)}...`
                      : newsItem.title)}
                </h1>
                <span className="text-[11px] md:text-[12px] lato font-medium text-white/40 mt-1">
                  <span>{formatDate(newsItem.publish_date)}</span>
                  &nbsp; | &nbsp; <span>{newsItem.publisher}</span>
                </span>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default NewsChainReaction;
