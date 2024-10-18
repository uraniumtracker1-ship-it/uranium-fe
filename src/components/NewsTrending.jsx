import Loader from "./Loader";
import { Link } from "react-router-dom";

// Function to standardize date format
const formatDate = (dateString) => {
  const date = new Date(dateString);
  // Format the date to "Sep 26, 2024"
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
};

const NewsTrending = ({ newsData }) => {
  // Check if newsData is null, undefined, or an empty array
  if (!newsData || (Array.isArray(newsData) && newsData.length === 0)) {
    return (
      <div className="pb-28 mt-5 w-full text-center text-white">
        <h2 className="text-lg font-semibold">No Data Available</h2>
      </div>
    );
  }

  // If newsData is still being loaded
  if (!newsData) {
    return <Loader />;
  }

  return (
    <div className="mt-5 w-full">
      <h2 className="flex items-center text-[1rem] md:text-[1.4rem] frank mb-6 lg:mb-9 font-semibold text-white capitalize">
        <i className="ri-menu-4-fill text-lime2 text-bold text-xl mr-2"></i>
        Uranium Company News
      </h2>

      <div className="flex flex-col space-y-8">
        {newsData.slice(5, 13).map((newsItem) => (
          <div
            key={newsItem.id}
            className="trending-block group flex gap-x-4 items-start transition-all duration-300"
          >
            <Link
              to={`/news/${newsItem.site_name}/${newsItem.id}`}
              className="flex gap-x-4 items-start"
            >
              {/* Image Section */}
              <div className="w-[30%] h-[70px] md:w-[25%] flex-shrink-0">
                <img
                  className="w-full h-full rounded-lg object-cover transition-all duration-300 scale-105 group-hover:opacity-90"
                  src={newsItem.image_url}
                  alt={newsItem.title}
                />
              </div>

              {/* Text Section */}
              <div className="w-[70%] md:w-[75%]">
                <h1 className="text-[14px] md:text-[16.5px] mt-[2px] leading-snug capitalize text-white/90 font-medium hover:text-lime2 transition-colors duration-200">
                  {/* {newsItem.title || "N/A"} */}
                  {newsItem.title
                    ? `${newsItem.title.substring(0, 55)}${
                        newsItem.title.length > 55 ? "..." : ""
                      }`
                    : "Untitled"}
                </h1>
                <p className="text-[11px] md:text-[12px] lato font-medium text-white/40 mt-2">
                  <span>{formatDate(newsItem.publish_date) || "N/A"}</span>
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

export default NewsTrending;
