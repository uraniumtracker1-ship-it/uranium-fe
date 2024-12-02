// import React, { useEffect, useState } from "react";
// import { useParams } from "react-router-dom";
// import axios from "axios";
// import Navbar from "../components/Navbar";
// import Loader from "../components/Loader";

// const StockDetailNewsPage = () => {
//   const { stockTicker, slug } = useParams(); // Extract stockTicker and slug from the URL
//   const [newsItem, setNewsItem] = useState(null);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const fetchNewsItem = async () => {
//       try {
//         const response = await axios.get(
//           `https://web-production-d96b.up.railway.app/api/stock-details/${stockTicker}/`
//         );
//         setNewsItem(response.data);
//       } catch (error) {
//         console.error("Error fetching news item:", error);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchNewsItem();
//   }, [stockTicker, slug]);

//   if (loading) {
//     return <Loader />;
//   }

//   if (!newsItem) {
//     return <div className="p-4 text-center">No news details found.</div>;
//   }

//   console.log(newsItem.stock_news[0].news);

//   return (
//     <div>
//       <Navbar />
//       <div className="container mx-auto p-4">
//         <h1 className="text-2xl font-bold mb-4">{newsItem.title}</h1>
//         <p className="text-gray-600 mb-2">
//           Published by {newsItem.publisher || "Unknown"} on{" "}
//           {new Date(newsItem.publish_time).toLocaleDateString()}
//         </p>
//         <div className="text-gray-800">{newsItem.content}</div>
//       </div>
//     </div>
//   );
// };

// export default StockDetailNewsPage;

// import React, { useEffect, useState } from "react";
// import { useParams } from "react-router-dom";
// import axios from "axios";
// import Navbar from "../components/Navbar";
// import Loader from "../components/Loader";

// const StockDetailNewsPage = () => {
//   const { stockTicker, slug, newsIndex } = useParams();
//   const [newsItem, setNewsItem] = useState(null);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const fetchNewsItem = async () => {
//       try {
//         const response = await axios.get(
//           `https://web-production-d96b.up.railway.app/api/stock-details/${stockTicker}/`
//         );

//         // Use the index to get the specific news item
//         const specificNewsItem =
//           response.data.stock_news[0].news[parseInt(newsIndex)];
//         setNewsItem(specificNewsItem);
//       } catch (error) {
//         console.error("Error fetching news item:", error);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchNewsItem();
//   }, [stockTicker, newsIndex]);

//   if (loading) {
//     return <Loader />;
//   }

//   if (!newsItem) {
//     return <div className="p-4 text-center">No news details found.</div>;
//   }

//   return (
//     <div>
//       <Navbar />
//       <div className="container mx-auto p-4 mt-24">
//         <h1 className="text-2xl font-bold mb-4">{newsItem.title}</h1>
//         <p className="text-gray-600 mb-2">
//           Published by {newsItem.publisher || "Unknown"} on{" "}
//           {new Date(newsItem.publish_time).toLocaleDateString()}
//         </p>
//         <div className="text-gray-800">{newsItem.article_content}</div>
//         {newsItem.link && (
//           <div className="mt-4">
//             <a
//               href={newsItem.link}
//               target="_blank"
//               rel="noopener noreferrer"
//               className="text-blue-600 hover:underline"
//             >
//               Read full article
//             </a>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default StockDetailNewsPage;

import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Navbar from "../components/Navbar";
import Loader from "../components/Loader";

const StockDetailNewsPage = () => {
  const { stockTicker, slug, newsIndex } = useParams();
  const navigate = useNavigate();
  const [newsItems, setNewsItems] = useState([]);
  const [currentNewsIndex, setCurrentNewsIndex] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchNewsItems = async () => {
      try {
        const response = await axios.get(
          `https://web-production-d96b.up.railway.app/api/stock-details/${stockTicker}/`
        );

        const newsData = response.data.stock_news[0].news;
        setNewsItems(newsData);

        // Convert newsIndex to number and find the current index
        const currentIndex = parseInt(newsIndex);
        setCurrentNewsIndex(currentIndex);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching news items:", error);
        setError("Failed to fetch news articles. Please try again later.");
        setLoading(false);
      }
    };

    fetchNewsItems();
  }, [stockTicker, newsIndex]);

  // Scroll to top whenever newsIndex changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [newsIndex]);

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
      navigate(
        `/stock-details/${stockTicker}/news/${createSlug(
          newsItems[currentNewsIndex - 1].title
        )}/${currentNewsIndex - 1}`
      );
    }
  };

  const handleNext = () => {
    if (currentNewsIndex < newsItems.length - 1) {
      navigate(
        `/stock-details/${stockTicker}/news/${createSlug(
          newsItems[currentNewsIndex + 1].title
        )}/${currentNewsIndex + 1}`
      );
    }
  };

  const createSlug = (title) => {
    return title
      ? title
          .toLowerCase()
          .replace(/[^a-z0-9\s]/g, "")
          .replace(/\s+/g, "-")
      : "untitled";
  };

  const formatContent = (articleContent) => {
    if (!articleContent) return [];

    const lines = articleContent
      .split("\n")
      .filter((line) => line.trim() !== "");
    const combinedParagraphs = [];
    let tempParagraph = "";
    let charCount = 0;

    lines.forEach((line) => {
      const sentences = line.split(". ").map((sentence) => sentence.trim());
      sentences.forEach((sentence, index) => {
        tempParagraph += `${sentence}${
          index < sentences.length - 1 ? ". " : ""
        }`;
        charCount += sentence.length;

        // Push paragraph if conditions are met
        if (charCount >= 400 || tempParagraph.includes("\n")) {
          combinedParagraphs.push(tempParagraph.trim());
          tempParagraph = "";
          charCount = 0;
        }
      });

      // Handle any leftover text
      if (tempParagraph) {
        combinedParagraphs.push(tempParagraph.trim());
        tempParagraph = "";
      }
    });

    return combinedParagraphs;
  };

  // Usage
  const combinedParagraphs = formatContent(newsItem.article_content);

  return (
    <div>
      <Navbar />
      <div className="bg-white min-h-screen sec-1 w-full">
        <div className="flex flex-col md:flex-row space-y-6 md:space-y-0 md:space-x-14">
          <div className="flex-1 space-y-4 md:mb-12 mt-5">
            <div className="pb-4 flex-1 space-y-4">
              <p className="px-3 py-1 bg-green2 w-fit text-white font-semibold uppercase text-[13px]">
                Stock News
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
                        {newsItem.publisher || "Unknown"}
                      </span>
                    </p>
                    <p className="flex items-center text-lightgray font-medium">
                      Published on:{" "}
                      <span className="font-normal text-lightgray ml-1">
                        {new Date(newsItem.publish_time).toLocaleDateString(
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
              {newsItem.thumbnail && (
                <div className="flex justify-start items-start">
                  <img
                    className="w-fit h-[450px] object-contain"
                    src={newsItem.thumbnail}
                    alt="News"
                  />
                </div>
              )}
              <div className="text-[17.5px] text-lightgray font-normal mt-7 space-y-4">
                {combinedParagraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>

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

export default StockDetailNewsPage;
