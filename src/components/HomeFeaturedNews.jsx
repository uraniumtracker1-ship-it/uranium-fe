import { Link } from "react-router-dom";

const HomeFeaturedNews = ({ homeData }) => {
  // console.log(homeData);

  // Function to format the date from API
  const formatDate = (dateString) => {
    const date = new Date(dateString); // Create a Date object from the API date string
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  // Check if homeData is null, undefined, or empty
  if (!homeData || !Array.isArray(homeData) || homeData.length === 0) {
    return (
      <div className="w-full lg:w-[52%] h-full mb-10 featured-news overflow-x-hidden">
        <h2 className="flex items-center text-[1rem] md:text-[1.4rem] font-medium text-white capitalize mb-6 lg:mb-12">
          <i className="ri-menu-4-fill text-lime1 text-xl mr-2"></i>
          Featured News
        </h2>
        <p className="text-white">No featured news available.</p>
      </div>
    );
  }

  return (
    <div className="w-full lg:w-[49%] h-full mb-10 featured-news overflow-x-hidden">
      <h2 className="flex items-center text-[1rem] md:text-[1.4rem] font-medium text-white capitalize mb-6 lg:mb-12">
        <i className="ri-menu-4-fill text-lime1 text-xl mr-2"></i>
        Featured News
      </h2>

      <div className="text-white">
        <div className="max-w-4xl mx-auto">
          {/* Mapping only the first 3 news items */}
          {homeData.slice(0, 5).map((newsItem) => {
            // Check if each news item is valid before rendering
            if (!newsItem || typeof newsItem !== "object") {
              return null; // Skip rendering this item if invalid
            }

            return (
              <Link
                to={`/news/${newsItem.site_name}/${newsItem.id}`}
                key={newsItem.id}
                className="flex flex-col sm:flex-row py-7 border-b border-white/10 news-card"
              >
                <img
                  src={newsItem.image_url || "default-image-url.jpg"} // Use a default image if none is provided
                  alt={newsItem.title || "News Image"}
                  className="w-52 h-32 md:h-[140px] rounded-lg object-cover hover:opacity-80 transition-all duration-200"
                  style={{ minWidth: "13rem" }}
                />
                <div className="mt-4 sm:mt-0 sm:ml-6 flex flex-col justify-between">
                  <div>
                    <span className="text-lime1 uppercase text-xs font-bold mt-[-12px]">
                      {newsItem.category || "General"}
                    </span>
                    <a
                      href={newsItem.news_link}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <h2 className="text-lg md:text-xl font-semibold text-white/90 mt-2 tracking-[0.5px] hover:text-lime1 transition-all duration-200">
                        {newsItem.title || "Untitled"}
                      </h2>
                    </a>
                  </div>
                  <p className="text-xs mt-4 md:mb-[7px] md:text-[12px] font-medium text-white/25">
                    <span>
                      {/* <i className="ri-time-line mr-1"></i>{" "} */}
                      {formatDate(newsItem.publish_date) || "Unknown Date"}
                    </span>{" "}
                    &nbsp; | &nbsp;{" "}
                    <span>{newsItem.publisher || "Unknown"}</span>
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>

       <a
            href="/news"
            className="text-white/40 mt-5 lato hover:text-lime1 text-[11px] md:text-[13.4px] flex items-center"
          >
            View More<i className="ri-arrow-right-s-line ml-1 text-lg"></i>
          </a>
    </div>
  );
};

export default HomeFeaturedNews;
