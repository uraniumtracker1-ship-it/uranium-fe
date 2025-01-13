import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Navbar from "../components/Navbar";
import Loader from "../components/Loader";
import { NEWS_BY_SITENAME } from "../api/uraniumAPI";

const NewsPage = ({ onIdAvailable }) => {
  const { id, siteName } = useParams();
  const navigate = useNavigate();
  const [newsItems, setNewsItems] = useState([]);
  const [currentNewsIndex, setCurrentNewsIndex] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (id) {
      onIdAvailable?.(id); // Pass the news ID to the parent component
    }
    const fetchNewsItems = async () => {
      try {
        const response = await fetch(`${NEWS_BY_SITENAME}${siteName}`);
        const data = await response.json();
        setNewsItems(data);

        // Find the index of the current news item
        const currentIndex = data.findIndex((item) => item.id === id);
        setCurrentNewsIndex(currentIndex);
        setLoading(false);
      } catch (err) {
        console.error("Error fetching news items:", err);
        setError("Failed to fetch news articles. Please try again later.");
        setLoading(false);
      }
    };

    fetchNewsItems();
  }, [id, siteName, onIdAvailable]);

  // Scroll to top whenever id changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [id]);

  if (loading) {
    return <Loader />;
  }

  if (error || currentNewsIndex === null || currentNewsIndex === -1) {
    return (
      <div className="text-lightgray text-center py-10">
        {error || "No news found"}
      </div>
    );
  }

  const newsItem = newsItems[currentNewsIndex];

  const handlePrev = () => {
    if (currentNewsIndex > 0) {
      const prevNews = newsItems[currentNewsIndex - 1];
      navigate(`/news/${siteName}/${prevNews.id}`);
    }
  };

  const handleNext = () => {
    if (currentNewsIndex < newsItems.length - 1) {
      const nextNews = newsItems[currentNewsIndex + 1];
      navigate(`/news/${siteName}/${nextNews.id}/`);
    }
  };

  const formattedContent = Array.isArray(newsItem.inner_content_paragraphs)
    ? newsItem.inner_content_paragraphs
    : typeof newsItem.inner_content_paragraphs === "string"
    ? newsItem.inner_content_paragraphs.split("\n")
    : [];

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
      <div className="bg-white min-h-screen sec-1 w-full">
        <div className="flex flex-col md:flex-row space-y-6 md:space-y-0 md:space-x-14">
          <div className="flex-1 space-y-4 md:mb-12 mt-5">
            <div className="pb-4 flex-1 space-y-4">
              <p className="px-3 py-1 bg-green2 w-fit text-white font-semibold uppercase text-[13px]">
                {newsItem.category}
              </p>
              <h1 className="text-[25px] sm:text-[30px] font-bold leading-[34px] sm:leading-[40px] text-black1/90">
                {newsItem.title}
              </h1>
              <div className="text-black1 pt-4 flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="flex gap-x-4 md:gap-x-6 items-center text-sm flex-wrap space-y-2 sm:space-y-0">
                    <p className="flex items-center font-medium text-lightgray">
                      Publisher:{" "}
                      <span className="font-normal text-lightgray ml-1">
                        {newsItem.publisher}
                      </span>
                    </p>
                    <p className="flex items-center text-lightgray font-medium">
                      Published on:{" "}
                      <span className="font-normal text-lightgray ml-1">
                        {new Date(newsItem.publish_date).toLocaleDateString(
                          "en-US",
                          {
                            year: "numeric",
                            month: "short",
                            day: "numeric",
                          }
                        )}
                      </span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <hr className="border-date" />
            <div className="py-4">
              <div className="flex justify-start items-start">
                <img
                  className="w-fit h-[450px] object-contain"
                  src={newsItem.image_url}
                  alt="News"
                />
              </div>
              <div className="text-[17.5px] text-lightgray font-normal mt-7 space-y-4">
                {combinedParagraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
              <h1 className="py-9 text-2xl font-bold">
                {newsItem.highlightTitle}
              </h1>
              <p className="text-[17.5px] text-lightgray font-normal mt-2">
                {newsItem.additionalContent}
              </p>

              {/* Navigation Section */}
              <div className="flex justify-center gap-3 items-center mt-12 mb-6">
                <button
                  className="group flex items-center gap-1 px-4 py-2.5 rounded-lg bg-green2 hover:bg-green2/90 transition-all shadow-sm disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-green2"
                  onClick={handlePrev}
                  disabled={currentNewsIndex === 0}
                >
                  <ChevronLeft className="w-4 h-4 text-white" />
                  <span className="text-sm font-medium text-white">
                    Previous
                  </span>
                </button>

                <button
                  className="group flex items-center gap-1 px-4 py-2.5 rounded-lg bg-green2 hover:bg-green2/90 transition-all shadow-sm disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-green2"
                  onClick={handleNext}
                  disabled={currentNewsIndex === newsItems.length - 1}
                >
                  <span className="text-sm font-medium text-white">Next</span>
                  <ChevronRight className="w-4 h-4 text-white" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewsPage;
