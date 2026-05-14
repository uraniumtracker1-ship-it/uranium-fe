import { useState, useEffect } from "react";
import Loader from "./Loader";
import alternatearticleimg from "../assets/alternatearticleimg.jpg";
import { NEW_ARTICLES } from "../api/uraniumAPI";

const HomeLatestUraniumNews = () => {
  const [newsData, setNewsData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchNewsData = async () => {
      try {
        const response = await fetch(NEW_ARTICLES);
        const data = await response.json();
        setNewsData(data);
      } catch (error) {
        console.error("Error fetching news data:", error);
      } finally {
        setIsLoading(false);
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

  const formatDateISO = (dateString) => {
    const date = new Date(dateString);
    return date.toISOString();
  };

  if (isLoading) {
    return (
      <div className="border border-black/10 p-3 rounded-lg grid grid-cols-1 md:grid-cols-8 gap-6">
        <div className="col-span-5 md:col-span-3 lg:col-span-4">
          <div className="w-full h-[300px] bg-gray-200 animate-pulse rounded-md" />
          <div className="pt-4">
            <div className="h-[18px] bg-gray-200 animate-pulse rounded w-full mb-2" />
            <div className="h-[18px] bg-gray-200 animate-pulse rounded w-3/4 mb-2" />
            <div className="flex gap-2">
              <div className="h-[14px] bg-gray-200 animate-pulse rounded w-24" />
              <div className="h-[14px] bg-gray-200 animate-pulse rounded w-20" />
            </div>
          </div>
        </div>

        <div className="col-span-5 lg:col-span-4 space-y-6">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="flex items-center">
              <div className="w-28 h-18 bg-gray-200 animate-pulse rounded-md shrink-0" />
              <div className="pl-5 flex-1">
                <div className="h-[15px] bg-gray-200 animate-pulse rounded w-full mb-1" />
                <div className="h-[15px] bg-gray-200 animate-pulse rounded w-4/5 mb-1" />
                <div className="h-[12px] bg-gray-200 animate-pulse rounded w-24" />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <section
      aria-labelledby="latest-news-heading"
      role="region"
      className="border border-black/10 p-3 rounded-lg"
    >
      {/* Heading section */}
      <header className="flex justify-between border-b border-black1/20 pb-2 mb-6 lg:mb-4">
        <h2
          id="latest-news-heading"
          className="flex frank items-center text-[1rem] md:text-[1.1rem] font-bold text-black1/80 capitalize"
        >
          Breaking Uranium Market News
        </h2>
        <a
          href="/news/uranium-latest-news"
          className="text-green hover:text-green2 text-sm font-bold"
          aria-label="View all latest uranium news articles"
        >
          view all &nbsp; &gt;
        </a>
      </header>

      {!newsData ? (
        <Loader />
      ) : (
        <div className=" grid grid-cols-1 md:grid-cols-8 gap-6">
          {/* Featured News on the left, spanning 4 columns */}
          <div className="col-span-5 md:col-span-3 lg:col-span-4">
            {newsData[0] && (
              <article
                className="overflow-hidden hover:underline"
                itemScope
                itemType="https://schema.org/NewsArticle"
                data-content-type="uranium-news"
                data-category="featured"
                data-publish-date={newsData[0]?.publish_date}
                data-source={newsData[0]?.publisher}
              >
                <a
                  href={newsData[0].news_link}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Read full article: ${newsData[0].title || "Featured uranium news article"}`}
                >
                  <img
                    src={
                      newsData[0]?.image_url
                        ? newsData[0].image_url
                        : alternatearticleimg
                    }
                    alt={
                      newsData[0]?.title ||
                      "Featured uranium news article image"
                    }
                    className="w-full h-[300px] object-cover rounded-md"
                    itemProp="image"
                  />
                  <div className="pt-4">
                    <h3
                      className="text-[18px] font-medium leading-tight mb-2 hover:underline"
                      itemProp="headline"
                    >
                      {newsData[0].title || "No Title Available"}
                    </h3>
                    <div className="text-[14px] text-date space-x-2">
                      <time
                        dateTime={formatDateISO(newsData[0]?.publish_date)}
                        itemProp="datePublished"
                        aria-label={`Published on ${formatDate(newsData[0]?.publish_date)}`}
                      >
                        {formatDate(newsData[0]?.publish_date) || "No Date"}
                      </time>
                      <span aria-hidden="true">|</span>
                      <span
                        itemProp="publisher"
                        itemScope
                        itemType="https://schema.org/Organization"
                      >
                        <span itemProp="name">
                          {newsData[0]?.publisher || "No Publisher"}
                        </span>
                      </span>
                    </div>
                  </div>
                </a>
              </article>
            )}
          </div>

          {/* Vertical List of Smaller News on the right, spanning 4 columns */}
          <div
            className="col-span-5 lg:col-span-4 space-y-6"
            role="list"
            aria-label="Related uranium news articles"
          >
            {newsData.slice(1, 5).map((newsItem, index) => (
              <article
                key={newsItem.id}
                className="flex items-center overflow-hidden hover:underline"
                itemScope
                itemType="https://schema.org/NewsArticle"
                data-content-type="uranium-news"
                data-category="related"
                data-publish-date={newsItem?.publish_date}
                data-source={newsItem?.publisher}
                role="listitem"
              >
                <a
                  href={newsItem.news_link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex"
                  aria-label={`Read article: ${newsItem?.title || `Uranium news article ${index + 2}`}`}
                >
                  <img
                    src={newsItem?.image_url || alternatearticleimg}
                    alt={
                      newsItem?.title ||
                      `Uranium news article ${index + 2} image`
                    }
                    className="w-28 h-18 object-cover rounded-md"
                    itemProp="image"
                  />
                  <div className="pl-5">
                    <div className="">
                      <h4
                        className="text-[15px] leading-tight mb-1 font-medium"
                        itemProp="headline"
                      >
                        {newsItem?.title.length > 90
                          ? `${newsItem?.title.slice(0, 90)}...`
                          : newsItem?.title || "No Title Available"}
                      </h4>
                    </div>
                    <div className="text-[12px] text-date">
                      <time
                        dateTime={formatDateISO(newsItem?.publish_date)}
                        itemProp="datePublished"
                        aria-label={`Published on ${formatDate(newsItem?.publish_date)}`}
                      >
                        {formatDate(newsItem?.publish_date) || "No Date"}
                      </time>
                      <span className="sr-only">
                        Published by{" "}
                        <span
                          itemProp="publisher"
                          itemScope
                          itemType="https://schema.org/Organization"
                        >
                          <span itemProp="name">
                            {newsItem?.publisher || "Unknown Publisher"}
                          </span>
                        </span>
                      </span>
                    </div>
                  </div>
                </a>
              </article>
            ))}
          </div>
        </div>
      )}
    </section>
  );
};

export default HomeLatestUraniumNews;
