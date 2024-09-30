import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Loader from "../components/Loader";

const PressReleasePage = () => {
  const { id } = useParams(); // Get the news ID and site name from the URL
  const [newsItem, setNewsItem] = useState(null); // State to store fetched news data
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch all news articles for the site
    const fetchNewsItems = async () => {
      try {
        const response = await fetch(
          `https://web-production-d96b.up.railway.app/api/press-release/`
        );
        const data = await response.json();

        // Find the specific news item by ID
        const foundItem = data.find((item) => item.id === id); // Find the article with the matching ID

        if (foundItem) {
          setNewsItem(foundItem);
        } else {
          setNewsItem(null); // Handle case where no article matches the ID
        }

        setLoading(false);
      } catch (error) {
        console.error("Error fetching news items:", error);
        setLoading(false); // Ensure loading state is set to false on error
      }
    };

    fetchNewsItems();
  }, [id]); // Dependency array includes id

  if (loading) {
    return <Loader />;
  }

  if (!newsItem) {
    return <div>No news found</div>;
  }

  // Determine if `inner_content_paragraphs` is a string or an array
  const formattedContent = Array.isArray(newsItem.inner_content_paragraphs)
    ? newsItem.inner_content_paragraphs // If it's already an array, use it directly
    : typeof newsItem.inner_content_paragraphs === "string"
    ? newsItem.inner_content_paragraphs.split("\n") // Split string into paragraphs if it's a string
    : []; // Otherwise, fallback to an empty array if neither

  return (
    <div>
      <Navbar />
      <div className="bg-black1 min-h-screen mt-[86px] sec-1">
        {/* Content Section */}
        <div className="flex flex-col md:flex-row px-6 md:px-20 mt-6 space-y-6 md:space-y-0 md:space-x-14">
          {/* Left Side */}
          <div className="flex-1 space-y-4 md:mb-24 mt-5">
            {/* Header Info */}
            <div className="pb-4 flex-1 space-y-4">
              {/* Category and Title */}
              <p className="px-3 py-1 bg-lime2 w-fit text-black1 font-semibold uppercase text-[13px]">
                {newsItem.ticker_symbol}
              </p>
              <h1 className="text-[25px] sm:text-[30px] font-extrabold leading-[34px] sm:leading-[40px] text-white/90">
                {newsItem.title}
              </h1>
              {/* Author Info */}
              <div className="text-white py-4 flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="flex gap-x-4 items-center text-xs flex-wrap space-y-2 sm:space-y-0">
                    <p>
                      By{" "}
                      <span className="font-semibold">{newsItem.author}</span>
                    </p>
                    <p className="text-white/60">
                      Published on:{" "}
                      {new Date(newsItem.date).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <hr className="border-white/10" />
            {/* News            {/* News Content */}
            <div className="py-4">
              {/* Adjusted image size */}
              <img
                className="w-full h-[400px] object-cover object-bottom"
                src={newsItem.thumbnail}
                alt="News"
              />
              {/* Display content as paragraphs */}
              <div className="text-[17.5px] text-white/50 font-normal mt-4 space-y-4">
                {formattedContent.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
              <h1 className="py-9 text-2xl font-bold">
                {newsItem.highlightTitle}
              </h1>
              {/* Adjusted secondary image size */}
              <img
                className="w-full h-[350px] object-cover object-bottom"
                src={newsItem.inner_content_image}
                alt="News"
              />
              <p className="text-[17.5px] text-white/50 font-normal mt-2">
                {newsItem.additionalContent}
              </p>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default PressReleasePage;
