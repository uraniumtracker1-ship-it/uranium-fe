import { useState, useEffect } from "react";
import Loader from "./Loader";
import alternatearticleimg from "../assets/alternatearticleimg.jpg";
import { NEW_ARTICLES } from "../api/uraniumAPI";

const HomeLatestUraniumNews = () => {
  const [newsData, setNewsData] = useState(null);

  useEffect(() => {
    const fetchNewsData = async () => {
      try {
        const response = await fetch(NEW_ARTICLES);
        const data = await response.json();
        setNewsData(data);
      } catch (error) {
        console.error("Error fetching news data:", error);
      }
    };

    fetchNewsData();
  }, []);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  return (
    <div>
      {/* Heading section */}
      <div className="flex justify-between border-b border-black1/20 pb-2 mb-6 lg:mb-4">
        <h2 className="flex frank items-center text-[1rem] md:text-[1.1rem] font-bold text-black1/80 capitalize">
          Latest Uranium News
        </h2>
        <a
          href="/news/uranium-latest-news"
          className="text-green hover:text-green2 text-sm font-bold"
        >
          view all &nbsp; &gt;
        </a>
      </div>

      {!newsData ? (
        <Loader />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-8 gap-6">
          {/* Featured News on the left, spanning 4 columns */}
          <div className="col-span-5 md:col-span-3 lg:col-span-4">
            {newsData[0] && (
              <div className="overflow-hidden hover:underline">
                <a
                  href={newsData[0].news_link}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <img
                    src={
                      newsData[0]?.image_url
                        ? newsData[0].image_url
                        : alternatearticleimg
                    }
                    alt="Article Image"
                    className="w-full h-[300px] object-cover rounded-md"
                  />
                  <div className="pt-4">
                    <h3 className="text-[18px] font-medium leading-tight mb-2  hover:underline">
                      {newsData[0].title || "No Title Available"}
                    </h3>
                    <div className="text-[14px] text-date space-x-2">
                      <span>
                        {formatDate(newsData[0]?.publish_date) || " No Date"}
                      </span>
                      <span>|</span>
                      <span>{newsData[0]?.publisher || "No Publisher"}</span>
                    </div>
                  </div>
                </a>
              </div>
            )}
          </div>

          {/* Vertical List of Smaller News on the right, spanning 4 columns */}
          <div className="col-span-5 lg:col-span-4 space-y-6">
            {newsData.slice(1, 5).map((newsItem) => (
              <div
                key={newsItem.id}
                className="flex items-center overflow-hidden hover:underline"
              >
                <a
                  href={newsItem.news_link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex"
                >
                  <img
                    src={newsItem?.image_url || alternatearticleimg}
                    alt={newsItem?.title || "Article Image"}
                    className="w-28 h-18 object-cover rounded-md"
                  />
                  <div className="pl-5">
                    <div className="">
                      <h3 className="text-[15px] leading-tight mb-1  font-medium">
                        {newsItem?.title.length > 90
                          ? `${newsItem?.title.slice(0, 90)}...`
                          : newsItem?.title || "No Title Available"}
                      </h3>
                    </div>
                    <div className="text-[12px] text-date">
                      {formatDate(newsItem?.publish_date) || "No Date"}
                    </div>
                  </div>
                </a>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default HomeLatestUraniumNews;
