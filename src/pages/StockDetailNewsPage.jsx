import React from "react";
import { useParams } from "react-router-dom";

const StockDetailNewsPage = ({ data }) => {
  const { id } = useParams(); // Retrieve the dynamic ID from the URL
  const article = data.stock_news[0].news[id]; // Access the specific article using the ID

  if (!article) {
    return <div>Article not found.</div>;
  }

  return (
    <div className="news-detail-page">
      <h1 className="text-xl font-bold mb-4">{article.title || "Untitled"}</h1>
      <p className="text-sm text-gray-600 mb-6">
        Published on {new Date(article.publish_time).toLocaleDateString()} by{" "}
        {article.publisher || "Unknown"}
      </p>
      <img
        src={article.article_images[0]?.url || article.thumbnail}
        alt={article.article_images[0]?.alt || "Article"}
        className="w-full h-auto rounded-lg mb-6"
      />
      <div className="text-base text-gray-800">
        {article.article_content || "No content available."}
      </div>
    </div>
  );
};

export default StockDetailNewsPage;
