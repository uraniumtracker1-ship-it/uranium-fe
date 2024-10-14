import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const NewsStockNews = () => {
  const [newsData, setNewsData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Function to format the date from API
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  // Fetch data from API
  useEffect(() => {
    const fetchNewsData = async () => {
      try {
        const response = await fetch(
          "https://web-production-d96b.up.railway.app/api/stocknews/"
        ); // Replace with actual API endpoint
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

  // Conditional rendering based on loading, error, and data availability
  if (loading) {
    return (
      <div className="bg-zinc-800/20 py-16 px-6 md:px-52 md:py-28 w-full h-full mb-10 featured-news overflow-x-hidden text-center text-white">
        <h2 className="text-lg font-semibold">Loading...</h2>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-zinc-800/20 py-16 px-6 md:px-52 md:py-28 w-full h-full mb-10 featured-news overflow-x-hidden text-center text-red-500">
        <h2 className="text-lg font-semibold">{error}</h2>
      </div>
    );
  }

  if (!newsData || newsData.length === 0) {
    return (
      <div className="bg-zinc-800/20 py-16 px-6 md:px-52 md:py-28 w-full h-full mb-10 featured-news overflow-x-hidden text-center text-white">
        <h2 className="text-lg font-semibold">No Data Available</h2>
      </div>
    );
  }

  return (
    <div className="bg-zinc-800/20 py-16 px-6 md:px-52 md:py-28 w-full h-full mb-10 featured-news overflow-x-hidden">
      <h2 className="flex items-center text-[1rem] md:text-[1.6rem] font-medium text-white capitalize mb-1">
        <i className="ri-menu-4-fill text-lime1 mr-2 -ml-1"></i>
        Uranium Stock News
      </h2>

      <div className="text-white w-full lg:w-[98%]">
        <div className="mx-auto">
          {newsData.map((item) => (
            <Link
              to={`/news/stocknews/${item.id}`}
              key={item.id}
              className="flex group flex-col sm:flex-row py-7 border-b border-white/10 news-card"
            >
              <img
                src={
                  item.image_url ||
                  "https://artsmidnorthcoast.com/wp-content/uploads/2014/05/no-image-available-icon-6-300x188.png"
                }
                alt={"News Image"}
                className="w-52 h-32 md:h-[180px] object-cover group-hover:opacity-80 transition-all duration-200 rounded-lg"
                style={{ minWidth: "20rem" }}
              />
              <div className="mt-4 sm:mt-0 sm:ml-8 flex flex-col justify-between">
                <div>
                  <span className="bg-lime1 text-black font-semibold text-xs px-2 py-1 uppercase">
                    {item.ticker || "General"}
                  </span>
                  <a
                    href={item.news_link}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <h2 className="text-lg md:text-[1.35rem] font-semibold text-white/90 mt-2 tracking-[0.5px] group-hover:text-lime1 transition-all duration-200">
                      {item.title || "Untitled"}
                    </h2>
                  </a>
                </div>
                <p className="text-xs mt-2 md:mb-[11px] md:text-[12px] font-medium text-white/25">
                  <span>{formatDate(item.publish_date) || "Unknown Date"}</span>
                  &nbsp; | &nbsp;
                  <span>{item.publisher || "Unknown"}</span>
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default NewsStockNews;
