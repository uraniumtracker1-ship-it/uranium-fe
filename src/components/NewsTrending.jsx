import Loader from "./Loader";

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
  if (!newsData) {
    return <Loader />;
  }

  return (
    <div className="py-16 px-6 md:px-20 md:py-28 mt-5">
      <h2 className="flex items-center ml-[-2px] text-[1rem] md:text-[1.4rem] frank mb-6 lg:mb-9 font-semibold text-white capitalize">
        <i className="ri-menu-4-fill text-lime2 text-bold text-xl mr-2"></i>
        Trending News
      </h2>

      <div className="flex justify-between gap-4 flex-wrap">
        {newsData.map((newsItem) => (
          <div
            key={newsItem.id}
            className="trending-block w-full sm:w-[48%] lg:w-[31%] mb-6"
          >
            <div className="w-full h-[210px] overflow-hidden">
              <a
                href={newsItem.news_link}
                target="_blank"
                rel="noopener noreferrer"
              >
                <img
                  className="w-full h-full object-cover hover:scale-105 hover:opacity-95 transition-all duration-300"
                  src={newsItem.image_url}
                  alt={newsItem.title}
                />
              </a>
            </div>

            <div className="py-2">
              <a
                href={newsItem.news_link}
                target="_blank"
                rel="noopener noreferrer"
              >
                <h1 className="text-[16px] md:text-xl leading-[25px] capitalize text-white/90 font-semibold frank hover:text-white">
                  {newsItem.title || "N/A"}
                </h1>
              </a>
              <p className="text-[11px] md:text-[12px] lato font-medium text-white/40 mt-2">
                <span>{formatDate(newsItem.publish_date) || "N/A"}</span>
                &nbsp; | &nbsp;<span>{newsItem.publisher || "N/A"}</span>
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default NewsTrending;
