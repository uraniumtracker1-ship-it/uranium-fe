import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Loader from "./Loader";

const HomeLUraniumTrackerRecommends = () => {
  const [recommendedArticles, setRecommendedArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Function to format date
  const formatDate = (dateString) => {
    const options = { year: "numeric", month: "long", day: "numeric" };
    return new Date(dateString).toLocaleDateString("en-US", options);
  };

  // Fetch recommended articles from API
  useEffect(() => {
    const fetchArticles = async () => {
      try {
        const response = await fetch(
          "https://web-production-d96b.up.railway.app/api/news-articles/?limit=30"
        );
        if (!response.ok) {
          throw new Error("Failed to fetch recommended articles");
        }
        const data = await response.json();
        setRecommendedArticles(data.slice(0, 4)); // Limit to 4 articles
      } catch (err) {
        console.error("Error fetching recommended articles:", err);
        setError(
          "Unable to load recommended articles. Please try again later."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchArticles();
  }, []);

  if (error) {
    return (
      <div className="pb-28 md:mt-5 w-full text-center text-red-500">
        <h2 className="text-lg font-semibold">{error}</h2>
      </div>
    );
  }

  if (loading) {
    return <Loader />;
  }

  if (!recommendedArticles || recommendedArticles.length === 0) {
    return (
      <div className="pb-28 md:mt-5 w-full text-center text-gray-700 frank">
        <h2 className="text-lg font-semibold">
          No Recommended Articles Available
        </h2>
      </div>
    );
  }

  return (
    <div className="mx-auto py-8">
      {/* Heading */}

      {/* Recommended Articles Layout */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 frank">
        {recommendedArticles.map((article) => (
          <Link
            to={`/recommended/${article.id}`}
            key={article.id}
            className="rounded overflow-hidden flex flex-col items-start"
          >
            {/* Image Section */}
            <div className="w-full">
              <img
                src={article.image_url || "/placeholder.jpg"}
                alt={article.title}
                className="w-full h-40 object-cover rounded-md" // Applied rounded-md here
              />
            </div>
            {/* Content Section */}
            <div className="pt-3 w-full">
              <h3 className="text-base font-semibold text-gray-900 mb-2">
                {article.title.length > 60
                  ? `${article.title.slice(0, 60)}...`
                  : article.title}
              </h3>
              <div className="text-sm text-gray-600 mb-1">
                {article.description
                  ? article.description.length > 80
                    ? `${article.description.slice(0, 80)}...`
                    : article.description
                  : null}
              </div>
              <div className="text-xs text-gray-500">
                <span>{article.publisher}</span> |{" "}
                <span>{formatDate(article.publish_date)}</span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default HomeLUraniumTrackerRecommends;
