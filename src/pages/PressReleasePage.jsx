import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";
import Loader from "../components/Loader";
import { FaArrowUp } from "react-icons/fa6";
import { FaArrowDown } from "react-icons/fa";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { STOCK_TICKER_DETAIL, PRESS_RELEASE } from "../api/uraniumAPI";

const PressReleasePage = ({ onIdAvailable }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [newsItem, setNewsItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [allNews, setAllNews] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(-1);
  const [errorMessage, setErrorMessage] = useState(""); // State to store error message
  const [isModalOpen, setIsModalOpen] = useState(false); // State to control modal visibility

  // Predefined -800 color palette
  const colorOptions = [
    "bg-indigo-800 hover:bg-indigo-700",
    "bg-emerald-800 hover:bg-emerald-700",
    "bg-purple-800 hover:bg-purple-700",
    "bg-rose-800 hover:bg-rose-700",
    "bg-amber-800 hover:bg-amber-700",
    "bg-cyan-800 hover:bg-cyan-700",
    "bg-teal-800 hover:bg-teal-700",
    "bg-blue-800 hover:bg-blue-700",
    "bg-fuchsia-800 hover:bg-fuchsia-700",
    "bg-slate-800 hover:bg-slate-700",
    "bg-red-800 hover:bg-red-700",
    "bg-orange-800 hover:bg-orange-700",
    "bg-violet-800 hover:bg-violet-700",
    "bg-pink-800 hover:bg-pink-700",
    "bg-sky-800 hover:bg-sky-700",
    "bg-lime-800 hover:bg-lime-700",
    "bg-amber-900 hover:bg-amber-800",
    "bg-purple-900 hover:bg-purple-800",
    "bg-teal-900 hover:bg-teal-800",
    "bg-indigo-900 hover:bg-indigo-800",
    "bg-emerald-900 hover:bg-emerald-800",
    "bg-cyan-900 hover:bg-cyan-800",
    "bg-blue-900 hover:bg-blue-700",
    "bg-rose-900 hover:bg-rose-800",
    "bg-violet-900 hover:bg-violet-800",
    "bg-fuchsia-900 hover:bg-fuchsia-800",
    "bg-sky-900 hover:bg-sky-800",
    "bg-lime-900 hover:bg-lime-800",
  ];

  // Check if the stock subpage exists
  const checkSubpageExists = async (stockTicker) => {
    try {
      const response = await axios.get(`${STOCK_TICKER_DETAIL}${stockTicker}`);
      return response.data.exists ?? true; // Default to true if `exists` field is absent
    } catch (error) {
      console.error("Error checking subpage existence:", error);
      return false;
    }
  };

  // Handle row click to navigate to stock details
  const handleTickerClick = async (stockTicker) => {
    setErrorMessage(""); // Clear any previous error message
    console.log(`Checking existence for /stock-details/${stockTicker}`);
    const exists = await checkSubpageExists(stockTicker);

    if (exists) {
      // Open the stock details page in a new tab
      window.open(`/stock-details/${stockTicker}`, "_blank");
    } else {
      setErrorMessage(`No details found for stock: ${stockTicker}`); // Set error message
      setIsModalOpen(true); // Open modal
    }
  };

  // Close the modal
  const closeModal = () => {
    setIsModalOpen(false);
    setErrorMessage("");
  };

  // Function to get a random color
  const getRandomColor = () => {
    return colorOptions[Math.floor(Math.random() * colorOptions.length)];
  };

  useEffect(() => {
    const fetchNewsItems = async () => {
      try {
        const response = await fetch(PRESS_RELEASE);
        const data = await response.json();
        setAllNews(data);
        const index = data.findIndex((item) => item.id === id);
        setCurrentIndex(index);
        const foundItem = data[index];
        if (foundItem) {
          setNewsItem(foundItem);
          if (onIdAvailable) {
            onIdAvailable(foundItem.id);
          }
        } else {
          setNewsItem(null);
        }
        setLoading(false);
      } catch (error) {
        console.error("Error fetching news items:", error);
        setLoading(false);
      }
    };

    fetchNewsItems();
  }, [id, onIdAvailable]);

  const handleNext = () => {
    if (currentIndex < allNews.length - 1) {
      const nextItem = allNews[currentIndex + 1];
      navigate(`/news/press-release/${nextItem.id}`);
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      const prevItem = allNews[currentIndex - 1];
      navigate(`/news/press-release/${prevItem.id}`);
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }
  };

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, [id]);

  if (loading) {
    return <Loader />;
  }

  if (!newsItem) {
    return <div>No news found</div>;
  }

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

  // Get only the first ticker
  const firstTicker = newsItem.tickers?.[0];

  // Generate a random color for the ticker
  const tickerColor = getRandomColor();

  return (
    <div>
      {isModalOpen && (
        <div
          className="fixed inset-0 flex items-center justify-center bg-black1/50 z-50 transition-colors"
          onClick={closeModal} // Close modal on clicking outside
        >
          <div
            className="bg-white p-4 rounded shadow-md w-96"
            // onClick={(e) => e.stopPropagation()} // Prevent closing modal on content click
          >
            <h2 className="text-lg font-bold mb-2">Oops!</h2>
            <p className="text-sm mb-4">{errorMessage}</p>
            <button
              className="px-3 py-1 text-sm bg-red-500 text-white rounded hover:bg-red-600"
              onClick={closeModal}
            >
              Close
            </button>
          </div>
        </div>
      )}

      <Navbar />
      <div className="bg-white min-h-screen sec-1">
        <div className="flex flex-col md:flex-row space-y-6 md:space-y-0 md:space-x-14">
          <div className="flex-1 space-y-4 md:mb-24 mt-5">
            <div className="pb-4 flex-1 space-y-2">
              {firstTicker && firstTicker.ticker_data && (
                <div
                  className="flex flex-wrap gap-4 mb-8 cursor-pointer"
                  onClick={() => handleTickerClick(firstTicker.ticker)}
                >
                  <div
                    key={firstTicker.ticker}
                    className="border border-date/30 bg-green/10 rounded-lg p-3 w-[150px]"
                  >
                    <p
                      className={`w-fit py-[2px] text-white px-2 rounded-sm text-[12px] font-semibold ${tickerColor}`}
                    >
                      {firstTicker.ticker}
                    </p>
                    <p className="text-sm mt-3 leading-4">
                      {firstTicker.ticker_data.company_name || "N/A"}
                    </p>
                    <div className="mt-5 flex items-center justify-around gap-x-2">
                      <p className="text-sm font-semibold">
                        $
                        {typeof firstTicker.ticker_data.current_price ===
                        "number"
                          ? firstTicker.ticker_data.current_price.toFixed(2)
                          : "0.00"}
                      </p>
                      <p
                        className={`flex gap-x-1 items-center ${
                          firstTicker.ticker_data.intraday_change >= 0
                            ? "bg-green-100/90"
                            : "bg-red-100"
                        } py-[2px] px-2 ${
                          firstTicker.ticker_data.intraday_change >= 0
                            ? "text-green-700"
                            : "text-red-600"
                        } rounded-[3px] w-fit font-bold`}
                      >
                        <span className="text-[12px]">
                          {firstTicker.ticker_data.intraday_change >= 0 ? (
                            <FaArrowUp />
                          ) : (
                            <FaArrowDown />
                          )}
                        </span>
                        <span className="font-bold text-[13.5px]">
                          {typeof firstTicker.ticker_data.intraday_change ===
                          "number"
                            ? firstTicker.ticker_data.intraday_change.toFixed(2)
                            : "0.00"}
                        </span>
                      </p>
                    </div>
                  </div>
                </div>
              )}
              <p className="py-1 w-fit text-green2 font-semibold tracking-wide uppercase text-[13px]">
                <span
                  className={`mr-2 py-[2px] text-white px-2 rounded-sm text-[12px] font-semibold ${tickerColor}`}
                >
                  {firstTicker?.ticker || "TICKER"}
                </span>
                HAS RELEASED AN UPDATE
              </p>

              <h1 className="text-[25px] sm:text-[30px] font-extrabold leading-[34px] sm:leading-[40px] text-black1/90 mb-2">
                {newsItem.title}
              </h1>

              <div className="flex gap-x-4 items-center text-sm flex-wrap space-y-2 sm:space-y-0">
                <p className="flex items-center font-medium text-lightgay">
                  Publisher:{" "}
                  <span className="font-normal text-date ml-1">
                    {newsItem.publisher}
                  </span>
                </p>

                <p className="flex items-center text-lightgay font-medium">
                  Published on:{" "}
                  <span className="font-normal text-date ml-1">
                    {new Date(newsItem.date).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "short",
                      day: "numeric",
                    })}
                  </span>
                </p>
              </div>
            </div>

            <hr className="border-date" />

            <div className="py-4">
              <div className="text-[17.5px] text-lightgray font-normal mt-4 space-y-4">
                {combinedParagraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </div>

            {/* Navigation Section */}
            <div className="flex justify-center gap-3 items-center mt-12 mb-6">
              <button
                className="group flex items-center gap-1 px-4 py-2.5 rounded-lg bg-green2 hover:bg-green2/90 transition-all shadow-sm disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-green2"
                onClick={handlePrev}
                disabled={currentIndex === 0}
              >
                <ChevronLeft className="w-4 h-4 text-white" />
                <span className="text-sm font-medium text-white">Previous</span>
              </button>

              <button
                className="group flex items-center gap-1 px-4 py-2.5 rounded-lg bg-green2 hover:bg-green2/90 transition-all shadow-sm disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-green2"
                onClick={handleNext}
                disabled={currentIndex === allNews.length - 1}
              >
                <span className="text-sm font-medium text-white">Next</span>
                <ChevronRight className="w-4 h-4 text-white" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PressReleasePage;
