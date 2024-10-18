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

  return <NewsSecStockNews newsData={newsData} formatDate={formatDate} />;
};

// Passing newsData and formatDate as props
const NewsSecStockNews = ({ newsData, formatDate }) => {
  return (
    <div className=" mt-5 w-full">
      <h2 className="flex items-center text-[1rem] md:text-[1.4rem] frank mb-6 lg:mb-9 font-semibold text-white capitalize">
        <i className="ri-menu-4-fill text-lime2 text-bold text-xl mr-2"></i>
        Uranium Stock News
      </h2>

      <div className="flex flex-col space-y-8">
        {newsData.slice(0, 8).map((newsItem) => (
          <div
            key={newsItem.id}
            className="trending-block group flex gap-x-4 items-start transition-all duration-300"
          >
            <Link
              to={`/news/stocknews/${newsItem.id}`} // Corrected from item.id to newsItem.id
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
                <h1 className="text-[14px] md:text-[16.5px] mt-[2px] leading-snug capitalize text-white/90 font-medium hover:text-lime2 transition-colors duration-200">
                  {newsItem.title
                    ? `${newsItem.title.substring(0, 55)}${
                        newsItem.title.length > 55 ? "..." : ""
                      }`
                    : "Untitled"}
                </h1>
                <p className="text-[11px] md:text-[12px] lato font-medium text-white/40 mt-2">
                  <span>{formatDate(newsItem.publish_date) || "N/A"}</span>
                  &nbsp; | &nbsp;<span>{newsItem.publisher || "N/A"}</span>
                </p>
              </div>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default NewsStockNews;
