import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import Navbar from "../components/Navbar";
import Loader from "../components/Loader";

const StockDetailNewsPage = () => {
  const { stockTicker, slug } = useParams(); // Extract stockTicker and slug from the URL
  const [newsItem, setNewsItem] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNewsItem = async () => {
      try {
        const response = await axios.get(
          `https://web-production-d96b.up.railway.app/api/stock-details/${stockTicker}/`
        );
        setNewsItem(response.data);
      } catch (error) {
        console.error("Error fetching news item:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchNewsItem();
  }, [stockTicker, slug]);

  if (loading) {
    return <Loader />;
  }

  if (!newsItem) {
    return <div className="p-4 text-center">No news details found.</div>;
  }

  console.log(newsItem.stock_news[0].news);

  return (
    <div>
      <Navbar />
      <div className="container mx-auto p-4">
        <h1 className="text-2xl font-bold mb-4">{newsItem.title}</h1>
        <p className="text-gray-600 mb-2">
          Published by {newsItem.publisher || "Unknown"} on{" "}
          {new Date(newsItem.publish_time).toLocaleDateString()}
        </p>
        <div className="text-gray-800">{newsItem.content}</div>
      </div>
    </div>
  );
};

export default StockDetailNewsPage;
