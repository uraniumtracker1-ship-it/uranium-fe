import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import alternatearticleimg from "../assets/alternatearticleimg.jpg";
import { NEW_ARTICLES } from "../api/uraniumAPI";

const HomeLMostPopular = () => {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetching news articles from the API
    const fetchNews = async () => {
      try {
        const response = await fetch(NEW_ARTICLES);
        const data = await response.json();
        // Slice to get news starting from 6th item and limit to 8 items
        setNews(data.slice(5, 17));
      } catch (error) {
        console.error("Error fetching news:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchNews();
  }, []);

  if (loading) {
    return (
      <div className="mb-14 md:mb-5">
        <div className="h-[22px] bg-gray-200 animate-pulse rounded w-48 mb-6" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {[...Array(12)].map((_, i) => (
            <div key={i} className="flex w-full border-b border-gray-300 pb-4">
              <div className="mr-4">
                <div className="w-8 h-8 md:w-10 md:h-10 bg-gray-200 animate-pulse rounded" />
              </div>
              <div className="flex-1 flex">
                <div className="flex-1">
                  <div className="h-[15px] bg-gray-200 animate-pulse rounded w-full mb-1" />
                  <div className="h-[15px] bg-gray-200 animate-pulse rounded w-4/5" />
                </div>
                <div className="w-20 h-16 bg-gray-200 animate-pulse ml-4 shrink-0" />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="mb-14 md:mb-4">
      <h2 className="text-xl font-bold text-black1/80 border-b border-gray-300 pb-2 mb-5 frank">
        Trending Market Stories
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {news.map((item, index) => (
          <Link
            to={item.news_link}
            target="_blank"
            key={item.id}
            className="flex group w-full border-b border-gray-300 pb-4"
          >
            {/* Number vertically aligned */}
            <div className="flex flex-col items-center justify-start mr-4">
              <span className=" text-2xl md:text-3xl font-bold text-black1/30 group-hover:text-green/80">
                {index + 1}
              </span>
            </div>
            {/* Title and Image */}
            <div className="flex-1 flex">
              {/* Title with consistent width */}
              <h3
                className="text-[15px]  group-hover:underline transition-all duration-200 font-medium  flex-1"
                style={{
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  display: "-webkit-box",
                  WebkitLineClamp: 2,
                  WebkitBoxOrient: "vertical",
                }}
              >
                {item?.title || ""}
              </h3>
              {/* Image fixed to the right */}
              <img
                src={item?.image_url || alternatearticleimg}
                alt={item?.title || ""}
                className="w-20 h-16 object-cover group-hover:opacity-70 bg-black1 ml-4"
              />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default HomeLMostPopular;
