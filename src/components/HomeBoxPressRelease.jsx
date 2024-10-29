import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom'; // Import Link from react-router-dom

const HomeBoxPressRelease = () => {
  const [newsData, setNewsData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Function to format date
  const formatDate = (dateString) => {
    const options = { year: "numeric", month: "short", day: "numeric" };
    return new Date(dateString).toLocaleDateString("en-US", options);
  };

  // Fetch data from API
  useEffect(() => {
    const fetchNewsData = async () => {
      try {
        const response = await fetch(
          "https://web-production-d96b.up.railway.app/api/press-release/"
        );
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
      <div className="pb-28 md:mt-5 w-full text-start text-white">
        <h2 className="flex items-center ml-[-2px] text-[1rem] md:text-[1.4rem] frank mb-6 lg:mb-9 font-semibold text-white capitalize">
          <i className="ri-menu-4-fill text-lime2 text-bold text-xl mr-2"></i>
          Uranium Company Press Release
        </h2>
        <h2 className="text-xl font-normal">Loading...</h2>
      </div>
    );
  }

  if (error) {
    return (
      <div className="pb-28 md:mt-5 w-full text-center text-red-500">
        <h2 className="text-lg font-semibold">{error}</h2>
      </div>
    );
  }

  if (!newsData || newsData.length === 0) {
    return (
      <div className="pb-28 md:mt-5 w-full text-center text-white">
        <h2 className="text-lg font-semibold">No Data Available</h2>
      </div>
    );
  }

  return (
    <div className="w-full md:w-[29%] px-2">
      <h2 className="text-start font-semibold mb-4 frank">
      
        Press Release
      </h2>

      <div className="flex flex-col space-y-7">
        {newsData.slice(0, 7).map((newsItem) => (
          <div
            key={newsItem.id}
            className="trending-block group flex gap-x-4 items-start transition-all duration-300"
          >
            <Link
              to={`/news/press-release/${newsItem.id}`}
              className="flex gap-x-4 items-start"
            >
        

              {/* Text Section */}
              <div className="w-full">
                <h1 className="text-[14px] md:text-[16.5px] mt-[2px] leading-snug capitalize text-white/90 font-medium hover:text-lime2 transition-colors duration-200">
                  {newsItem.title
                    ? `${newsItem.title.substring(0, 75)}${
                        newsItem.title.length > 75 ? "..." : ""
                      }`
                    : "Untitled"}
                </h1>
                <p className="text-[11px] md:text-[12px] lato font-medium text-white/40 mt-2">
                  <span>{formatDate(newsItem.date) || "N/A"}</span>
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

export default HomeBoxPressRelease;
