import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Loader from "../components/Loader";
import { Calendar, User } from "lucide-react";

const StockNewsPage = () => {
  const { id } = useParams();
  const [newsItem, setNewsItem] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNewsItems = async () => {
      try {
        const response = await fetch(
          `https://web-production-d96b.up.railway.app/api/stocknews/`
        );
        const data = await response.json();
        const foundItem = data.find((item) => item.id === id);
        setNewsItem(foundItem || null);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching news items:", error);
        setLoading(false);
      }
    };
    fetchNewsItems();
  }, [id]);

  if (loading) return <Loader />;
  if (!newsItem) return <div>No news found :</div>;

  const formattedContent = Array.isArray(newsItem.content)
    ? newsItem.content
    : typeof newsItem.content === "string"
    ? newsItem.content.split("\n")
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
      <div className="bg-black1 min-h-screen mt-[86px] sec-1 w-full md:w-[82%] mx-auto">
        <div className="flex flex-col md:flex-row px-6 md:px-20 mt-6 space-y-6 md:space-y-0 md:space-x-14">
          <div className="flex-1 space-y-4 md:mb-24 mt-5">
            <div className="pb-4 flex-1 space-y-4">
              <p className="px-3 py-1 bg-lime2 w-fit text-black1 font-semibold uppercase text-[13px]">
                {newsItem.ticker}
              </p>
              <h1 className="text-[25px] sm:text-[30px] font-extrabold leading-[34px] sm:leading-[40px] text-white/90">
                {newsItem.title}
              </h1>
              <div className="flex gap-x-4 items-center text-sm flex-wrap space-y-2 sm:space-y-0">
                <p className="flex items-center font-medium text-white/80">
                  Publisher:{" "}
                  <span className="font-normal text-white/60 ml-1">
                    {newsItem.publisher}
                  </span>
                </p>
                <p className="flex items-center text-white/80 font-medium">
                  Published on:{" "}
                  <span className="font-normal text-white/60 ml-1">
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
            <hr className="border-white/10" />
            <div className="py-4">
              <img
                className="w-fit h-[400px]"
                src={newsItem.image_url}
                alt="News"
              />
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

export default StockNewsPage;
