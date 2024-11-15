import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const RelatedArticles = ({ newsId }) => {
  const [relatedArticles, setRelatedArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchRelatedArticles = async () => {
      try {
        const response = await fetch(
          `https://web-production-d96b.up.railway.app/api/nearest-articles/${newsId}/`
        );
        if (!response.ok) {
          throw new Error("Failed to fetch related articles data");
        }
        const data = await response.json();
        setRelatedArticles(data);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchRelatedArticles();
  }, [newsId]);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  if (loading) {
    return <div className="text-black1 text-center py-10">Loading...</div>;
  }

  if (error) {
    return <div className="text-red-500 text-center py-10">{error}</div>;
  }

  if (relatedArticles.length === 0) {
    return (
      <div className="text-black1 text-center py-10">
        No related articles found
      </div>
    );
  }

  return (
    <div className="bg- w-full h-full mb-28 overflow-x-hidden px-6 md:px-0">
      <h2 className="flex frank items-center text-xl md:text-2xl font-bold text-black1/80 capitalize border-b border-black1/20 pb-2 mb-6 lg:mb-4">
        Read More
      </h2>

      <div className="w-full flex justify-between flex-wrap text-black1/90">
        {relatedArticles.slice(0, 6).map((article) => (
          <Link
            to={`/news/related-news/${article.site_name}/${article.id}`}
            key={article.id}
            className="w-full md:w-[47%] flex flex-col sm:flex-row pt-5 pb-4 border-b border-date/10 news-card"
            onClick={(e) => {
              e.preventDefault(); // Prevent default React Router handling
              window.location.href = `/news/related-news/${article.site_name}/${article.id}`; // Force page reload
            }}
          >
            <img
              src={article.image_url || "default-image-url.jpg"}
              alt={article.title || "Related news"}
              className="w-full border md:w-48 h-32 md:h-[120px] rounded-lg object-cover hover:opacity-80 transition-all duration-200"
              style={{ minWidth: "12rem" }}
            />
            <div className="mt-3 sm:mt-0 sm:ml-4 flex flex-col justify-between">
              <div>
                <span className="text-green uppercase text-[0.75rem] font-semibold mt-[-10px]">
                  {article.category || "General"}
                </span>
                <a
                  href={article.news_link}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <h3 className="text-base md:text-lg font-medium text-black1/90 mt-2 tracking-[0.4px] hover:underline transition-all duration-200">
                    {article.title.substring(0, 80) + "..." || "Untitled"}
                  </h3>
                </a>
              </div>
              <p className="text-[0.75rem] mt-3 font-medium text-date">
                <span>
                  {formatDate(article.publish_date) || "Unknown Date"}
                </span>
                &nbsp; | &nbsp; <span>{article.publisher || "Unknown"}</span>
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default RelatedArticles;
