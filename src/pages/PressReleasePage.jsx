import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Loader from "../components/Loader";
import { Calendar, User } from "lucide-react"; // Importing icons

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

  // Process the content and merge paragraphs into larger ones
  const formattedContent = Array.isArray(newsItem.inner_content_paragraphs)
    ? newsItem.inner_content_paragraphs
    : typeof newsItem.inner_content_paragraphs === "string"
    ? newsItem.inner_content_paragraphs.split("\n")
    : [];

  // Combine smaller paragraphs into larger ones
  const combinedParagraphs = [];
  let tempParagraph = "";
  formattedContent.forEach((paragraph, index) => {
    tempParagraph += `${paragraph} `;

    if ((index + 1) % 2 === 0 || index === formattedContent.length - 1) {
      combinedParagraphs.push(tempParagraph.trim());
      tempParagraph = "";
    }
  });

  return (
    <div>
      <Navbar />
      <div className="bg-black1 min-h-screen mt-[86px] sec-1 w-full md:w-[82%] mx-auto">
        {/* Content Section */}
        <div className="flex flex-col md:flex-row px-6 md:px-20 mt-6 space-y-6 md:space-y-0 md:space-x-14">
          {/* Left Side */}
          <div className="flex-1 space-y-4 md:mb-24 mt-5">
            {/* Header Info */}
            <div className="pb-4 flex-1 space-y-4">
              {/* Category and Title */}
              <p className="px-3 py-1 bg-lime2 w-fit text-black1 font-semibold uppercase text-[13px]">
                {newsItem.ticker_symbol ? newsItem.ticker_symbol : 'N/A'}
              </p>
              {/* <p className=" py-1 w-fit text-lime1 font-semibold tracking-wide uppercase text-[13px]">
                FISSION URANIUM HAS RELEASED AN UPDATE
              </p> */}
              <h1 className="text-[25px] sm:text-[30px] font-extrabold leading-[34px] sm:leading-[40px] text-white/90">
                {newsItem.title}
              </h1>
              {/* Author Info */}
              <div className="flex gap-x-4 items-center text-sm flex-wrap space-y-2 sm:space-y-0">
              <p className="flex items-center font-medium text-white/80">
                      {/* <User size={16} className="mr-1 font-medium" /> */}
                      Publisher:{" "}
                      <span className="font-normal text-white/60 ml-1">
                        {newsItem.publisher}
                      </span>
                    </p>
                    <p className="flex items-center text-white/80 font-medium">
                      {/* <Calendar size={15} className="mr-1 -mt-1" /> */}
                      {"  "}
                      {/* Calendar icon */}
                      Published on:{" "}
                      <span className="font-normal text-white/60 ml-1">
                        {" "}
                        {new Date(newsItem.publish_date).toLocaleDateString(
                          "en-US",
                          {
                            year: "numeric",
                            month: "short",
                            day: "numeric",
                          }
                        )}{" "}
                      </span>
                    </p>
              </div>
            </div>
            <hr className="border-white/10" />
            {/* News            {/* News Content */}
            <div className="py-4">
              {/* Adjusted image size */}
              {/* <img
                className="w-full h-[400px] object-cover object-bottom"
                src={newsItem.thumbnail}
                alt="News"
              /> */}
              {/* Display content as paragraphs */}
              <div className="text-[17.5px] text-white/50 font-normal mt-4 space-y-4">
                {combinedParagraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default PressReleasePage;
